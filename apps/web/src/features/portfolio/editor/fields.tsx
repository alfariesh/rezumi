import type { HeadingHint } from "./heading-hints";
import type { SlashItem } from "./rich-text-editor";
import type { PortfolioAiField } from "@rezumi/schema/portfolio/ai";
import type { IconName } from "@rezumi/ui/components/icon";
import type { ReactNode, Ref } from "react";
import { Button, FieldError, Input, Label, Skeleton, TextArea, TextField } from "@heroui/react";
import { t } from "@lingui/core/macro";
import { Suspense, useId, useState } from "react";
import { PORTFOLIO_LIMITS } from "@rezumi/schema/portfolio/limits";
import { isAllowedPortfolioUrl, PORTFOLIO_WEB_PROTOCOLS } from "@rezumi/schema/portfolio/links";
import { Icon } from "@rezumi/ui/components/icon";
import { IconButton } from "@rezumi/ui/components/icon-button";
import { cn } from "@rezumi/utils/style";
import { AiRewriteMenu } from "../ai/rewrite-menu";
import { useDraftText } from "../metrics/use-draft-text";
import { ChunkBoundary, retryableLazy } from "./chunk-boundary";
import { usePortfolioEditorStore } from "./store";
import { INPUT_WITH_ICON, WithInputIcon } from "@/components/input/input-icon";
import { LabelsAsPlaceholders, useFieldLabelClass } from "@/components/input/labels-as-placeholders";
import { CellSelectField } from "@/components/input/select-field";
import { SortableEdge, SortableHandle, SortableProvider, useSortableItem } from "@/components/input/sortable";
import { GroupSection, useInGroupPanel } from "@/features/resume/editor/chrome/group-nav";
import { PanelSection } from "@/features/resume/editor/chrome/panel-section";

const richTextEditor = retryableLazy(() => import("./rich-text-editor"));

/** Starts loading the rich text editor before a field needs it. */
export function preloadPortfolioRichTextEditor() {
	void import("./rich-text-editor");
}

type PanelGroupProps = {
	/** The group's anchor in a group panel (Design), which its chip jumps to. */
	id?: string;
	icon: IconName;
	title: ReactNode;
	children: ReactNode;
};

/**
 * One group of the editor's panel: an icon and title with its fields right under them on the panel, like the resume
 * editor's sections. Inside a group panel (Design) it is a section of the panel card instead.
 */
export function PanelGroup({ id, icon, title, children }: PanelGroupProps) {
	const inGroupPanel = useInGroupPanel();
	if (inGroupPanel && id)
		return (
			<GroupSection id={id} icon={icon} title={title}>
				{children}
			</GroupSection>
		);
	return (
		<PanelSection icon={icon} title={title} contentClassName="gap-4">
			{children}
		</PanelSection>
	);
}

type TextInputProps = {
	label: string;
	value: string;
	onChange: (value: string) => void;
	maxLength: number;
	placeholder?: string | undefined;
	/** Drawn at the start of a one-line field; text areas have none. */
	icon?: IconName | undefined;
	/** What's wrong with the value, shown under the field, which is marked invalid. */
	errorMessage?: string | undefined;
	multiline?: boolean;
	isDisabled?: boolean;
	type?: "text" | "email" | "tel";
	inputMode?: "text" | "numeric" | "tel";
	onBlur?: () => void;
	/** Offers AI rewriting for this field. */
	rewrite?: PortfolioAiField | undefined;
};

/** A labelled text field that saves as it's typed. `maxLength` matches the server's limit, so typing stops there. */
export function TextInput({
	label,
	value,
	onChange,
	maxLength,
	placeholder,
	icon,
	errorMessage,
	multiline = false,
	isDisabled = false,
	type = "text",
	inputMode,
	onBlur,
	rewrite,
}: TextInputProps) {
	const labelClass = useFieldLabelClass();
	// In a list's card the label is for screen readers only and the field names itself by placeholder.
	const shown = labelClass ? label : placeholder;
	return (
		<TextField
			fullWidth
			type={type}
			value={value}
			maxLength={maxLength}
			isDisabled={isDisabled}
			isInvalid={Boolean(errorMessage)}
			onChange={onChange}
			{...(onBlur ? { onBlur } : {})}
			className="gap-1.5"
		>
			{rewrite && !labelClass ? (
				<div className="flex items-center justify-between gap-2">
					<Label>{label}</Label>
					<AiRewriteMenu field={rewrite} value={value} onResult={onChange} />
				</div>
			) : (
				<Label className={labelClass}>{label}</Label>
			)}
			{/* Without a label line, AI rewriting sits in the field's top corner. */}
			<div className="relative">
				{multiline ? (
					<TextArea
						variant="secondary"
						className={cn(rewrite && labelClass && "pe-10")}
						{...(shown ? { placeholder: shown } : {})}
					/>
				) : (
					<WithInputIcon icon={icon}>
						<Input
							variant="secondary"
							className={cn(icon && INPUT_WITH_ICON, rewrite && labelClass && "pe-10")}
							{...(shown ? { placeholder: shown } : {})}
							{...(inputMode ? { inputMode } : {})}
						/>
					</WithInputIcon>
				)}
				{rewrite && labelClass && (
					<span className="absolute end-1 top-1">
						<AiRewriteMenu field={rewrite} value={value} onResult={onChange} />
					</span>
				)}
			</div>
			<FieldError>{errorMessage}</FieldError>
		</TextField>
	);
}

