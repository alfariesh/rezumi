import { expect, test } from "../fixtures/test";

test("a dialog whose exit is slow still leaves the page usable", async ({ authPage: page }) => {
	await page.goto("/dashboard/documents");
	// A busy page stretches the 100ms exit past any fixed delay. An overlay that never finishes its exit stays on top,
	// invisible, and takes every click.
	await page.addStyleTag({
		content: `[data-slot^="modal-"][data-exiting="true"] { animation-duration: 1s !important; }`,
	});

	const dialog = page.getByRole("dialog", { name: "New document" });
	await page.getByRole("button", { name: "New", exact: true }).click();
	await expect(dialog).toBeVisible();
	await page.keyboard.press("Escape");

	await expect(page.locator('[data-slot="modal-backdrop"]')).toHaveCount(0);
	await page.getByRole("button", { name: "New", exact: true }).click();
	await expect(dialog).toBeVisible();
});
