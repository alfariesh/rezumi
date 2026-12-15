// One run of "fill the Profile from what I have" on a phone: what was entered, each source's run (createSourceRunner
// from @rezumi/resume, as on the web), and the review of what they found. Plan and credit refusals explain themselves
// in the API client, so nothing here shows them again.
import type { PickedFile } from "./read-file";
import type { SavedOnboarding } from "./saved-run";
import type { SiteImportProgress } from "@rezumi/portfolio/site-import";
import type {
	PhotoCandidate,
	SourceAvailability,
	SourceId,
	SourceInputProblem,
	SourceInputs,
	SourceRequest,
	SourceRuns,
} from "@rezumi/resume/profile-sources";
import type { ProfileData } from "@rezumi/schema/profile/data";
import type { SourceResult } from "@rezumi/schema/profile/sources";
import type { WebsiteImportResult } from "@rezumi/schema/profile/website-import";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import {
	applyReview,
	clearEditedProblems,
	createSourceRunner,
	emptySourceInputs,
	hasSourceInput,
	isFetching,
	keptPhoto,
	mergeSourceResults,
	photoCandidates,
	readSourceInputs,
	reviewGroups,
	withKeptPhoto,
} from "@rezumi/resume/profile-sources";
import { refreshSources } from "./queries";
import { readResumeFile } from "./read-file";
import { client } from "@/api/client";
import { importSite, keptImport } from "@/features/site-import/import-site";

type SourcesFlowOptions = {
	base: ProfileData;
	availability: SourceAvailability;
	/** The account's own photo (from signing in), offered while the Profile has none. */
	accountImage: string | null;
	/** Prefilled GitHub username (the account's GitHub sign-in). */
	github: string;
	/** Whether a PDF or Word file can go to the account's AI (else a PDF's text layer is read by the server). */
	aiAvailable: boolean;
	/** An onboarding picked up again. */
	restore: SavedOnboarding | null;
	/** The account a website import belongs to. */
	scope: string | null;
};

/** The website import behind the website's run: its progress while it runs, then its result (the work drafts). */
export type SiteImportState = { key: string; progress: SiteImportProgress | null; result: WebsiteImportResult | null };

type SimpleRequest = Exclude<SourceRequest<PickedFile>, { id: "website" }> | { id: "website"; url: string };

function fetchSource(request: SimpleRequest, aiAvailable: boolean): Promise<SourceResult> {
	switch (request.id) {
		case "file":
			return readResumeFile(request.file, aiAvailable);
		case "linkedin":
			return client.profile.sources.linkedin({ url: request.url });
		case "github":
			return client.profile.sources.github({ username: request.username });
		case "website":
			return client.profile.sources.website({ url: request.url });
	}
}

