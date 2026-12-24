import type { DurableObjectState, WebSocket } from "@cloudflare/workers-types";
import { z } from "zod";

const inputSchema = z.discriminatedUnion("operation", [
	z.object({
		operation: z.literal("consume"),
		window: z.number().positive(),
		max: z.number().int().positive(),
		rolling: z.boolean().optional(),
	}),
	// Adds `amount` (0 reads) to a running total; with `max`, an amount that would pass it is refused and not added.
	z.object({
		operation: z.literal("add"),
		amount: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
		window: z.number().positive(),
		max: z.number().int().positive().optional(),
	}),
	z.object({ operation: z.literal("set"), value: z.string(), ttl: z.number().positive() }),
	z.object({ operation: z.literal("get") }),
	z.object({ operation: z.literal("publish"), value: z.string().max(8192) }),
]);
type Entry = { expiresAt: number; count?: number; value?: string };
/** Close codes an endpoint may report but never send (RFC 6455, section 7.4.1). */
const RESERVED_CLOSE_CODES = new Set([1004, 1005, 1006, 1015]);
declare const WebSocketPair: new () => { 0: WebSocket; 1: WebSocket };

/** One object per key: unrelated users never contend for the same counter or run state. */
export class Coordination {
	constructor(private readonly ctx: DurableObjectState) {}

	async fetch(request: Request): Promise<Response> {
		if (request.headers.get("upgrade") === "websocket") {
			const pair = new WebSocketPair();
			this.ctx.acceptWebSocket(pair[1]);
			return new Response(null, { status: 101, webSocket: pair[0] } as ResponseInit);
		}
		const input = inputSchema.parse(await request.json());
		if (input.operation === "publish") {
			for (const socket of this.ctx.getWebSockets()) {
				try {
					socket.send(input.value);
				} catch {
					socket.close(1011, "Delivery failed");
				}
			}
			return Response.json(null);
		}
		const now = Date.now();
		const result = this.ctx.storage.transactionSync(() => {
			const stored = this.ctx.storage.kv.get<Entry>("entry");
			const entry = stored && stored.expiresAt > now ? stored : undefined;
			if (input.operation === "get") return entry?.value ?? null;
			if (input.operation === "set") {
				this.ctx.storage.kv.put("entry", { value: input.value, expiresAt: now + input.ttl });
				return null;
			}
			const count = entry?.count ?? 0;
			if (input.operation === "add") {
				const allowed = input.max === undefined || count + input.amount <= input.max;
				const expiresAt = entry?.expiresAt ?? now + input.window;
				if (allowed && input.amount > 0) this.ctx.storage.kv.put("entry", { count: count + input.amount, expiresAt });
				return { allowed, total: allowed ? count + input.amount : count, reset: expiresAt };
			}
			const allowed = count < input.max;
			const expiresAt = allowed && input.rolling ? now + input.window : (entry?.expiresAt ?? now + input.window);
			if (allowed) this.ctx.storage.kv.put("entry", { count: count + 1, expiresAt });
			return { allowed, remaining: Math.max(0, input.max - count - (allowed ? 1 : 0)), reset: expiresAt };
		});
		// Schedule only once per active key. The alarm reschedules itself if accepted requests extend the expiry.
		const entry = this.ctx.storage.kv.get<Entry>("entry");
		if (entry && (await this.ctx.storage.getAlarm()) === null) await this.ctx.storage.setAlarm(entry.expiresAt);
		return Response.json(result);
	}

	async alarm(): Promise<void> {
		const entry = this.ctx.storage.kv.get<Entry>("entry");
		if (entry && entry.expiresAt > Date.now()) await this.ctx.storage.setAlarm(entry.expiresAt);
		else await this.ctx.storage.deleteAll();
	}

	webSocketClose(socket: WebSocket, code: number, reason: string): void {
		// 1006 and the other reserved codes report a connection that dropped without a Close frame: there is nothing to
		// answer, and `close()` refuses them.
		if (code >= 1000 && code < 5000 && !RESERVED_CLOSE_CODES.has(code)) socket.close(code, reason);
	}
	webSocketError(socket: WebSocket): void {
		socket.close(1011, "Connection failed");
	}
}
