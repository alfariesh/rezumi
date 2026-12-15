// How one request ends when the network misbehaves: every failure is one worded error, a stalled request ends by
// itself, and only the person's own stop stays an abort.
import { i18n } from "@lingui/core";
import {
	ConnectionError,
	LONG_REQUEST_TIMEOUT_MS,
	REQUEST_TIMEOUT_MS,
	requestTimeout,
	withConnection,
} from "./connection";

const untilAborted = (signal: AbortSignal) =>
	new Promise<never>((_resolve, reject) => {
		signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
	});

beforeAll(() => i18n.loadAndActivate({ locale: "en", messages: {} }));
beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

it("words a platform failure for the person", async () => {
	const failed = withConnection(() => Promise.reject(new Error("fetch failed: Unable to resolve host")), {
		timeout: 100,
	});
	await expect(failed).rejects.toMatchObject({
		name: "ConnectionError",
		message: "You seem to be offline. Check your connection and try again.",
	});
	expect(jest.getTimerCount()).toBe(0);
});

it("ends a stalled request, and doesn't call it the person's own stop", async () => {
	const stalled = withConnection(untilAborted, { timeout: 100 }).catch((error: unknown) => error);
	await jest.advanceTimersByTimeAsync(100);
	const error = await stalled;
	expect(error).toBeInstanceOf(ConnectionError);
	expect((error as Error).message).toMatch(/taking too long/);
});

it("keeps the person's stop an abort", async () => {
	const controller = new AbortController();
	const stopped = withConnection(untilAborted, { signal: controller.signal, timeout: 100 });
	controller.abort();
	await expect(stopped).rejects.toMatchObject({ name: "AbortError" });
});

it("still passes an abort on to a stream after its headers came in", async () => {
	const controller = new AbortController();
	const signal = await withConnection((inner) => Promise.resolve(inner), { signal: controller.signal, timeout: null });
	controller.abort();
	expect(signal.aborted).toBe(true);
});

it("gives AI, files and site reading longer than a save", () => {
	for (const path of ["ai/parsePdf", "profile/sources/website", "applications/ai/tailorResume", "portfolio/unfurl"])
		expect(requestTimeout(`/api/rpc/${path}`)).toBe(LONG_REQUEST_TIMEOUT_MS);
	for (const path of ["resume/update", "applications/update", "portfolio/update", "aiProviders/list"])
		expect(requestTimeout(`/api/rpc/${path}`)).toBe(REQUEST_TIMEOUT_MS);
});
