import type { PortfolioSectionKey } from "@rezumi/schema/portfolio/sections";
import { Button, buttonVariants } from "@heroui/react";
import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { setSectionHidden } from "@rezumi/portfolio/editing";
import { isResumeReferenceId, PORTFOLIO_LIMITS } from "@rezumi/schema/portfolio/limits";
import { Icon } from "@rezumi/ui/components/icon";
import { CellSwitchRow } from "@rezumi/ui/components/switch";
import { generateId } from "@rezumi/utils/string";
import { ImageField } from "../images/image-field";
import { buttonKindLabel } from "./button-kinds";
import { usePortfolioSource } from "./context";
import { RichTextField, TextInput, UrlInput } from "./fields";
import { resumeSectionItems, setItemHidden } from "./sections";
import { SourceMissing } from "./source-missing";
import { editPortfolio, usePortfolioData, usePortfolioRecord } from "./store";
import { useConfirm } from "@/hooks/use-confirm";

const { text: max } = PORTFOLIO_LIMITS;

/** About me: a short rich text, started from the resume's summary. */
export function AboutForm() {
	const { about } = usePortfolioData();
	return (
		<RichTextField
			label={t`About me`}
			rewrite="about"
			value={about.content}
			maxLength={max.about}
			placeholder={t`Who you are, what you do best, and what you're looking for.`}
			onChange={(html) =>
				editPortfolio(
					(draft) => {
						draft.about.content = html;
					},
					{ key: "about" },
				)
			}
		/>
	);
}

/** One of the portfolio's own sections: a title, rich text and an optional link button. */
export function CustomSectionForm({ id }: { id: string }) {
	const { custom } = usePortfolioData();
	const confirm = useConfirm();
	const index = custom.findIndex((section) => section.id === id);
	const section = custom[index];
	if (!section) return null;
	const opensAddress = !section.button || section.button.kind === "link" || section.button.kind === "profile";

	const update = (change: (target: (typeof custom)[number]) => void, key?: string) =>
		editPortfolio(
			(draft) => {
				const target = draft.custom.find((entry) => entry.id === id);
				if (target) change(target);
			},
			key ? { key: `custom.${id}.${key}` } : undefined,
		);

	const remove = async () => {
		const confirmed = await confirm(t`Delete this section?`, {
			description: t`Its title and text are removed from the portfolio. You can undo this.`,
			confirmText: t`Delete section`,
		});
		if (!confirmed) return;
		editPortfolio(
			(draft) => {
				draft.custom = draft.custom.filter((entry) => entry.id !== id);
				const key: PortfolioSectionKey = `custom:${id}`;
				draft.sections.order = draft.sections.order.filter((entry) => entry !== key);
				setSectionHidden(draft, key, false);
				delete draft.sections.titles[key];
			},
			{ structural: true },
		);
	};

	return (
		<div className="grid gap-4">
			<TextInput
				label={t`Section title`}
				icon="text-t"
				value={section.title}
				maxLength={max.customTitle}
				placeholder={t`How I work`}
				onChange={(value) =>
					update((target) => {
						target.title = value;
					}, "title")
				}
			/>
			<RichTextField
				label={t`Text`}
				rewrite="customContent"
				value={section.content}
				maxLength={max.customContent}
				onChange={(html) =>
					update((target) => {
						target.content = html;
					}, "content")
				}
			/>
			<TextInput
				label={t`Button text (optional)`}
				icon="text-t"
				value={section.button?.label ?? ""}
				maxLength={max.buttonLabel}
				placeholder={t`See the case study`}
				onChange={(value) =>
					update((target) => {
						if (!value.trim() && !target.button?.url) delete target.button;
						// The assistant may have made it open Contact, WhatsApp…: new words don't change where it goes.
						else target.button = { kind: "link", ...target.button, label: value };
					}, "button.label")
				}
			/>
			<UrlInput
				label={t`Button link`}
				value={section.button?.url}
				placeholder={opensAddress ? undefined : buttonKindLabel(section.button?.kind ?? "link")}
				onChange={(url) =>
					update((target) => {
						if (!url && !target.button?.label?.trim()) delete target.button;
						else {
							target.button = { ...target.button, kind: "link" };
							if (url) target.button.url = url;
							else delete target.button.url;
						}
					}, "button.url")
				}
			/>
			{opensAddress && section.button?.label?.trim() && !section.button.url && (
				// The page shows a button only with somewhere to go, as for services and intro buttons.
				<p className="-mt-2 px-1 text-body-xs text-warning">
					<Trans>Not on the page: add the address the button opens.</Trans>
				</p>
			)}
			<ImageField
				label={t`Picture (optional)`}
				uploadKey={`custom.${id}.image`}
				value={section.image}
				altSuggestion={section.title.trim()}
				onChange={(image, typing) =>
					update(
						(target) => {
							if (image) target.image = image;
							else delete target.image;
						},
						typing ? "image.alt" : undefined,
					)
				}
			/>
			<Button variant="danger-soft" className="w-fit" onPress={() => void remove()}>
				<Icon name="trash" size={18} />
				<Trans>Delete section</Trans>
			</Button>
		</div>
	);
}

/** Adds one of the portfolio's own sections (up to ten), placed before Contact. */
export function addCustomSection(): string {
	const id = generateId();
	editPortfolio(
		(draft) => {
			draft.custom.push({ id, title: "", content: "", hidden: false });
		},
		{ structural: true },
	);
	return id;
}

/**
 * A section read from the source resume: every item with a switch to show it on the portfolio, without changing the
 * resume. Items hidden on the resume stay hidden. The resume itself is edited in its own editor.
 */
export function ResumeItemsForm({ sectionKey }: { sectionKey: PortfolioSectionKey }) {
	const data = usePortfolioData();
	const { sourceResume } = usePortfolioRecord();
	const source = usePortfolioSource();
	const fromProfile = source.from === "profile";
	const items = resumeSectionItems(source.data, sectionKey);
	const hidden = new Set(data.sections.hiddenItems[sectionKey] ?? []);

	if (!source.data) return <SourceMissing status={source.status} />;

	return (
		<div className="grid gap-3">
			{items.length === 0 ? (
				<p className="text-body-sm text-muted">
					{fromProfile ? (
						<Trans>Nothing here in your Profile yet, so the section doesn't show.</Trans>
					) : (
						<Trans>Nothing here on your resume yet, so the section doesn't show.</Trans>
					)}
				</p>
			) : (
				<ul className="grid gap-2">
					{items.map((item) => {
						// The portfolio refers to an item by its id; one it can't store (empty or too long) can't be hidden here.
						const hideable = isResumeReferenceId(item.id);
						return (
							<li key={item.id}>
								<CellSwitchRow
									isSelected={!item.hiddenOnResume && !hidden.has(item.id)}
									isDisabled={item.hiddenOnResume || !hideable}
									onChange={(shown) => editPortfolio((draft) => setItemHidden(draft, sectionKey, item.id, !shown))}
									label={item.hiddenOnResume ? t`${item.label} (hidden on your resume)` : item.label}
								/>
							</li>
						);
					})}
				</ul>
			)}
			{(sourceResume || fromProfile) && (
				<a
					href={sourceResume ? `/builder/${sourceResume.id}` : "/dashboard/profile/career"}
					target="_blank"
					rel="noopener"
					className={buttonVariants({ variant: "secondary", className: "w-fit" })}
				>
					<Icon name="arrow-square-out" size={18} />
					{sourceResume ? <Trans>Edit on resume</Trans> : <Trans>Edit in Profile</Trans>}
				</a>
			)}
		</div>
	);
}
