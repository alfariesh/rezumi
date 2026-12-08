import type { ChatClient } from "./engine";

export type TranslateConfig = {
	baseUrl: string;
	apiKey: string;
	model: string;
	/** Where the key came from, for the log (never the key itself). */
	source: string;
	inputUsdPerMTok?: number;
	outputUsdPerMTok?: number;
};

const providerBaseUrls: Record<string, string> = {
	openai: "https://api.openai.com/v1",
	anthropic: "https://api.anthropic.com/v1",
	openrouter: "https://openrouter.ai/api/v1",
};

const price = (value: string | undefined) => (value && Number.isFinite(Number(value)) ? Number(value) : undefined);

/**
 * The translation API settings from the environment: `I18N_TRANSLATE_*` (tooling only, never the server's env), or,
 * when those are empty, the app's own `AI_PROVIDER` / `AI_API_KEY` from `.env.local` for a provider with an
 * OpenAI-compatible endpoint. Tier 2 languages use `I18N_TRANSLATE_MODEL_TIER2` when set.
 */
export function resolveConfig(
	env: NodeJS.ProcessEnv,
	tier: 1 | 2,
	model?: string,
): TranslateConfig | { error: string } {
	const tierModel = tier === 2 ? env.I18N_TRANSLATE_MODEL_TIER2 || env.I18N_TRANSLATE_MODEL : env.I18N_TRANSLATE_MODEL;
	const input = price(env.I18N_TRANSLATE_INPUT_USD_PER_MTOK);
	const output = price(env.I18N_TRANSLATE_OUTPUT_USD_PER_MTOK);
	const prices = {
		...(input !== undefined ? { inputUsdPerMTok: input } : {}),
		...(output !== undefined ? { outputUsdPerMTok: output } : {}),
	};
	if (env.I18N_TRANSLATE_API_KEY) {
		const baseUrl = env.I18N_TRANSLATE_BASE_URL || "https://api.openai.com/v1";
		const chosen = model || tierModel;
		if (!chosen) return { error: "Set I18N_TRANSLATE_MODEL in .env.local or pass --model." };
		return { baseUrl, apiKey: env.I18N_TRANSLATE_API_KEY, model: chosen, source: "I18N_TRANSLATE_API_KEY", ...prices };
	}
	const provider = env.AI_PROVIDER ?? "";
	const fallbackUrl = providerBaseUrls[provider];
	if (env.AI_API_KEY && fallbackUrl && !env.AI_BASE_URL) {
		const chosen = model || tierModel || env.AI_MODEL;
		if (!chosen) return { error: "Set I18N_TRANSLATE_MODEL in .env.local or pass --model." };
		return {
			baseUrl: fallbackUrl,
			apiKey: env.AI_API_KEY,
			model: chosen,
			source: `AI_API_KEY (${provider})`,
			...prices,
		};
	}
	return {
		error:
			"No translation API key: set I18N_TRANSLATE_BASE_URL, I18N_TRANSLATE_API_KEY and I18N_TRANSLATE_MODEL in .env.local.",
	};
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** A chat completions client for any OpenAI-compatible API (OpenAI, Anthropic's compatibility endpoint, OpenRouter). */
export function openAiCompatibleClient(
	config: Pick<TranslateConfig, "baseUrl" | "apiKey">,
	fetcher: typeof fetch = fetch,
): ChatClient {
	const url = `${config.baseUrl.replace(/\/+$/, "")}/chat/completions`;
	return async ({ model, system, user }) => {
		for (let attempt = 1; ; attempt++) {
			const response = await fetcher(url, {
				method: "POST",
				headers: { "content-type": "application/json", authorization: `Bearer ${config.apiKey}` },
				body: JSON.stringify({
					model,
					max_tokens: 16_000,
					messages: [
						{ role: "system", content: system },
						{ role: "user", content: user },
					],
				}),
			});
			if ((response.status === 429 || response.status >= 500) && attempt < 5) {
				const wait = Number(response.headers.get("retry-after")) * 1000 || 2 ** attempt * 1500;
				await sleep(wait);
				continue;
			}
			if (!response.ok) throw new Error(`HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`);
			const body = (await response.json()) as {
				choices?: { message?: { content?: string } }[];
				usage?: { prompt_tokens?: number; completion_tokens?: number };
			};
			return {
				content: body.choices?.[0]?.message?.content ?? "",
				inputTokens: body.usage?.prompt_tokens ?? 0,
				outputTokens: body.usage?.completion_tokens ?? 0,
			};
		}
	};
}
