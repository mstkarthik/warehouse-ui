
import { test, expect } from "@playwright/test";

test("login page displays the expected elements", async ({ page }) => {
  await page.goto("/login");

  await expect(
    page.getByRole("heading", { name: "Warehouse Management" })
  ).toBeVisible();

  await expect(
    page.getByPlaceholder("Enter username")
  ).toBeVisible();

  await expect(
    page.getByPlaceholder("Enter password")
  ).toBeVisible();

  await expect(
    page.getByRole("button", { name: "Sign In" })
  ).toBeVisible();
});
