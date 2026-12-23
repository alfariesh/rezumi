// Sending one request: a limit on how long it may take, and one error for every way the network can fail, worded for
// the person. The platform's own failures ("fetch failed: Unable to resolve host…") never reach a screen.
import { t } from "@lingui/core/macro";

/** The request never got an answer: offline, a dropped connection, or no answer in time. */
export class ConnectionError extends TypeError {
	override name = "ConnectionError";
}

/** Everyday reads and saves. Without a limit one stalled save would hold the editor, and the next document, forever. */
export const REQUEST_TIMEOUT_MS = 30_000;
/** Work the server itself takes long over: AI, reading a site or a file, uploads and exports. */
export const LONG_REQUEST_TIMEOUT_MS = 300_000;

const LONG_OPERATIONS =
	/^\/api\/rpc\/(?:ai\/|agent\/|jobs\/|applications\/ai\/|applications\/saveLogo|aiProviders\/test|auth\/exportData|career\/(?:generate|voice)|coverLetters\/(?:draft|import)|portfolio\/(?:ai\/|unfurl|fetchRemote|import|addImage|preview)|profile\/(?:sources\/|fillFromResume)|resume\/import|storage\/)/;

export const requestTimeout = (path: string) =>
	LONG_OPERATIONS.test(path) ? LONG_REQUEST_TIMEOUT_MS : REQUEST_TIMEOUT_MS;

/**
 * Runs `send` with a signal that aborts with `signal`, or after `timeout` ms (null: no limit, for streams). Only the
 * caller's own abort stays an abort: that one means "the person stopped it".
 */
export async function withConnection<T>(
	send: (signal: AbortSignal) => Promise<T>,
	{ signal, timeout }: { signal?: AbortSignal | null | undefined; timeout: number | null },
): Promise<T> {
	const controller = new AbortController();
	const abort = () => controller.abort(signal?.reason);
	if (signal?.aborted) abort();
	signal?.addEventListener("abort", abort);
	let late = false;
	const timer =
		timeout === null
			? undefined
			: setTimeout(() => {
					late = true;
					controller.abort();
				}, timeout);
	try {
		return await send(controller.signal);
	} catch (error) {
		if (signal?.aborted) throw error;
		if (late) throw new ConnectionError(t`This is taking too long. Check your connection and try again.`);
		throw new ConnectionError(t`You seem to be offline. Check your connection and try again.`, { cause: error });
	} finally {
		clearTimeout(timer);
		// A stream goes on after its headers: the caller's abort must still reach it.
		if (timeout !== null) signal?.removeEventListener("abort", abort);
	}
}