type UrlInputProps = {
	label: string;
	value: string | undefined;
	/** Called with a valid address, or undefined once the field is cleared. */
	onChange: (value: string | undefined) => void;
	/** Whether what's typed is an address that can be used (or nothing), for forms that wait for one. */
	onValidChange?: (valid: boolean) => void;
	/** Web pages only (no mailto:). */
	webOnly?: boolean;
	placeholder?: string | undefined;
	/** Drawn at the start of the field; a link icon by default. */
	icon?: IconName;
	/** Called when the field loses focus, once typing in it is over. */
	onBlur?: () => void;
};

/**
 * Adds https:// to an address typed without one ("linkedin.com/in/nadia"). A bare email address becomes a mailto:
 * link: with https:// in front it would read as a web address at the email's domain. Fields for web pages only refuse
 * it then, with their message.
 */
export function normalizePortfolioUrl(text: string): string {
	const trimmed = text.trim();
	if (!trimmed) return "";
	if (/^[a-z][\d+.a-z-]*:/i.test(trimmed)) return trimmed;
	if (/^[^\s/:@]+@[^\s/:@]+\.[^\s/:@]+$/.test(trimmed)) return `mailto:${trimmed}`;
	return `https://${trimmed}`;
}

/**
 * An address field: what's typed stays in the field, and only a full, allowed address (or nothing) reaches the data,
 * so a half-typed link never stops the portfolio from saving.
 */
export function UrlInput({
	label,
	value,
	onChange,
	onValidChange,
	webOnly = false,
	placeholder,
	icon = "link-simple-horizontal",
	onBlur,
}: UrlInputProps) {
	// Undo, redo or a reload put another address in the data: the field shows that one.
	const [text, setText] = useDraftText(value ?? "");
	const [touched, setTouched] = useState(false);
	const allowed = (url: string) => isAllowedPortfolioUrl(url, webOnly ? PORTFOLIO_WEB_PROTOCOLS : undefined);
	const normalized = normalizePortfolioUrl(text);
	const labelClass = useFieldLabelClass();
	const valid = normalized === "" || allowed(normalized);

	const change = (next: string) => {
		setText(next);
		const url = normalizePortfolioUrl(next);
		onValidChange?.(url === "" || allowed(url));
		if (url === "") onChange(undefined);
		else if (allowed(url)) onChange(url);
	};

	return (
		<TextField
			fullWidth
			type="url"
			value={text}
			maxLength={PORTFOLIO_LIMITS.text.url}
			isInvalid={touched && !valid}
			onChange={change}
			onBlur={() => {
				setTouched(true);
				onBlur?.();
			}}
			className="gap-1.5"
		>
			<Label className={labelClass}>{label}</Label>
			<WithInputIcon icon={icon}>
				<Input
					variant="secondary"
					dir="ltr"
					placeholder={labelClass ? label : (placeholder ?? "https://")}
					className={INPUT_WITH_ICON}
				/>
			</WithInputIcon>
			<FieldError>
				{webOnly
					? t`Enter a full web address, such as https://example.com.`
					: t`Enter a full address, such as https://example.com or mailto:you@example.com.`}
			</FieldError>
		</TextField>
	);
}

type RichTextFieldProps = {
	label: string;
	value: string;
	onChange: (html: string) => void;
	maxLength: number;
	placeholder?: string | undefined;
	/** Typing "/" opens these (blocks to add after this one). */
	slashItems?: readonly SlashItem[] | undefined;
	/** The label is for screen readers only (the block around it already says what it is). */
	hideLabel?: boolean;
	/** Offers AI rewriting for this field. */
	rewrite?: PortfolioAiField | undefined;
	/**
	 * `document`: unframed, as part of the page being written (Work); AI rewriting shows beside it while it's hovered
	 * or focused.
	 */
	appearance?: "field" | "document";
	/** Files pasted or dropped into the text; true when taken. */
	onFiles?: ((files: File[]) => boolean) | undefined;
	/** A lone web address pasted on an empty line; true when taken. */
	onUrl?: ((url: string) => boolean) | undefined;
	/** A question for the empty paragraph under a heading, by the heading's text. */
	headingHint?: HeadingHint | undefined;
};

