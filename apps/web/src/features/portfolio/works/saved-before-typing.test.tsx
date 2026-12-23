// @vitest-environment happy-dom

import type { PortfolioData } from "@rezumi/schema/portfolio/data";
import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { produce } from "immer";
import { newWork, retitleWork } from "@rezumi/portfolio/editing";
import { parsePortfolioData } from "@rezumi/schema/portfolio/data";
import { useSavedBeforeTyping } from "./saved-before-typing";

const server = vi.hoisted(() => ({ saved: null as unknown }));
vi.mock("../editor/store", () => ({ lastSavedData: () => server.saved }));

const start = produce(parsePortfolioData({}), (draft) => {
	draft.works.items.push(newWork(draft, "Kopi app"));
});

describe("renaming a published work", () => {
	let data: PortfolioData;
	beforeEach(() => {
		data = start;
		server.saved = start;
	});

	const type = (title: string, saved: PortfolioData | null) => {
		data = produce(data, (draft) => {
			const [work] = draft.works.items;
			if (work) retitleWork(draft, work, title, saved);
		});
		// A pause in typing saves.
		server.saved = data;
	};

	it("keeps the address people have, however often typing pauses long enough to save", () => {
		const { result } = renderHook(() => useSavedBeforeTyping());
		for (const title of [
			"",
			"Coffee",
			"Coffee ordering",
			"Coffee ordering app",
			"Coffee ordering app for",
			"Coffee app",
		])
			type(title, result.current.savedBeforeTyping());
		expect(data.works.items[0]).toMatchObject({ slug: "coffee-app", previousSlugs: ["kopi-app"] });
	});

	it("counts the address it had when the field was left", () => {
		const { result } = renderHook(() => useSavedBeforeTyping());
		type("Kopi Senja", result.current.savedBeforeTyping());
		result.current.endTyping();
		type("Kopi Pagi", result.current.savedBeforeTyping());
		expect(data.works.items[0]).toMatchObject({ slug: "kopi-pagi", previousSlugs: ["kopi-senja", "kopi-app"] });
	});
});
