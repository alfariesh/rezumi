// Portfolio edits not on the server yet, kept on this device per account so the system closing the app (offline, or in
// the background) doesn't lose them. Written when the app leaves the screen or a save fails, removed once everything
// saved or the person leaves the editor (which asks first). Sign-out removes it (`scopedStoragePrefixes`).
import type { Portfolio } from "../queries";
import type { PortfolioData } from "@rezumi/schema/portfolio/data";
import Storage from "expo-sqlite/kv-store";
import { parsePortfolioData } from "@rezumi/schema/portfolio/data";

const keyOf = (scope: string) => `rezumi:portfolio-pending:${scope}:edits`;

/** The edits, and the saved version they were made on. */
type PendingPortfolio = { id: string; base: PortfolioData; data: PortfolioData; updatedAt: Date };

export function storePendingPortfolio(scope: string, pending: PendingPortfolio) {
	try {
		Storage.setItemSync(keyOf(scope), JSON.stringify(pending));
	} catch {
		// The edits stay on screen; they just won't survive the app being closed.
	}
}

export function clearPendingPortfolio(scope: string) {
	try {
		Storage.removeItemSync(keyOf(scope));
	} catch {
		// Left behind: the next open sends it again, and the version check catches anything stale.
	}
}

export function loadPendingPortfolio(scope: string, portfolio: Portfolio): PendingPortfolio | null {
	try {
		const raw = Storage.getItemSync(keyOf(scope));
		if (!raw) return null;
		const { id, base, data, updatedAt } = JSON.parse(raw) as Record<string, unknown>;
		if (id !== portfolio.id || typeof updatedAt !== "string") return null;
		return { id, base: parsePortfolioData(base), data: parsePortfolioData(data), updatedAt: new Date(updatedAt) };
	} catch {
		return null;
	}
}
