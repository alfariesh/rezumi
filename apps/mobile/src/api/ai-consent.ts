import type { client } from "./client";
import type { AiSource } from "@rezumi/schema/billing";
import { t } from "@lingui/core/macro";
import { generateId } from "@rezumi/utils/string";
import { isAiSharingBlocked } from "./ai-privacy";
import { getAccountScope, getServer } from "@/auth/session";
import { canUseRezumiAi, creditActionOf, describeCreditCost } from "@/features/billing/ai-source";
import { confirmOperation } from "@/ui/operation-consent";

type ConsentApi = Pick<typeof client, "aiProviders" | "agent" | "billing" | "profile">;

/** Which AI the server runs the request on, added to the request's input. */
export type AiSourceFields = { aiSource: AiSource; idempotencyKey?: string };

/** A user decision is an abort to the API, and a recoverable send failure to the chat. */
export class AiConsentDeclined extends Error {
	override name = "AbortError";

	constructor(message = t`Data sharing canceled. Nothing was sent to the AI provider.`) {
		super(message);
	}
}

let dialogs: Promise<unknown> = Promise.resolve();

/**
 * Consent is per operation, never persisted or silently reused for another account, provider, or data scope. While
 * the account chooses between Rezumi AI and its own connections, returns the source to send with the request: on
 * Android the confirmation names Rezumi AI's cost first; iOS never uses Rezumi AI.
 */
