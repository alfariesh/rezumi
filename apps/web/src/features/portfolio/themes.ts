import type { PortfolioHeroEffect, PortfolioTheme } from "@rezumi/schema/portfolio/themes";
import { t } from "@lingui/core/macro";
import { portfolioThemePicture, portfolioThemeSample } from "@rezumi/portfolio/theme-sample";

/**
 * A theme's gallery picture (`pnpm --filter @rezumi/tooling portfolio:previews`): the top of its sample page with a
 * fictional persona, in the page's language when it has samples of its own, else English.
 */
export function themePicture(theme: PortfolioTheme, locale: string) {
	const { thumb, full } = portfolioThemePicture(theme, locale);
	return { src: thumb, srcSet: `${thumb} 600w, ${full} 1200w` };
}

/** A theme's whole sample page, as a still document for a sandboxed preview frame (`portfolio:samples`). */
export const themeSample = portfolioThemeSample;

/** What each theme looks like, in the theme gallery (create dialog and Design). */
export const themeDescription = (theme: PortfolioTheme) =>
	({
		lugas: t`One calm column, a big name and your work as a clear list.`,
		prima: t`Formal and structured: a timeline, case studies and numbers in neat cards.`,
		kanvas: t`Big pictures first, with your name across the page.`,
		mozaik: t`Playful tiles that fit your intro, numbers and work together.`,
		paper: t`Warm paper, fine borders, folded corners and alternating stories of your work.`,
		brutal: t`Bold type, solid colours, thick outlines and hard offset shadows.`,
		sintaks: t`A terminal window for your intro, repositories for your work and a git log of your career.`,
		warta: t`A magazine: your name as the masthead, a cover story and articles with reading times.`,
		sisi: t`A split screen: your intro stays at the side while your story scrolls beside it.`,
		aurora: t`Frosted glass cards floating over a glowing wash of color.`,
		rancang: t`A blueprint of your career: drafting grid, dimension lines and stamped labels.`,
		galeri: t`A quiet gallery: fine serif type, wide margins and your work shown large.`,
		balok: t`Your initials built from 3D cubes that visitors can knock over, on a page of thick, pressable blocks.`,
		kristal: t`A turning 3D crystal that splits light into color beside your name, on a dark, spacious page.`,
		kontur: t`A 3D paper landscape made from your name, with sections stacked like cut sheets.`,
		tenun: t`A living 3D cloth woven from your name, with bands of its pattern all the way down the page.`,
		sablon: t`A screen-printed poster: your photo in giant dots of two inks, your name as large as the page.`,
		taman: t`A painted garden surrounds your introduction, with arched frames for your work.`,
		semilir: t`A hand-painted landscape in an anime mood: big clouds and tall grass by day, fireflies by night.`,
		kilat: t`A dark action-anime opening: lightning over a rainy city, your name like a film title, works as comic panels.`,
		irama: t`A vinyl record frames your portrait and your projects form a numbered track list.`,
	})[theme];

/** Whom each theme suits (`01-desain.md` section 5). */
export const themeAudience = (theme: PortfolioTheme) =>
	({
		lugas: t`Suits every field.`,
		prima: t`For finance, consulting, state companies, managers and formal fresh graduates.`,
		kanvas: t`For designers, photographers, architects and content creators.`,
		mozaik: t`For creators, freelancers and students.`,
		paper: t`For designers, design engineers and thoughtful makers.`,
		brutal: t`For creatives, developers and makers with a bold point of view.`,
		sintaks: t`For developers, data people and IT.`,
		warta: t`For writers, PR, marketing and researchers.`,
		sisi: t`Suits every field, from developers to consultants.`,
		aurora: t`For product, tech, marketing and startup people.`,
		rancang: t`For engineers, architects, product and project managers.`,
		galeri: t`For photographers, designers, stylists and artists.`,
		balok: t`For developers, data people, product designers and game makers.`,
		kristal: t`For designers, brand and product people who want to be remembered.`,
		kontur: t`Suits every field, from finance and consulting to planning and research.`,
		tenun: t`For culture, craft, fashion and hospitality people, writers and photographers.`,
		sablon: t`For designers, illustrators, musicians, marketers and anyone who wants to stand out.`,
		taman: t`For illustrators, writers and floral designers.`,
		semilir: t`For illustrators, writers, teachers and anyone with a warm story.`,
		kilat: t`For animators, game makers, video editors and photographers.`,
		irama: t`For musicians, producers and visual creators.`,
	})[theme];

/** The intro effects' names and what they do (`01-desain.md` section 18). */
export const effectLabel = (effect: PortfolioHeroEffect) =>
	({
		none: t`No effect`,
		"fade-up": t`Gentle fade-in`,
		shimmer: t`Shimmer`,
		gradient: t`Living gradient`,
		typewriter: t`Typewriter`,
		scramble: t`Tech scramble`,
		"vector-hover": t`Vector outline`,
	})[effect];