export function useSourcesFlow(options: SourcesFlowOptions) {
	const { base, availability, accountImage, github, aiAvailable, restore, scope } = options;
	const queryClient = useQueryClient();
	const [inputs, setInputs] = useState<SourceInputs<PickedFile>>(() =>
		restore ? { ...restore.inputs, file: null } : emptySourceInputs<PickedFile>(github),
	);
	const [problems, setProblems] = useState<Partial<Record<SourceId, SourceInputProblem>>>({});
	const [excluded, setExcluded] = useState<Set<string>>(() => new Set(restore?.excluded ?? []));
	const [photoChoice, setPhotoChoice] = useState<string | null | undefined>(restore?.photo);
	const [runs, setRuns] = useState<SourceRuns>(() => restore?.runs ?? {});
	// A file read before the app closed: the file itself is gone, its result stays until another file replaces it.
	const [restoredFile, setRestoredFile] = useState(() => restore?.runs.file?.status === "done");
	const [runner] = useState(() =>
		createSourceRunner<PickedFile>({
			onChange: setRuns,
			initial: restore?.runs ?? {},
		}),
	);

	// A website the person owns is imported: one import at a time, and one no longer wanted (or the screen closing) stops,
	// so its credits come back.
	const [site, setSite] = useState<SiteImportState | null>(null);
	const siteRun = useRef<{ key: string; controller: AbortController } | null>(null);
	useEffect(() => () => siteRun.current?.controller.abort(), []);

	const startSite = (key: string) => {
		siteRun.current?.controller.abort();
		const current = { key, controller: new AbortController() };
		siteRun.current = current;
		return {
			signal: current.controller.signal,
			update: (progress: SiteImportProgress | null, result: WebsiteImportResult | null = null) => {
				if (siteRun.current === current) setSite({ key, progress, result });
			},
		};
	};

	const fetchSite = async (key: string, url: string): Promise<SourceResult> => {
		if (!scope) throw new Error("Sign in to import a website.");
		const { signal, update } = startSite(key);
		update(null);
		const result = await importSite(url, scope, update, signal);
		update(null, result);
		refreshSources(queryClient);
		return result.profile;
	};

	// This render's reader: a connection set up meanwhile counts for the next run or retry.
	const read = (request: SourceRequest<PickedFile>) =>
		request.id === "website" && request.own ? fetchSite(request.key, request.url) : fetchSource(request, aiAvailable);

	const run = (wanted: SourceRequest<PickedFile>[]) => {
		const own = wanted.find((request) => request.id === "website" && request.own);
		if (siteRun.current && siteRun.current.key !== own?.key) {
			siteRun.current.controller.abort();
			siteRun.current = null;
		}
		runner.run(wanted, read);
	};

	// The restored file's result is asked for again under its own key, so the runner keeps it as found.
	const restoredFileRequest = (): SourceRequest<PickedFile>[] =>
		restoredFile && !inputs.file && runs.file ? [{ id: "file", key: runs.file.key, file: { name: "", uri: "" } }] : [];

	// A run picked up again: sources still being read when the app closed are read again from what was entered
	// (alongside the finished ones, which the runner keeps). A file can't be: it's chosen again on the first step.
	useEffect(() => {
		if (!restore) return;
		const { requests } = readSourceInputs(inputs, availability);
		// The finished import's works aren't kept on the device: the server still has them for a day.
		const own = requests.find((request) => request.id === "website" && request.own);
		if (own?.id === "website" && scope && restore.runs.website?.key === own.key) {
			const { signal, update } = startSite(own.key);
			keptImport(own.url, scope, signal).then(
				(result) => {
					if (result) update(null, result);
				},
				() => {}, // The screen closed meanwhile.
			);
		}
		const again = requests.filter((request) => request.id !== "file" && restore.rerun.includes(request.id));
		if (again.length === 0) return;
		const kept = requests.filter((request) => restore.runs[request.id]?.status === "done");
		run([...restoredFileRequest(), ...kept, ...again]);
		// oxlint-disable-next-line react-hooks/exhaustive-deps -- once, for the run as it was restored
	}, []);

	const merged = mergeSourceResults(base, runs);
	const groups = reviewGroups(base, merged);
	const photos = photoCandidates(base, runs, accountImage);
	const photo = keptPhoto(photos, photoChoice);

	return {
		inputs,
		problems,
		runs,
		/** The import behind the website's run, while that run is the latest one. */
		site: site && runs.website?.key === site.key ? site : null,
		fetching: isFetching(runs),
		merged,
		groups,
		excluded,
		photos,
		photo,
		/** What the person picked for the photo (undefined until they pick), to save with the run. */
		photoChoice,
		/** A file read before the app closed, kept while no other file is chosen. */
		restoredFile: restoredFile && !inputs.file,
		removeRestoredFile: () => setRestoredFile(false),
		// A file restored from before counts as entered: its result is there to review.
		hasInput: hasSourceInput(inputs, availability) || (restoredFile && !inputs.file),
		change: (patch: Partial<SourceInputs<PickedFile>>) => {
			setInputs((current) => ({ ...current, ...patch }));
			setProblems((current) => clearEditedProblems(current, patch));
		},
		/** Starts the sources entered; returns the problems that stop it, or null when it started. */
		start: () => {
			const { requests, problems: found } = readSourceInputs(inputs, availability);
			setProblems(found);
			if (Object.keys(found).length > 0) return found;
			run([...restoredFileRequest(), ...requests]);
			return null;
		},
		/** Goes on with no source: nothing runs or gets merged. */
		skip: () => {
			setProblems({});
			run([]);
		},
		retry: (id: SourceId) => runner.retry(id, read),
		setExcluded,
		setPhoto: setPhotoChoice,
		/**
		 * The reviewed Profile with the kept photo copied into the account's uploads. `onto` is the Profile to add to
		 * when it changed since the review was built (saved elsewhere meanwhile): what was found and kept goes onto it, so
		 * nothing saved in between is lost, and a photo set in between stays.
		 */
		finish: (copied: Map<string, string>, onto: ProfileData = base) =>
			withKeptPhoto(
				applyReview(onto, onto === base ? merged : mergeSourceResults(onto, runs), excluded),
				onto.picture.url === base.picture.url
					? (photos.find((candidate: PhotoCandidate) => candidate.url === photo) ?? null)
					: null,
				copied,
				async (url) => (await client.profile.sources.adoptPhoto({ url })).url,
			),
	};
}
