import { careerProfileDataSchema } from "@rezumi/schema/career";
import { clearPendingPreferences, storePendingPreferences, withPendingPreferences } from "./pending-preferences";

const memory = new Map<string, string>();
const storage = {
	getItemSync: (key: string) => memory.get(key) ?? null,
	setItemSync: (key: string, value: string) => void memory.set(key, value),
	removeItemSync: (key: string) => void memory.delete(key),
};
const base = careerProfileDataSchema.parse({});

beforeEach(() => memory.clear());

it("puts only the edited fields back over what the server has now", () => {
	storePendingPreferences(storage, "ayu", { base, value: { ...base, targetRoles: ["Data analyst"] } });
	const server = { ...base, maxOfficeDays: 2 };
	expect(withPendingPreferences(storage, "ayu", server)).toEqual({ ...server, targetRoles: ["Data analyst"] });
});

it("never shows one account's edits to another, or after they're saved", () => {
	storePendingPreferences(storage, "ayu", { base, value: { ...base, targetRoles: ["Data analyst"] } });
	expect(withPendingPreferences(storage, "budi", base)).toEqual(base);
	clearPendingPreferences(storage, "ayu");
	expect(withPendingPreferences(storage, "ayu", base)).toEqual(base);
});

it("ignores a damaged copy", () => {
	memory.set("rezumi:preferences-pending:ayu:edits", "{");
	expect(withPendingPreferences(storage, "ayu", base)).toEqual(base);
});