export async function authorizeAiRequest(
	path: readonly string[],
	input: unknown,
	api: ConsentApi,
	scope: string | null,
	signal?: AbortSignal,
): Promise<AiSourceFields | undefined> {
	const operation = path.join(".");
	const fields = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
	// Starting a conversation runs no AI and needs no consent, but it fixes which AI the conversation runs on.
	if (operation === "agent.threads.start") return conversationSource(fields, api, scope, signal);
	const scheduled = operation === "career.saveSchedule" && fields.enabled !== false;
	const connectionTest = operation === "aiProviders.test";
	const siteImport = operation === "profile.sources.websiteImport";
	const chat = operation === "agent.messages.send" || operation === "agent.attachments.create";
	if (
		!scheduled &&
		!connectionTest &&
		!chat &&
		!(path[0] === "ai" && path[1] !== "reportContent" && path[1] !== "capabilities") &&
		!(path[0] === "applications" && path[1] === "ai") &&
		operation !== "coverLetters.draft" &&
		!(path[0] === "portfolio" && path[1] === "ai") &&
		operation !== "profile.sources.website" &&
		!siteImport &&
		operation !== "jobs.checkFit" &&
		operation !== "career.generate" &&
		operation !== "career.voice.speak" &&
		operation !== "career.voice.transcribe"
	)
		return;

	const current = () => {
		signal?.throwIfAborted();
		if ((!scheduled || fields.kind === "prepare") && isAiSharingBlocked())
			throw new AiConsentDeclined(t`AI data sharing is off on this device. You can change it in App settings.`);
		if (!scope || getAccountScope() !== scope) throw new Error(t`The account changed. Try again.`);
	};
	current();
	const options = { context: { scope: scope ?? undefined }, ...(signal ? { signal } : {}) };
	const action = creditActionOf(operation, input);
	let source: AiSource | undefined;
	// The provider the server will use: the one named, the thread's, or the default (same order as the server).
	const resolveProvider = async () => {
		const providers = await api.aiProviders.list({}, options);
		let id = fields.aiProviderId ?? fields.providerId ?? (connectionTest ? fields.id : undefined);
		if (chat && typeof fields.threadId === "string") {
			const conversation = await api.agent.threads.get({ id: fields.threadId }, options);
			id = conversation.thread.aiProviderId;
		}
		const usable = providers.filter((provider) => provider.enabled && provider.testStatus === "success");
		const managed = usable.find((entry) => entry.managed);
		if (!managed || connectionTest || !(await choosesSource(api, options))) {
			source = undefined;
			return (
				providers.find((entry) => entry.managed) ??
				(id ? providers.find((entry) => entry.id === id && (connectionTest || usable.includes(entry))) : usable[0])
			);
		}
		// The account chooses: the named connection, the conversation's, or the default decides the source.
		const named = id ? usable.find((entry) => entry.id === id) : usable[0];
		const wantsRezumi = named?.managed === true;
		if (wantsRezumi && chat && !canUseRezumiAi())
			throw new Error(t`This conversation can't continue in this app. Start a new conversation.`);
		// A conversation's attachments go where the conversation runs, Rezumi AI included, though uploading costs nothing.
		source = wantsRezumi && canUseRezumiAi() && (action || chat) ? "rezumi" : "own";
		if (source === "rezumi") return managed;
		return named && !named.managed ? named : usable.find((entry) => !entry.managed);
	};
	const destinationOf = (entry: { id: string; provider: string; model: string; baseURL?: string | null }) =>
		[entry.id, entry.provider, entry.model, entry.baseURL ?? ""].join("|");
	const provider = await resolveProvider();
	if (!provider) throw new Error(t`Choose a tested AI provider before sharing data.`);
	const destination = `${provider.label} (${provider.provider}${provider.baseURL ? ` · ${new URL(provider.baseURL).origin}` : ""})`;
	const web = path[0] === "applications" || chat || scheduled;
	current();
	const server = getServer();
	const data = connectionTest
		? t`Your server sends a test prompt and the saved API key to this provider.`
		: operation === "career.voice.transcribe"
			? t`Your recording is uploaded through your server to this transcription provider. It can contain personal information.`
			: operation === "career.voice.speak"
				? t`The text to read aloud is sent through your server to this speech provider. It can contain personal information.`
				: path[0] === "portfolio" && path[1] === "ai"
					? t`Your portfolio, its selected resume or Profile, and your instructions are sent through your server to this AI provider. They can contain personal information.`
					: siteImport
						? t`Importing your own site reads up to eleven of its pages. Their text goes to the AI; the pictures of the works you keep are copied to your portfolio's storage.`
						: t`Your request and relevant resume, letter, job posting, application, career information, conversation history, and attachments are sent through your server to this AI provider, according to the feature and context you selected. They can contain personal information.`;
	const webNotice = web
		? t`If the web is used, search terms go to your server's search service and links go to the sites being read.`
		: "";
	const scheduleNotice = scheduled
		? t`This enables recurring processing while the schedule is on, using your server's selected providers. Turn the schedule off to stop future runs.`
		: "";

	const rezumi = source === "rezumi" && action ? action : null;
	const summary = rezumi ? await api.billing.summary({}, options).catch(() => null) : null;
	const balance = summary?.credits?.balance ?? 0;
	// An account's first website import takes no credits. When that can't be read, the dialog names the full cost.
	const free =
		rezumi !== null &&
		siteImport &&
		(await api.profile.sources.status({}, options).catch(() => null))?.websiteImportFree === true;
	const price = rezumi ? (free ? t`Your first website import is free.` : describeCreditCost(rezumi, balance)) : "";
	const cost = price ? `${price}\n\n` : "";
	const result = dialogs.then(async () => {
		current();
		const allowed = await confirmOperation({
			title: rezumi ? t`Use Rezumi AI?` : t`Share data with ${provider.label}?`,
			message: `${cost}${t`Server`}: ${server}\n${t`Provider`}: ${destination}\n\n${data}\n\n${webNotice}\n${scheduleNotice}\n${t`Provider retention and use follow its privacy policy. Declining prevents this operation and leaves other app features available.`}`,
			cancelLabel: t`Don't share`,
			allowLabel: rezumi && !free ? t`Use credits` : scheduled ? t`Allow scheduled sharing` : t`Allow this operation`,
		});
		current();
		if (!allowed) throw new AiConsentDeclined();
		// The approval covers the provider shown. If its settings or the default changed while the dialog was open,
		// nothing is sent.
		const approved = await resolveProvider();
		current();
		if (!approved || destinationOf(approved) !== destinationOf(provider))
			throw new Error(t`Your AI settings changed while you were deciding. Nothing was sent; try again.`);
	});
	dialogs = result.catch(() => undefined);
	await result;
	// Only AI work names its source; an upload or a connection test takes no such field.
	if (!source || !action) return undefined;
	// Each Rezumi AI action has its own key, so a retry of this request doesn't take the credits twice.
	return source === "rezumi" ? { aiSource: source, idempotencyKey: generateId() } : { aiSource: source };
}

type RequestOptions = { context: { scope?: string | undefined }; signal?: AbortSignal };

/** Whether the account chooses between Rezumi AI and its own connections: plans apply to it (its credits show). */
async function choosesSource(api: ConsentApi, options: RequestOptions) {
	// When plans can't be read, the request goes without a source: the server then uses the user's own connection or
	// refuses, but never takes credits. AI keeps working instead of every request failing here.
	try {
		return (await api.billing.summary({}, options)).credits !== null;
	} catch {
		return false;
	}
}

/** The source a new conversation runs on: the connection named, or the default; never Rezumi AI on iOS. */
async function conversationSource(
	fields: Record<string, unknown>,
	api: ConsentApi,
	scope: string | null,
	signal?: AbortSignal,
): Promise<AiSourceFields | undefined> {
	const options = { context: { scope: scope ?? undefined }, ...(signal ? { signal } : {}) };
	const providers = await api.aiProviders.list({}, options);
	const usable = providers.filter((provider) => provider.enabled && provider.testStatus === "success");
	if (!usable.some((provider) => provider.managed) || !(await choosesSource(api, options))) return undefined;
	const named =
		typeof fields.aiProviderId === "string" ? usable.find((entry) => entry.id === fields.aiProviderId) : usable[0];
	return { aiSource: named?.managed && canUseRezumiAi() ? "rezumi" : "own" };
}
