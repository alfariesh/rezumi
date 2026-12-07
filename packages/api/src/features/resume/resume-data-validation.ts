import type { ResumeData } from "@rezumi/schema/resume/data";
import { ORPCError } from "@orpc/client";
import { SEMANTIC_CSS_LIMITS_V1 } from "@rezumi/resume/stylesheet";
import { parseResumeData, upgradeResumeDesign } from "@rezumi/schema/resume/data";
import { syncResumeDates, upgradeResumeDates } from "@rezumi/schema/resume/dates";
import { parseResumeDataForWrite } from "@rezumi/schema/resume/write";
import { storable } from "@rezumi/utils/storable";

function parseApiResumeData(data: unknown, code: "BAD_REQUEST" | "INTERNAL_SERVER_ERROR", message: string): ResumeData {
	try {
		const parsed = code === "BAD_REQUEST" ? parseResumeDataForWrite(data) : parseResumeData(data);
		const source = parsed.metadata.stylesheet?.source.text;
		if (source !== undefined && new TextEncoder().encode(source).byteLength > SEMANTIC_CSS_LIMITS_V1.maxSourceBytes) {
			throw new Error("The stylesheet source exceeds the Semantic CSS byte limit.");
		}
		return parsed;
	} catch (cause) {
		throw new ORPCError(code, {
			status: code === "BAD_REQUEST" ? 400 : 500,
			message,
			cause,
		});
	}
}

/**
 * Validates data before it's saved, then writes each entry's date text from its structured dates. Characters the
 * database refuses are dropped first, so one pasted character can't make every later save fail.
 */
export const parseWritableResumeData = (input: unknown) => {
	const data = storable(input);
	const parsed = parseApiResumeData(data, "BAD_REQUEST", "Resume data does not match the canonical schema.");
	upgradeResumeDates(parsed);
	syncResumeDates(parsed);
	// Stored data names only lineup templates and resume icon set icons, whatever an older client or an agent sent.
	upgradeResumeDesign(parsed, data);
	return parsed;
};

export const parseStoredResumeData = (data: unknown) =>
	parseApiResumeData(data, "INTERNAL_SERVER_ERROR", "Stored resume data does not match the canonical schema.");