/** A labelled rich text field. The editor loads on first use; it starts over when its text is changed from outside. */
export function RichTextField({
	label,
	value,
	onChange,
	maxLength,
	placeholder,
	slashItems,
	hideLabel = false,
	rewrite,
	appearance = "field",
	onFiles,
	onUrl,
	headingHint,
}: RichTextFieldProps) {
	const revision = usePortfolioEditorStore((state) => state.revision);
	const labelId = useId();
	// In a list's card the label is for screen readers only and the text names itself by placeholder.
	const compact = Boolean(useFieldLabelClass());
	// The editor keeps its own document, so text put in from outside has to start it over: Undo, Redo, a reload, an AI
	// rewrite. `own` is the text as this editor last wrote it; data swapped in (`revision`) restarts the editor only
	// when it holds other text here. A block added elsewhere, or AI changing another section, leaves the caret, the
	// focus and the editor's own undo steps where they are.
	const [own, setOwn] = useState(value);
	const [seenRevision, setSeenRevision] = useState(revision);
	const [restarts, setRestarts] = useState(0);
	if (seenRevision !== revision) {
		setSeenRevision(revision);
		if (value !== own) {
			setOwn(value);
			setRestarts((count) => count + 1);
		}
	}
	const write = (html: string) => {
		setOwn(html);
		onChange(html);
	};

	return (
		<div className={cn("grid gap-1.5", appearance === "document" && "group/text relative")}>
			<div
				className={cn(
					"flex items-center justify-between gap-2",
					appearance === "document" &&
						"absolute -end-14 top-0 z-10 opacity-0 transition-opacity duration-quick group-focus-within/text:opacity-100 group-hover/text:opacity-100 has-[[aria-expanded=true]]:opacity-100 pointer-coarse:opacity-100",
				)}
			>
				<span id={labelId} className={hideLabel || compact ? "sr-only" : "text-sm font-medium"}>
					{label}
				</span>
				{rewrite && (
					<span className="ms-auto">
						<AiRewriteMenu
							field={rewrite}
							value={value}
							onResult={(html) => {
								write(html);
								setRestarts((count) => count + 1);
							}}
						/>
					</span>
				)}
			</div>
			<ChunkBoundary>
				{(attempt) => {
					const LazyRichTextEditor = richTextEditor(attempt);
					return (
						<Suspense
							fallback={<Skeleton className={appearance === "document" ? "h-7 rounded-lg" : "h-44 rounded-2xl"} />}
						>
							<LazyRichTextEditor
								key={restarts}
								label={label}
								labelledBy={labelId}
								value={value}
								onChange={write}
								maxLength={maxLength}
								placeholder={compact ? label : placeholder}
								slashItems={slashItems}
								appearance={appearance}
								onFiles={onFiles}
								onUrl={onUrl}
								headingHint={headingHint}
							/>
						</Suspense>
					);
				}}
			</ChunkBoundary>
		</div>
	);
}

export type ChoiceOption<T extends string> = { id: T; label: string };

type ChoiceSelectProps<T extends string> = {
	label: string;
	value: T;
	options: readonly ChoiceOption<T>[];
	onChange: (value: T) => void;
	/** Something wrong with the choice, said under the cell (not a help text). */
	warning?: ReactNode;
};

/** A pick-one cell: its label at the start, the chosen option at the end. */
export function ChoiceSelect<T extends string>({ label, value, options, onChange, warning }: ChoiceSelectProps<T>) {
	return (
		<>
			<CellSelectField
				label={label}
				value={value}
				options={options.map((option) => ({ value: option.id, label: option.label }))}
				onChange={(next) => onChange(next as T)}
			/>
			{warning && <p className="px-1 text-body-xs text-warning">{warning}</p>}
		</>
	);
}

type SortableListProps = {
	/** The ids of the items in order, so a drop's target can be turned into a place in the list. */
	ids: readonly string[];
	/** Moves the item at `from` to `to`. */
	onMove: (from: number, to: number) => void;
	/** The list's last row: the ways to add an item (see {@link AddRowButton}), a note about its limit. */
	footer?: ReactNode;
	/** On the footer row, for `useRemovalFocus`'s fallback. */
	footerRef?: Ref<HTMLDivElement> | undefined;
	children: ReactNode;
};

