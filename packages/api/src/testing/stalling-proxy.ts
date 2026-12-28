import type { AddressInfo, Socket } from "node:net";
import { connect, createServer } from "node:net";

/**
 * What goes wrong: the message stops halfway (`cut`), PostgreSQL gets it and acts on it but its answer never comes back
 * (`unanswered`), or the connection closes instead of passing it on (`dropped`).
 */
type Failure = "cut" | "unanswered" | "dropped";

/**
 * PostgreSQL behind a connection that can stop halfway through a message, for tests. With `keepsServerSide`, the
 * server's side of a stalled connection stays open when the client leaves, as it can behind a pooler or a tunnel.
 */
export async function stallingProxy(target: URL, keepsServerSide: boolean) {
	let stall: { text: string; times: number; failure: Failure } | undefined;
	let onStall: (() => void) | undefined;
	let sent = "";
	const held: { upstream: Socket; rest: Buffer[] }[] = [];
	const sockets = new Set<Socket>();

	const server = createServer((client) => {
		const upstream = connect(Number(target.port || 5432), target.hostname);
		let stalled: { upstream: Socket; rest: Buffer[] } | undefined;
		let answers = true;
		for (const socket of [client, upstream]) {
			sockets.add(socket);
			socket.on("error", () => undefined);
		}
		client.on("data", (chunk: Buffer) => {
			sent += chunk.toString("latin1");
			if (stalled) {
				stalled.rest.push(chunk);
				return;
			}
			if (!stall || !chunk.includes(stall.text)) {
				upstream.write(chunk);
				return;
			}
			const { failure } = stall;
			stall.times -= 1;
			if (stall.times === 0) stall = undefined;
			// Without the message's last byte, PostgreSQL waits for it.
			const cut = failure === "cut" ? chunk.length - 1 : chunk.length;
			answers = failure !== "unanswered";
			stalled = { upstream, rest: [chunk.subarray(cut)] };
			held.push(stalled);
			if (failure === "dropped") {
				upstream.destroy();
				client.destroy();
			} else upstream.write(chunk.subarray(0, cut));
			onStall?.();
		});
		upstream.on("data", (chunk: Buffer) => {
			if (answers) client.write(chunk);
		});
		client.on("close", () => {
			if (!stalled || !keepsServerSide) upstream.destroy();
		});
		upstream.on("close", () => client.destroy());
	});
	await new Promise<void>((resolve) => {
		server.listen(0, "127.0.0.1", resolve);
	});

	const url = new URL(target);
	url.hostname = "127.0.0.1";
	url.port = String((server.address() as AddressInfo).port);
	return {
		url: url.toString(),
		/** Stops the next connection, or the next `times` connections, that send `text`. Resolves when one has. */
		stallOn: (text: string, { failure = "cut", times = 1 }: { failure?: Failure; times?: number } = {}) => {
			stall = { text, times, failure };
			return new Promise<void>((resolve) => {
				onStall = resolve;
			});
		},
		stalledCount: () => held.length,
		/** Everything clients sent since the last reset. */
		sent: () => sent,
		/** The stalled bytes arrive after all. */
		deliver: () => {
			for (const { upstream, rest } of held) if (!upstream.destroyed) upstream.write(Buffer.concat(rest));
		},
		reset: () => {
			stall = undefined;
			sent = "";
			for (const { upstream } of held.splice(0)) upstream.destroy();
		},
		close: () => {
			for (const socket of sockets) socket.destroy();
			server.close();
		},
	};
}
