// "Works from your site": each work an import found, the new ones ticked. The account's room caps how many can be
// ticked; works the portfolio has are marked. Nothing is saved here.
import type { SiteWorks } from "./use-site-works";
import type { WorkDraft } from "@rezumi/schema/profile/website-import";
import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";
import { Image } from "expo-image";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { openPortfolioLink } from "@/features/portfolio/queries";
import { Button, Checkbox, ControlField, Icon, IconButton, Label, Text, cx } from "@/ui";

const cover = { width: 64, height: 48, borderRadius: 8 };

type SiteWorksReviewProps = { site: SiteWorks };

export function SiteWorksReview({ site }: SiteWorksReviewProps) {
	const { t } = useLingui();
	const { works, chosen, room, toggle } = site;
	const full = chosen.size >= room.room;
	const fresh = works.filter((work) => !room.imported.has(work.id)).length;
	return (
		<View className="gap-1 rounded-xl border border-border p-2" testID="site-works-review">
			<View className="min-h-11 flex-row items-center gap-3 px-2">
				<Icon name="squares-four" size={18} tone="muted" />
				<Text weight="semibold" className="flex-1" accessibilityRole="header">
					{t`Works from your site`}
				</Text>
				<Text size="xs" tone="muted" tabular>
					{t`${chosen.size} of ${works.length}`}
				</Text>
			</View>
			{works.map((work) => (
				<DraftRow
					key={work.id}
					work={work}
					included={chosen.has(work.id)}
					imported={room.imported.has(work.id)}
					blocked={!chosen.has(work.id) && full}
					onToggle={toggle}
				/>
			))}
			<View className="gap-1 px-2 pt-2 pb-1">
				{/* What fits, without naming plans or prices: the app sells nothing (plan decision K6). */}
				{fresh > room.room ? (
					<Text size="xs" tone="muted">
						{plural(room.room, {
							0: "Your portfolio has no room for more works.",
							one: "Your portfolio has room for # more work.",
							other: "Your portfolio has room for # more works.",
						})}
					</Text>
				) : null}
				<Text size="xs" tone="muted">
					{room.published
						? t`Works are added to your published portfolio and show on it right away.`
						: room.hasPortfolio
							? t`Works are added to your portfolio. It isn't published, so nobody sees them yet.`
							: t`Works go into a new portfolio that isn't published. You decide when to publish it.`}
				</Text>
				<Text size="xs" tone="muted">
					{t`Pictures are copied to your portfolio's storage and count toward its space.`}
				</Text>
			</View>
		</View>
	);
}

type DraftRowProps = {
	work: WorkDraft;
	included: boolean;
	imported: boolean;
	/** Can't be ticked: the portfolio's room is used. */
	blocked: boolean;
	onToggle: (id: string, selected: boolean) => void;
};

function DraftRow({ work, included, imported, blocked, onToggle }: DraftRowProps) {
	const { t } = useLingui();
	const [open, setOpen] = useState(false);
	const pictures = [work.cover, ...work.gallery].flatMap((picture) => (picture ? [picture] : []));
	const meta = [work.role, work.date]
		.map((part) => part.trim())
		.filter(Boolean)
		.join(" · ");
	return (
		<View>
			<View className="flex-row items-start">
				<ControlField
					isSelected={included}
					isDisabled={imported || blocked}
					onSelectedChange={(selected) => onToggle(work.id, selected)}
					className="min-h-11 min-w-0 flex-1 items-start px-2 py-1.5"
					testID={`site-work-${work.id}`}
				>
					<ControlField.Indicator className="mt-0.5">
						<Checkbox />
					</ControlField.Indicator>
					<View className={cx("min-w-0 flex-1 flex-row gap-3", !included && "opacity-60")}>
						{work.cover ? (
							// The site's own picture; it's copied only when the work is saved.
							<Image source={work.cover.url} style={cover} contentFit="cover" accessible={false} />
						) : (
							<View className="h-12 w-16 items-center justify-center rounded-lg bg-default">
								<Icon name="image" tone="muted" />
							</View>
						)}
						<View className="min-w-0 flex-1">
							<Label>{work.title}</Label>
							{meta ? (
								<Text size="xs" tone="muted" numberOfLines={1}>
									{meta}
								</Text>
							) : null}
							<Text size="xs" tone="muted">
								{imported
									? t`Already in your portfolio`
									: plural(pictures.length, { 0: "No pictures", one: "# picture", other: "# pictures" })}
							</Text>
						</View>
					</View>
				</ControlField>
				<IconButton
					icon={open ? "caret-down" : "caret-right"}
					label={open ? t`Hide details of ${work.title}` : t`Show details of ${work.title}`}
					onPress={() => setOpen((value) => !value)}
				/>
			</View>
			{open ? (
				<View className="gap-2 ps-11 pe-2 pb-2">
					{work.summary ? <Text size="sm">{work.summary}</Text> : null}
					{work.tags.length > 0 ? (
						<Text size="xs" tone="muted">
							{work.tags.join(" · ")}
						</Text>
					) : null}
					{pictures.length > 0 ? (
						<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2">
							{pictures.map((picture) => (
								<Image
									key={picture.url}
									source={picture.url}
									style={cover}
									contentFit="cover"
									accessible={Boolean(picture.alt)}
									accessibilityLabel={picture.alt}
								/>
							))}
						</ScrollView>
					) : null}
					<Button
						size="sm"
						variant="ghost"
						className="self-start"
						accessibilityRole="link"
						onPress={() => void openPortfolioLink(work.sourceUrl)}
					>
						<Icon name="arrow-square-out" size={14} tone="muted" />
						<Button.Label numberOfLines={1}>{work.sourceUrl.replace(/^https?:\/\//, "")}</Button.Label>
					</Button>
				</View>
			) : null}
		</View>
	);
}