/**
 * A list as one white card, like a resume section's entries: its items ({@link SortableCard}) split by hairlines, which
 * drag into a new order, and the footer as the last row. Fields in it take the light fill (`fields-on-surface`) and
 * name themselves by placeholder.
 */
export function SortableList({ ids, onMove, footer, footerRef, children }: SortableListProps) {
	return (
		<div className="divide-y divide-separator rounded-xl border border-separator bg-surface empty:hidden">
			<LabelsAsPlaceholders value>
				<SortableProvider
					onMove={(id, target) => {
						const from = ids.indexOf(id);
						if (from !== -1) onMove(from, target.index);
					}}
				>
					{children}
				</SortableProvider>
			</LabelsAsPlaceholders>
			{footer && (
				<div ref={footerRef} className="flex flex-wrap items-center gap-1 pe-1">
					{footer}
				</div>
			)}
		</div>
	);
}

type AddRowButtonProps = {
	onPress: () => void;
	isDisabled?: boolean;
	icon?: IconName;
	children: ReactNode;
};

/** A way to add an item, on a {@link SortableList}'s last row: flush with the item titles above it. */
export function AddRowButton({ onPress, isDisabled = false, icon = "plus", children }: AddRowButtonProps) {
	return (
		<Button
			variant="ghost"
			isDisabled={isDisabled}
			className="h-10 w-fit px-3 text-accent-soft-foreground"
			onPress={onPress}
		>
			<Icon name={icon} size={18} />
			{children}
		</Button>
	);
}

type SortableCardProps = {
	/** The item's id in its {@link SortableList}'s `ids`. */
	id: string;
	/** Names the list, so items only drop within their own. */
	list: string;
	index: number;
	/** The item's title on its row, and its name in the buttons' labels: "Reorder Branding". */
	name: string;
	/** Opens the item's fields when it first shows: a new, still empty item. */
	defaultOpen?: boolean;
	/** Drawn before the title, such as a picture's thumbnail. */
	leading?: ReactNode;
	onRemove: () => void;
	/** Marks the item for `useRemovalFocus`. */
	itemProps?: Record<string, string>;
	children: ReactNode;
};

/**
 * One item of a {@link SortableList}, like a resume entry: a title row that opens its fields, with Remove at its end.
 * The whole title row drags (not the open fields, so their text stays selectable); on hover the title slides over and
 * the grip fades in where it was, also the keyboard's way to reorder. Touch screens always show it.
 */
export function SortableCard({
	id,
	list,
	index,
	name,
	defaultOpen = false,
	leading,
	onRemove,
	itemProps,
	children,
}: SortableCardProps) {
	const sortable = useSortableItem({ id, list, index, label: name });
	const [open, setOpen] = useState(defaultOpen);
	return (
		<div
			{...itemProps}
			{...sortable.dropTargetProps}
			className={cn("group/item relative", sortable.isDragging && "opacity-50")}
		>
			<SortableEdge edge={sortable.edge} />
			<div {...sortable.dragProps} className="flex items-center gap-0.5 pe-1">
				<SortableHandle
					item={sortable}
					dragSource={false}
					label={t`Reorder ${name}`}
					iconSize={16}
					className="absolute inset-s-1 top-0 h-10 w-6 opacity-0 transition-opacity duration-quick group-hover/item:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
				/>
				<button
					type="button"
					aria-expanded={open}
					onClick={() => setOpen(!open)}
					className="flex min-w-0 flex-1 cursor-(--cursor-interactive) items-center gap-2 rounded-lg py-2.5 ps-3 pe-2 text-start text-sm font-semibold transition-[padding] duration-quick ease-out outline-none group-focus-within/item:ps-8 group-hover/item:ps-8 focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-inset motion-reduce:transition-none pointer-coarse:ps-8"
				>
					{leading}
					<span className="truncate">{name}</span>
				</button>
				<IconButton
					icon="trash"
					size="sm"
					label={t`Remove ${name}`}
					className="text-muted hover:bg-danger-soft hover:text-danger"
					onPress={onRemove}
				/>
			</div>
			{open && <div className="grid gap-2 px-3 pt-1 pb-3 fields-on-surface">{children}</div>}
		</div>
	);
}

/** Moves an item of a list to `to`, in place. */
export function moveItem<T>(items: T[], from: number, to: number): void {
	if (to < 0 || to >= items.length || from === to) return;
	const [item] = items.splice(from, 1);
	if (item !== undefined) items.splice(to, 0, item);
}
