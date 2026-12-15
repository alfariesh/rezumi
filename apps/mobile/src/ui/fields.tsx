// Form controls: HeroUI Native's fields as shipped. Compose a field from its parts (TextField with Label, Input,
// Description and FieldError); show an error after blur or submit, with the remedy. Fields sit flat (fill, no border,
// no shadow); on a white surface pass `variant="secondary"` so the field is filled with the page background.
import type { FieldErrorRootProps } from "heroui-native";
import type { ReactNode } from "react";
import { FieldError as HeroFieldError } from "heroui-native";
import { useCallback } from "react";
import { AccessibilityInfo } from "react-native";
import { textOf } from "./announce";

export {
	Checkbox,
	ControlField,
	Description,
	Input,
	InputGroup,
	InputOTP,
	Label,
	Radio,
	RadioGroup,
	SearchField,
	Select,
	Slider,
	Switch,
	TextArea,
	TextField,
} from "heroui-native";
export type { InputRef } from "heroui-native";

/** HeroUI's FieldError (there only while its field is invalid), said out loud when it appears or changes. */
export function FieldError(props: FieldErrorRootProps) {
	const text = textOf(props.children as ReactNode);
	const appear = useCallback(
		(node: unknown) => {
			if (node && text) AccessibilityInfo.announceForAccessibility(text);
		},
		[text],
	);
	return <HeroFieldError ref={appear} {...props} />;
}
