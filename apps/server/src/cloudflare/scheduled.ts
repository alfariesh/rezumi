import { createHmac, timingSafeEqual } from "node:crypto";
import { env } from "@rezumi/env/server";

/**
 * Cloudflare places only a Worker's default `fetch()` handler, never `scheduled()`: a cron tick starts wherever there is
 * room, and each of its dozens of queries then crosses to the database and back (a tick with nothing to do took 9 s).
 * So the tick calls this path on the Worker itself through the SELF service binding, and the work runs next to
 * PostgreSQL like every request. The path sits under `/api/`, which goes to the Worker before the static assets.
 */
export const SCHEDULED_WORK_PATH = "/api/internal/scheduled";

const TOKEN_HEADER = "x-rezumi-scheduled";
/** Generous: the call takes well under a second to arrive. */
const TOKEN_TTL_MS = 60_000;

/** A key of its own, derived from AUTH_SECRET, so this token can't stand in for another use of the secret. */
const sign = (expires: number) =>
	createHmac("sha256", createHmac("sha256", env.AUTH_SECRET).update("rezumi:scheduled-work:v1").digest())
		.update(String(expires))
		.digest("hex");

/** The call a cron tick makes to its own Worker. The address is public, so a token says who sent it. */
export function scheduledWorkRequest(now = Date.now()): Request {
	const expires = now + TOKEN_TTL_MS;
	return new Request(new URL(SCHEDULED_WORK_PATH, env.APP_URL), {
		method: "POST",
		headers: { [TOKEN_HEADER]: `${expires}.${sign(expires)}` },
	});
}

export function isScheduledWorkRequest(request: Request, now = Date.now()): boolean {
	const match = /^(\d{1,15})\.([a-f0-9]{64})$/.exec(request.headers.get(TOKEN_HEADER) ?? "");
	if (request.method !== "POST" || !match?.[1] || !match[2]) return false;
	const expires = Number(match[1]);
	if (expires <= now || expires > now + TOKEN_TTL_MS) return false;
	return timingSafeEqual(Buffer.from(match[2], "hex"), Buffer.from(sign(expires), "hex"));
}
