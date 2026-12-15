// Development builds only (Welcome shows the Server row under `__DEV__`): points sign-in at another Rezumi server. The
// app checks the address answers as a Rezumi server that allows app sign-in before it continues.
import { useLingui } from "@lingui/react/macro";
import { Redirect, useRouter } from "expo-router";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { serverErrorMessage } from "@/auth/messages";
import { discover, isAllowedServer, ServerError, toOrigin } from "@/auth/oauth";
import { setSignInServer, useSession } from "@/auth/session";
import { AuthFrame } from "@/features/auth/frame";
import { routes } from "@/routes";
import { Button, Description, FieldError, Input, Label, TextField } from "@/ui";

/** The host of an origin, as people type it: `https://rezumi.app` → `rezumi.app`. */
const hostOf = (origin: string) => origin.replace(/^https?:\/\//, "");

type Check =
	| { state: "idle" }
	| { state: "checking"; origin: string }
	| { state: "ok"; origin: string }
	| { state: "error"; message: string };

const checkDelay = 600;

export default function CustomServer() {
	if (!__DEV__) return <Redirect href={routes.signIn()} />;
	return <ServerPicker />;
}

function ServerPicker() {
	const router = useRouter();
	const { t, i18n } = useLingui();
	const { server } = useSession();
	const [address, setAddress] = useState(server.startsWith("http:") ? server : hostOf(server));
	const [check, setCheck] = useState<Check>({ state: "idle" });
	const latest = useRef(0);

	const run = async (input: string) => {
		const id = ++latest.current;
		const origin = toOrigin(input);
		if (!origin) return setCheck({ state: "error", message: t`Enter an address like resume.example.org.` });
		// https only; development builds may also use http on this machine (isAllowedServer).
		if (!isAllowedServer(origin))
			return setCheck({ state: "error", message: t`This server uses http. The app needs https.` });

		setCheck({ state: "checking", origin });
		try {
			await discover(origin);
			if (id === latest.current) setCheck({ state: "ok", origin });
		} catch (error) {
			if (id !== latest.current) return;
			const reason = error instanceof ServerError ? error : new ServerError("unreachable");
			setCheck({ state: "error", message: serverErrorMessage(i18n, reason) });
		}
	};

	const edit = (value: string) => {
		latest.current++;
		setAddress(value);
		setCheck({ state: "idle" });
	};

	// Check once typing pauses.
	const runLater = useEffectEvent(() => void run(address));
	useEffect(() => {
		if (!address.trim()) return;
		const timer = setTimeout(runLater, checkDelay);
		return () => clearTimeout(timer);
	}, [address]);

	const leave = () => router.replace(routes.signIn());

	return (
		<AuthFrame
			title={t`Another server`}
			description={t`Enter the address you open Rezumi at in a browser. The app checks it's a Rezumi server that allows app sign-in before you continue.`}
			testID="server-picker"
		>
			<TextField isInvalid={check.state === "error"}>
				<Label>{t`Server address`}</Label>
				<Input
					value={address}
					onChangeText={edit}
					accessibilityLabel={t`Server address`}
					placeholder="resume.example.org"
					keyboardType="url"
					textContentType="URL"
					autoCapitalize="none"
					autoCorrect={false}
					autoFocus
					returnKeyType="go"
					onSubmitEditing={() => void run(address)}
				/>
				{check.state === "checking" ? <Description>{t`Checking ${hostOf(check.origin)}…`}</Description> : null}
				<FieldError>{check.state === "error" ? check.message : ""}</FieldError>
			</TextField>
			{check.state === "error" ? (
				<Button size="lg" variant="secondary" onPress={() => void run(address)}>
					{t`Try again`}
				</Button>
			) : (
				<Button
					size="lg"
					isDisabled={check.state !== "ok"}
					onPress={() => check.state === "ok" && void setSignInServer(check.origin).then(leave, leave)}
				>
					{t`Continue`}
				</Button>
			)}
		</AuthFrame>
	);
}
