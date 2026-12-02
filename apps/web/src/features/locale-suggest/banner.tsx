import type { Locale } from "@rezumi/utils/locale";
import { Button } from "@heroui/react";
import Cookies from "js-cookie";
import { useState } from "react";
import { useIsClient } from "usehooks-ts";
import { Icon } from "@rezumi/ui/components/icon";
import { defaultLocale, isIndexedLocale, isLocalizedPagePath, splitLocalePath } from "@rezumi/utils/locale";
import { suggestMessages } from "./messages";
import { changeLocale, getBrowserLocale } from "@/libs/locale";

const dismissedCookie = "locale-suggest";

/**
 * The language to offer on this page, if any: only on a plain marketing address (English), only to a visitor who hasn't
 * picked a language or closed the banner before, and only a language whose pages are complete (`indexedLocales`) and
 * that the browser prefers over English.
 */
export function getSuggestion(pathname: string, cookies: Record<string, string>, browser: Locale | null) {
	const { locale: pathLocale, path } = splitLocalePath(pathname);
	if (pathLocale || !isLocalizedPagePath(path)) return null;
	if (cookies.locale || cookies[dismissedCookie]) return null;
	if (!browser || browser === defaultLocale || !isIndexedLocale(browser)) return null;
	const messages = suggestMessages[browser];
	return messages ? { locale: browser, messages } : null;
}

/**
 * A small banner floating at the bottom of an English marketing page that offers the visitor's own language (plan K3):
 * nobody is moved automatically, and search engines always see the English page. It appears after the page has loaded,
 * over the content, so nothing shifts. "×" hides it for a year.
 */
export function LocaleSuggestBanner() {
	// Only in the browser, after the first render: the prerendered page and the hydrated one stay the same.
	const isClient = useIsClient();
	const [dismissed, setDismissed] = useState(false);

	const suggestion =
		isClient && !dismissed ? getSuggestion(window.location.pathname, Cookies.get(), getBrowserLocale()) : null;
	if (!suggestion) return null;
	const { locale, messages } = suggestion;

	const dismiss = () => {
		Cookies.set(dismissedCookie, "dismissed", { expires: 365, path: "/", sameSite: "lax" });
		setDismissed(true);
	};

	return (
		<aside
			lang={locale}
			aria-label={messages.label}
			className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-60 mx-auto flex w-fit max-w-2xl items-center gap-2 rounded-2xl border border-separator bg-overlay py-2 ps-4 pe-2 shadow-lg transition-[opacity,translate] duration-300 starting:translate-y-2 starting:opacity-0"
		>
			<Icon name="globe" className="shrink-0 text-muted" />
			<p className="min-w-0 flex-1 truncate text-sm">{messages.question}</p>
			<Button size="sm" onPress={() => changeLocale(locale)}>
				<span className="max-sm:hidden">{messages.action}</span>
				<span className="sm:hidden">{messages.actionShort}</span>
			</Button>
			<Button size="sm" variant="ghost" isIconOnly aria-label={messages.close} onPress={dismiss}>
				<Icon name="x" />
			</Button>
		</aside>
	);
}
