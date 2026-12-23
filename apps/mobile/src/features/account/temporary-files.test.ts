import { clearTemporaryFiles, exportedFiles } from "./temporary-files";

const mockEntries: { name: string; exists: boolean; delete: jest.Mock }[] = [];
jest.mock("expo-file-system", () => {
	class MockEntry {
		name: string;
		exists = true;
		delete = jest.fn();
		constructor(mockName: string) {
			this.name = mockName;
		}
	}
	return {
		Directory: class extends MockEntry {},
		File: class extends MockEntry {},
		Paths: { cache: { list: () => mockEntries } },
	};
});

const { Directory, File } = jest.requireMock<{
	Directory: new (name: string) => (typeof mockEntries)[number];
	File: new (name: string) => (typeof mockEntries)[number];
}>("expo-file-system");

const exports = [
	new Directory("resume-export-1"),
	new Directory("portfolio-export-1"),
	new File("rezumi-1.json"),
	new File("workspace-notes.md"),
	new File("practise-speech-1.mp3"),
	new File("interview.ics"),
];
const working = [new Directory("DocumentPicker"), new Directory("ExpoAudio"), new File("check-parser-1-a.pdf")];
const kept = [new Directory("document-thumbnails-v1"), new Directory("http-cache"), new File("other.bin")];

beforeEach(() => {
	mockEntries.splice(0, mockEntries.length, ...exports, ...working, ...kept);
	for (const entry of mockEntries) entry.delete.mockReset();
});

it("lists only finished exports for Clear cache", () => {
	expect(exportedFiles()).toEqual(exports);
});

it("deletes exports and picked files on sign-out, going on past one that fails", () => {
	exports[0]?.delete.mockImplementation(() => {
		throw new Error("in use");
	});
	expect(() => clearTemporaryFiles()).toThrow("in use");
	for (const entry of [...exports, ...working]) expect(entry.delete).toHaveBeenCalledTimes(1);
	for (const entry of kept) expect(entry.delete).not.toHaveBeenCalled();
});
