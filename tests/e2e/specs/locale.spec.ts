import { expect, test } from "../fixtures/test";

// Per-language addresses (multilingual SEO plan, 02-teknis §8). The German strings come from apps/web/locales/de-DE.po.

test("a language address serves that language and keeps internal links in it", async ({ page }) => {
	await page.goto("/de");
	await expect(page.locator("html")).toHaveAttribute("lang", "de-DE");
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/de$/);

	// Links to the other marketing pages stay under /de.
	const templateLinks = page.locator('a[href*="resume-templates"]');
	await expect(templateLinks.first()).toBeVisible();
	for (const href of await templateLinks.evaluateAll((links) => links.map((link) => link.getAttribute("href")))) {
		expect(href).toMatch(/^\/de\/resume-templates/);
	}

	// The old ?locale= address still works: it moves permanently to the language address.
	const legacy = await page.request.get("/resume-templates?locale=de-DE&ref=e2e", { maxRedirects: 0 });
	expect(legacy.status()).toBe(301);
	expect(legacy.headers().location).toBe("/de/resume-templates?ref=e2e");
});

test("the footer's language list moves to the chosen language's address", async ({ page }) => {
	await page.goto("/de");
	// A click before the app has started can be undone when it renders, closing the list again: wait for it, and open
	// the list until its links show.
	await expect
		.poll(async () => (await page.context().cookies()).find((cookie) => cookie.name === "locale")?.value)
		.toBe("de-DE");
	const indonesian = page.getByRole("contentinfo").getByRole("link", { name: "Bahasa Indonesia", exact: true });
	await expect(async () => {
		if (!(await indonesian.isVisible())) await page.getByText("Sprache: Deutsch", { exact: true }).click();
		await expect(indonesian).toBeVisible({ timeout: 1_000 });
	}).toPass();
	await indonesian.click();

	await expect(page).toHaveURL(/\/id$/);
	await expect(page.locator("html")).toHaveAttribute("lang", "id-ID");
});

test("signing up from a language address continues in that language", async ({ page, account }) => {
	await page.goto("/de");
	// The page remembers its language once it has started in the browser; sign-up then follows it.
	await expect
		.poll(async () => (await page.context().cookies()).find((cookie) => cookie.name === "locale")?.value)
		.toBe("de-DE");

	await page.goto(`/auth/register?callbackURL=${encodeURIComponent("/dashboard/documents")}`);
	await expect(page.locator("html")).toHaveAttribute("lang", "de-DE");
	await page.getByRole("textbox", { name: "Name", exact: true }).fill(account.name);
	await page.getByLabel("Benutzername").fill(account.username);
	await page.getByLabel("E-Mail-Adresse", { exact: true }).fill(account.email);
	await page.getByLabel("Passwort", { exact: true }).fill(account.password);
	await page.getByRole("button", { name: "Registrieren", exact: true }).click();
	await page.getByRole("link", { name: "Weiter", exact: true }).click();
	await page.waitForURL(/\/dashboard\/documents/);

	await expect(page.getByRole("heading", { name: "Unterlagen", level: 1 })).toBeVisible();
	await expect(page.locator("html")).toHaveAttribute("lang", "de-DE");
});

test.describe("language banner", () => {
	test.use({ locale: "id-ID" });

	test("offers the browser's language on an English page and stays closed after ×", async ({ page }) => {
		await page.goto("/");
		const banner = page.getByRole("complementary", { name: "Pilihan bahasa" });
		await expect(banner).toBeVisible();
		await expect(page.locator("html")).toHaveAttribute("lang", "en-US");

		await banner.getByRole("button", { name: "Tutup" }).click();
		await expect(banner).toBeHidden();
		await page.reload();
		await expect(page.locator("main").first()).toBeVisible();
		await expect(banner).toBeHidden();
	});

	test("switches to the offered language", async ({ page }) => {
		await page.goto("/");
		await page.getByRole("complementary", { name: "Pilihan bahasa" }).getByRole("button", { name: /Ganti/ }).click();
		await expect(page).toHaveURL(/\/id$/);
		await expect(page.locator("html")).toHaveAttribute("lang", "id-ID");
	});
});
