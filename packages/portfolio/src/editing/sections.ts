import type { PortfolioData } from "@rezumi/schema/portfolio/data";
import type { PortfolioSectionKey } from "@rezumi/schema/portfolio/sections";

const customIdOf = (key: PortfolioSectionKey) => (key.startsWith("custom:") ? key.slice("custom:".length) : null);

/**
 * Whether a section is switched off. The editors keep that in `sections.hidden`; one of the portfolio's own sections
 * may also carry its own `hidden`, which the assistant and connected agents can set, and the page heeds both.
 */
export function isSectionHidden(data: Pick<PortfolioData, "sections" | "custom">, key: PortfolioSectionKey): boolean {
	if (data.sections.hidden.includes(key)) return true;
	const id = customIdOf(key);
	return id !== null && data.custom.some((section) => section.id === id && section.hidden);
}

/** Switches a section off or on. Showing it clears its own `hidden` too, or it would stay off the page. */
export function setSectionHidden(
	draft: Pick<PortfolioData, "sections" | "custom">,
	key: PortfolioSectionKey,
	hidden: boolean,
): void {
	const rest = draft.sections.hidden.filter((entry) => entry !== key);
	draft.sections.hidden = hidden ? [...rest, key] : rest;
	const id = customIdOf(key);
	const own = !hidden && id !== null ? draft.custom.find((section) => section.id === id) : undefined;
	if (own?.hidden) own.hidden = false;
}
