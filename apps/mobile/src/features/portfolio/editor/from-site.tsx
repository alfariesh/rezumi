// Works from the person's own website: its address and "this is my site", the import's progress, then its works to
// review and save. The import is the one onboarding runs, at the same price; closing the sheet while it reads stops it.
import type { SiteImportProgress } from "@rezumi/portfolio/site-import";
import type { WebsiteImportResult } from "@rezumi/schema/profile/website-import";
import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { View } from "react-native";
import { websiteAddress, websitePlatform } from "@rezumi/resume/profile-sources";
import { useEditor } from "./store";
import { client, orpc } from "@/api/client";
import { canUseRezumiAi } from "@/features/billing/ai-source";
import {
	inputProblemMessage,
	siteImportNoteMessage,
	siteImportStepLabel,
	siteWorksProgressLabel,
	sourceErrorMessage,
} from "@/features/onboarding/messages";
import { refreshSources } from "@/features/onboarding/queries";
import { importSite } from "@/features/site-import/import-site";
import { SiteWorksReview } from "@/features/site-import/site-works-review";
import { useSiteWorks } from "@/features/site-import/use-site-works";
import { Button, Checkbox, ControlField, FieldError, Input, Label, Spinner, Text, TextField, showToast } from "@/ui";

/** Why the address can't be imported as typed, or null. */
function addressProblem(text: string): string | null {
	const url = websiteAddress(text);
	if (!url) return inputProblemMessage("website", "invalid");
	const platform = websitePlatform(url);
	if (platform) return inputProblemMessage("website", platform === "linkedin" ? "linkedin-site" : "platform-site");
	return null;
}

type FromSiteProps = {
	/** Whether the account's next import on Rezumi AI is its free first one. */
	free: boolean;
	/** The works are being saved: the sheet stays open until they are. */
	onBusy: (busy: boolean) => void;
	/** The works are in the portfolio; `workId` is the one to open when it's the only one. */
	onDone: (workId: string | null) => void;
};

export function FromSite({ free, onBusy, onDone }: FromSiteProps) {
	const { t } = useLingui();
	const { scope, store } = useEditor();
	const queryClient = useQueryClient();
	const profile = useQuery(orpc.profile.get.queryOptions({ context: { scope } }));
	const [text, setText] = useState("");
	const [own, setOwn] = useState(false);
	const [tried, setTried] = useState(false);
	const [importing, setImporting] = useState(false);
	const [progress, setProgress] = useState<SiteImportProgress | null>(null);
	const [result, setResult] = useState<WebsiteImportResult | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [saving, setSaving] = useState(false);
	const controller = useRef<AbortController | null>(null);
	const siteWorks = useSiteWorks(result, profile.data?.data.sections.projects ?? [], scope);
	const problem = addressProblem(text);

	useEffect(() => () => controller.current?.abort(), []);

	const start = async () => {
		setTried(true);
		const url = websiteAddress(text);
		if (problem || !url || !own) return;
		const current = new AbortController();
		controller.current = current;
		setImporting(true);
		setError(null);
		setProgress(null);
		try {
			const found = await importSite(url, scope, setProgress, current.signal);
			if (current.signal.aborted) return;
			setResult(found);
			refreshSources(queryClient);
		} catch (failure) {
			if (!current.signal.aborted) setError(sourceErrorMessage("website", failure));
		} finally {
			if (!current.signal.aborted) setImporting(false);
		}
	};

	const save = async () => {
		setError(null);
		setSaving(true);
		onBusy(true);
		try {
			// The server adds the works to the saved portfolio, so what's typed goes first.
			if (!(await store.getState().flush())) {
				setError(t`Your latest changes aren't saved yet, so the works weren't added. Once they're saved, try again.`);
				return;
			}
			const before = store.getState().portfolio;
			const done = await siteWorks.save();
			if (!done) return;
			const fresh = (await client.portfolio.get(undefined, { context: { scope } }).catch(() => null))?.portfolio;
			if (fresh && store.getState().portfolio) store.getState().applyServerEdit(fresh, before?.data);
			const added = fresh?.data.works.items.at(-1);
			onDone(done.added === 1 && added ? added.id : null);
			showToast({
				title:
					done.added === 0
						? t`Your portfolio already has these works.`
						: plural(done.added, { one: "Added # work from your site.", other: "Added # works from your site." }),
			});
		} finally {
			setSaving(false);
			onBusy(false);
		}
	};

	if (result) {
		const notes = result.notes.flatMap((note) => siteImportNoteMessage(note) ?? []);
		return (
			<View className="gap-4">
				{result.works.length === 0 ? (
					<Text tone="muted">{t`No works were found on this site. Add them one by one, or try another address.`}</Text>
				) : (
					<SiteWorksReview site={siteWorks} />
				)}
				{notes.map((note) => (
					<Text key={note} size="xs" tone="muted">
						{note}
					</Text>
				))}
				<ErrorLine message={error} />
				<View className="flex-row justify-end gap-2">
					<Button variant="secondary" isDisabled={saving} onPress={() => setResult(null)}>{t`Back`}</Button>
					<Button isDisabled={siteWorks.count === 0 || saving} onPress={() => void save()} testID="portfolio-site-save">
						{siteWorks.progress
							? siteWorksProgressLabel(siteWorks.progress)
							: plural(siteWorks.count, { 0: "Add works", one: "Add # work", other: "Add # works" })}
					</Button>
				</View>
			</View>
		);
	}

	return (
		<View className="gap-4">
			<Text tone="muted">
				{t`We read your home page and up to ten pages about your work, then show what we found. Nothing is added until you choose.`}
			</Text>
			<TextField isInvalid={tried && problem !== null} isDisabled={importing}>
				<Label>{t`Your website`}</Label>
				<Input
					value={text}
					onChangeText={setText}
					accessibilityLabel={t`Your website`}
					placeholder="yourname.com"
					autoCapitalize="none"
					autoCorrect={false}
					autoComplete="off"
					keyboardType="url"
					variant="secondary"
					testID="portfolio-site-address"
				/>
				<FieldError>{tried ? problem : null}</FieldError>
			</TextField>
			<ControlField
				isSelected={own}
				onSelectedChange={setOwn}
				isDisabled={importing}
				isInvalid={tried && !own}
				testID="portfolio-site-own"
			>
				<ControlField.Indicator>
					<Checkbox />
				</ControlField.Indicator>
				<View className="flex-1">
					<Label>{t`This is my own site`}</Label>
					{tried && !own ? <FieldError>{t`Confirm this is your own site.`}</FieldError> : null}
				</View>
			</ControlField>
			{/* The free import runs on Rezumi AI, which the iPhone app doesn't use. */}
			{free && canUseRezumiAi() ? <Text size="xs" tone="muted">{t`Your first website import is free.`}</Text> : null}
			{importing ? (
				<View className="flex-row items-center gap-2">
					<Spinner size="sm" />
					<Text tone="muted" accessibilityLiveRegion="polite">
						{siteImportStepLabel(progress)}
					</Text>
				</View>
			) : null}
			<ErrorLine message={error} />
			<Text size="xs" tone="muted">
				{t`The pages' text goes to the AI. Pictures of the works you add are copied to your portfolio's storage.`}
			</Text>
			<Button isDisabled={importing || !text.trim()} onPress={() => void start()} testID="portfolio-site-find">
				{t`Find my works`}
			</Button>
		</View>
	);
}

type ErrorLineProps = { message: string | null };

function ErrorLine({ message }: ErrorLineProps) {
	return message ? (
		<Text tone="danger" accessibilityLiveRegion="polite">
			{message}
		</Text>
	) : null;
}
