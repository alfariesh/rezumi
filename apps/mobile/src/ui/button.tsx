import type { IconName } from "./icon";
// Buttons: HeroUI's Button as shipped (primary for the one main action, secondary for the rest, ghost/outline for
// supporting actions, tertiary for quiet ones, danger-soft for destructive ones that are not the main action, danger
// for the confirmation). IconButton is the only addition: an icon-only control with a required label and a 44 pt
// target, like the web's IconButton.
import type { ButtonRootProps, LinkButtonProps } from "heroui-native";
import { Button as HeroButton, LinkButton as HeroLinkButton } from "heroui-native";
import { cx } from "./cx";
import { Icon } from "./icon";
import { size as sizes } from "./tokens";

export { CloseButton } from "heroui-native";

// HeroUI gives buttons a fixed height, which cuts a label that wraps or grows with the system text size.
const growing = { sm: "h-auto min-h-10 py-2", md: "h-auto min-h-12 py-2", lg: "h-auto min-h-14 py-2" } as const;

function ButtonRoot({ className, ...props }: ButtonRootProps) {
	return <HeroButton {...props} className={cx(!props.isIconOnly && growing[props.size ?? "md"], className)} />;
}

/** HeroUI's Button, as tall as its label needs. */
export const Button = Object.assign(ButtonRoot, { Label: HeroButton.Label, Background: HeroButton.Background });

/** HeroUI's LinkButton is as tall as its text; the slop brings the target to 44 pt. */
function LinkButtonRoot(props: LinkButtonProps) {
	return <HeroLinkButton hitSlop={12} {...props} />;
}
export const LinkButton = Object.assign(LinkButtonRoot, { Label: HeroLinkButton.Label });

export type IconButtonProps = {
	icon: IconName;
	onPress?: ButtonRootProps["onPress"];
	onLongPress?: ButtonRootProps["onLongPress"];
	variant?: ButtonRootProps["variant"];
	size?: ButtonRootProps["size"];
	isDisabled?: boolean | undefined;
	accessibilityHint?: string | undefined;
	className?: string | undefined;
	testID?: string | undefined;
	/** Read by screen readers; icon-only controls must say what they do. */
	label: string;
	/** The selected state of a toggle (draws the duotone glyph). */
	isSelected?: boolean | undefined;
};

export function IconButton({
	icon,
	label,
	isSelected,
	variant = "ghost",
	size = "md",
	isDisabled = false,
	className,
	...props
}: IconButtonProps) {
	const iconSize = size === "sm" ? sizes.icon.sm : sizes.icon.md;
	const tone =
		variant === "primary" || variant === "danger"
			? "accent-foreground"
			: variant === "danger-soft"
				? "danger"
				: "foreground";
	return (
		<Button
			{...props}
			variant={variant}
			size={size}
			isDisabled={isDisabled}
			isIconOnly
			accessibilityLabel={label}
			accessibilityState={isSelected === undefined ? undefined : { selected: isSelected }}
			hitSlop={size === "sm" ? 8 : 2}
			className={cx(className)}
		>
			<Icon name={icon} size={iconSize} variant={isSelected ? "duotone" : "stroke"} tone={tone} />
		</Button>
	);
}
