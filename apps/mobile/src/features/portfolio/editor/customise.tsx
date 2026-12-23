// The design choices every theme takes: background tint, corners, scroll movement and the page's menu. A choice left to
// the theme is stored as no value at all, so a later change of theme brings that theme's own look along.
import type { DesignProps } from "./design";
import type { PortfolioMenu, PortfolioNavigation, PortfolioTone } from "@rezumi/schema/portfolio/themes";
import { useLingui } from "@lingui/react/macro";
import {
	defaultPortfolioMenu,
	PORTFOLIO_MENUS,
	PORTFOLIO_NAVIGATIONS,
	PORTFOLIO_RADIUS,
	PORTFOLIO_THEME_INFO,
	PORTFOLIO_TONES,
	themeRadius,
} from "@rezumi/schema/portfolio/themes";
import { Group, Toggle } from "./fields";
import { useEdit } from "./store";
import { Button, ListRow, ListSection, Text, ValueSlider } from "@/ui";

const THEME_CHOICE = "theme";
type ThemeChoice = typeof THEME_CHOICE;

type ChoicesProps<T extends string> = {
	title?: string;
	value: T;
	options: readonly { value: T; label: string }[];
	onChange: (value: T) => void;
	testID: string;
};

/** A short list of options with a check on the current one. */
export function Choices<T extends string>({ title, value, options, onChange, testID }: ChoicesProps<T>) {
	return (
		<ListSection title={title}>
			{options.map((option) => (
				<ListRow
					key={option.value}
					title={option.label}
					chevron={false}
					isSelected={option.value === value}
					testID={`${testID}-${option.value}`}
					onPress={() => onChange(option.value)}
				/>
			))}
		</ListSection>
	);
}

export function Tint({ data }: DesignProps) {
	const { t } = useLingui();
	const edit = useEdit();
	const labels = {
		neutral: t`Pure gray`,
		warm: t`Warm`,
		cool: t`Cool`,
		accent: t`Tinted with my color`,
	} satisfies Record<PortfolioTone, string>;
	return (
		<Group title={t`Background tint`}>
			<Choices<PortfolioTone | ThemeChoice>
				testID="portfolio-tone"
				value={data.design.tone ?? THEME_CHOICE}
				options={[
					{ value: THEME_CHOICE, label: t`Theme's own` },
					...PORTFOLIO_TONES.map((tone) => ({ value: tone, label: labels[tone] })),
				]}
				onChange={(tone) =>
					edit((draft) => {
						if (tone === THEME_CHOICE) delete draft.design.tone;
						else draft.design.tone = tone;
					})
				}
			/>
		</Group>
	);
}

export function Shape({ data }: DesignProps) {
	const { t } = useLingui();
	const edit = useEdit();
	const chosen = themeRadius(data.design.radius);
	const own = PORTFOLIO_THEME_INFO[data.theme].radius;
	return (
		<Group title={t`Shape`}>
			<ValueSlider
				label={t`Corner roundness`}
				// Until a radius is chosen the theme decides, so the thumb rests on the theme's corners.
				valueLabel={(radius) => (chosen === null && radius === own ? t`Theme's own` : t`${radius} px`)}
				value={chosen ?? own}
				minValue={PORTFOLIO_RADIUS.min}
				maxValue={PORTFOLIO_RADIUS.max}
				step={PORTFOLIO_RADIUS.step}
				onCommit={(radius) =>
					edit((draft) => {
						draft.design.radius = radius;
					})
				}
			/>
			{chosen === null ? null : (
				<Button
					size="sm"
					variant="secondary"
					className="self-start"
					testID="portfolio-radius-reset"
					onPress={() =>
						edit((draft) => {
							delete draft.design.radius;
						})
					}
				>{t`Use the theme's corners`}</Button>
			)}
			<Toggle
				label={t`Sections appear as you scroll`}
				value={data.design.motion === "reveal"}
				onChange={(on) =>
					edit((draft) => {
						if (on) draft.design.motion = "reveal";
						else delete draft.design.motion;
					})
				}
			/>
		</Group>
	);
}

/** The header's design, and how its menu opens on a phone (the dock has no menu: its links are always there). */
export function Navigation({ data }: DesignProps) {
	const { t } = useLingui();
	const edit = useEdit();
	const navigations = {
		bar: t`Sticky bar`,
		floating: t`Floating`,
		dock: t`Bottom dock`,
	} satisfies Record<PortfolioNavigation, string>;
	const menus = {
		dropdown: t`Dropdown`,
		drawer: t`Side drawer`,
		sheet: t`Bottom sheet`,
	} satisfies Record<PortfolioMenu, string>;
	return (
		<Group title={t`Navigation`}>
			<Choices<PortfolioNavigation | ThemeChoice>
				title={t`Menu design`}
				testID="portfolio-navigation"
				value={data.design.navigation ?? THEME_CHOICE}
				options={[
					{ value: THEME_CHOICE, label: t`Theme's own` },
					...PORTFOLIO_NAVIGATIONS.map((navigation) => ({ value: navigation, label: navigations[navigation] })),
				]}
				onChange={(navigation) =>
					edit((draft) => {
						if (navigation === THEME_CHOICE) delete draft.design.navigation;
						else draft.design.navigation = navigation;
					})
				}
			/>
			{data.design.navigation === "dock" ? (
				<Text
					size="sm"
					tone="muted"
				>{t`The dock keeps every link on screen, on phones too, so there is no menu to open.`}</Text>
			) : (
				<Choices<PortfolioMenu>
					title={t`Menu on phones`}
					testID="portfolio-menu"
					value={data.design.menu ?? defaultPortfolioMenu}
					options={PORTFOLIO_MENUS.map((menu) => ({ value: menu, label: menus[menu] }))}
					onChange={(menu) =>
						edit((draft) => {
							if (menu === defaultPortfolioMenu) delete draft.design.menu;
							else draft.design.menu = menu;
						})
					}
				/>
			)}
		</Group>
	);
}
