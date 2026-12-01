
import { test, expect } from "@playwright/test";

declare const process: {
  env: Record<string, string | undefined>;
};

test("admin can log in successfully", async ({ page }) => {
  const username = process.env.EVAL_ADMIN_USERNAME || "admin1";
  const password = process.env.EVAL_ADMIN_PASSWORD;

  if (!password) {
    throw new Error(
      "Set EVAL_ADMIN_PASSWORD before running this test."
    );
  }

  await page.goto("/login");

  await page.getByPlaceholder("Enter username").fill(username);
  await page.getByPlaceholder("Enter password").fill(password);

  await page.getByRole("button", { name: "Sign In" }).click();

  await expect(page).toHaveURL(/\/$/);

  await expect(
    page.getByText(username)
  ).toBeVisible();
});
