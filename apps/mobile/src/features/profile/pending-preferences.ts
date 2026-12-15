// Preferences not on the server yet, kept on this device per account so leaving the tab or closing the app after a
// failed (offline) save doesn't lose them. Removed once they save; sign-out removes the account's copy
// (`scopedStoragePrefixes` in src/auth/session.ts).
import type { CareerProfileData } from "@rezumi/schema/career";
import { careerProfileDataSchema } from "@rezumi/schema/career";

type KeyValueStorage = {
	getItemSync: (key: string) => string | null;
	setItemSync: (key: string, value: string) => void;
	removeItemSync: (key: string) => void;
};

const keyOf = (scope: string) => `rezumi:preferences-pending:${scope}:edits`;

/** Keeps the edits with what they were made on; a full or failing store only means they can't come back. */
export function storePendingPreferences(
	storage: KeyValueStorage,
	scope: string,
	pending: { base: CareerProfileData; value: CareerProfileData },
) {
	try {
		storage.setItemSync(keyOf(scope), JSON.stringify(pending));
	} catch {
		// The edits stay on screen.
	}
}

export function clearPendingPreferences(storage: KeyValueStorage, scope: string) {
	try {
		storage.removeItemSync(keyOf(scope));
	} catch {
		// Left behind: the next visit saves it again.
	}
}

/**
 * The server's preferences with the kept edits on top: only the fields edited here, so one changed elsewhere meanwhile
 * keeps its newer value. The server's own when nothing is kept, or what's kept can't be read.
 */
export function withPendingPreferences(
	storage: KeyValueStorage,
	scope: string | null,
	server: CareerProfileData,
): CareerProfileData {
	if (!scope) return server;
	try {
		const raw = storage.getItemSync(keyOf(scope));
		if (!raw) return server;
		const { base, value } = JSON.parse(raw) as { base: Record<string, unknown>; value: Record<string, unknown> };
		const edited = Object.fromEntries(
			Object.entries(value).filter(([field, next]) => JSON.stringify(next) !== JSON.stringify(base[field])),
		);
		const merged = careerProfileDataSchema.safeParse({ ...server, ...edited });
		return merged.success ? merged.data : server;
	} catch {
		return server;
	}
}
