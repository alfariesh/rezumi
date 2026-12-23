// A draft was saved somewhere else while this device had unsent edits: a required choice. Native back, a tap beside
// the sheet and a swipe cannot close it, so no unsaved draft is dropped by accident.
import type { ConflictChoice } from "./types";
import { useLingui } from "@lingui/react/macro";
import { useState } from "react";
import { View } from "react-native";
import { useLetterStore, useResumeStore } from "./runtime";
import { Alert, Button, ConfirmDialog, Sheet, Text, Typography } from "@/ui";

type DraftConflictSheetProps = {
	open: boolean;
	kind: "resume" | "letter";
	name: string;
	locked: boolean;
	onResolve: (choice: ConflictChoice) => Promise<void>;
};

type ChoiceProps = {
	label: string;
	description: string;
	primary?: boolean;
	isDisabled: boolean;
	onPress: () => void;
};

function Choice({ label, description, primary = false, isDisabled, onPress }: ChoiceProps) {
	return (
		<View className="gap-1.5">
			<Button
				variant={primary ? "primary" : "secondary"}
				isDisabled={isDisabled}
				accessibilityHint={description}
				onPress={onPress}
			>
				{label}
			</Button>
			<Text size="xs" tone="muted" className="text-center">
				{description}
			</Text>
		</View>
	);
}

export function DraftConflictSheet({ open, kind, name, locked, onResolve }: DraftConflictSheetProps) {
	const { t } = useLingui();
	const [confirm, setConfirm] = useState(false);
	const [busy, setBusy] = useState(false);
	const [failed, setFailed] = useState(false);

	const resolve = async (choice: ConflictChoice) => {
		setConfirm(false);
		setBusy(true);
		setFailed(false);
		try {
			await onResolve(choice);
		} catch {
			setFailed(true);
		} finally {
			setBusy(false);
		}
	};

	return (
		<>
			<Sheet
				isOpen={open}
				onOpenChange={() => undefined}
				canDismiss={false}
				title={kind === "resume" ? t`This resume changed elsewhere` : t`This letter changed elsewhere`}
				testID="draft-conflict"
			>
				<Typography type="body-sm" color="muted">
					{t`Changes to “${name}” were saved on another device. Your edits are still on this device. Choose which version to keep.`}
				</Typography>
				{locked ? (
					<Alert status="warning">
						<Alert.Indicator />
						<Alert.Content>
							<Alert.Description>
								{t`This document is locked. Unlock it before keeping your edits here, or keep both.`}
							</Alert.Description>
						</Alert.Content>
					</Alert>
				) : null}
				{failed ? (
					<Alert status="danger">
						<Alert.Indicator />
						<Alert.Content>
							<Alert.Description>
								{t`Couldn't save your changes. Your edits are still on this device. Try again.`}
							</Alert.Description>
						</Alert.Content>
					</Alert>
				) : null}
				<View className="gap-4 pt-1">
					<Choice
						primary
						label={t`Keep mine`}
						description={t`Save your version over theirs.`}
						isDisabled={locked || busy}
						onPress={() => void resolve("keep-mine")}
					/>
					<Choice
						label={t`Use theirs`}
						description={t`Discard your offline edits and load the saved version.`}
						isDisabled={busy}
						onPress={() => setConfirm(true)}
					/>
					<Choice
						label={t`Keep both`}
						description={t`Save yours as a new document and keep theirs here.`}
						isDisabled={busy}
						onPress={() => void resolve("keep-both")}
					/>
				</View>
			</Sheet>
			<ConfirmDialog
				isOpen={open && confirm}
				onOpenChange={setConfirm}
				title={t`Discard your offline edits?`}
				message={t`Your changes on this device will be replaced by the saved version.`}
				confirmLabel={t`Use theirs`}
				cancelLabel={t`Keep my changes`}
				onConfirm={() => void resolve("use-theirs")}
				destructive
			/>
		</>
	);
}

export function ResumeConflictSheet() {
	const draft = useResumeStore();
	return (
		<DraftConflictSheet
			open={!!draft.conflict}
			kind="resume"
			name={draft.document?.name ?? ""}
			locked={draft.locked}
			onResolve={draft.resolveConflict}
		/>
	);
}

export function LetterConflictSheet() {
	const draft = useLetterStore();
	return (
		<DraftConflictSheet
			open={!!draft.conflict}
			kind="letter"
			name={draft.document?.name ?? ""}
			locked={draft.locked}
			onResolve={draft.resolveConflict}
		/>
	);
}
