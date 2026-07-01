import { expect, test } from "@playwright/test";

test("home displays products", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Summit Supply" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Tente ultralight 1 place/ }).first(),
  ).toBeVisible();
});

test("navigates to a product page", async ({ page }) => {
  await page.goto("/");
  await page.locator('a[href="/products/tente-ultralight-1-place"]').first().click();

  await expect(
    page.getByRole("heading", { name: "Tente ultralight 1 place" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/products\/tente-ultralight-1-place/);
});

test("switches language with the locale cookie", async ({ page, context }) => {
  await context.addCookies([
    {
      name: "NEXT_LOCALE",
      value: "fr",
      url: "http://127.0.0.1:3000",
    },
  ]);
  await page.goto("/");
  await page.getByRole("button", { name: "EN", exact: true }).click();

  await expect(page.getByRole("link", { name: "Shop" })).toBeVisible();
  const cookies = await context.cookies();
  expect(cookies.find((cookie) => cookie.name === "NEXT_LOCALE")?.value).toBe(
    "en",
  );
});
