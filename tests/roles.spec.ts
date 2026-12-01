
import { test, expect } from "@playwright/test";

const env = (globalThis as typeof globalThis & {
  process?: { env?: Record<string, string | undefined> };
}).process?.env ?? {};

const users = [
  {
    username: "admin1",
    password: env.EVAL_ADMIN_PASSWORD!,
    role: "ADMIN",
    canManageUsers: true,
  },
  {
    username: "auditor1",
    password: env.EVAL_AUDITOR_PASSWORD!,
    role: "AUDITOR",
    canManageUsers: false,
  },
  {
    username: "technician1",
    password: env.EVAL_TECHNICIAN_PASSWORD!,
    role: "TECHNICIAN",
    canManageUsers: false,
  },
];

for (const user of users) {
  test(`${user.role} can log in and sees correct user management access`, async ({ page }) => {
    if (!user.password) {
      throw new Error(`Missing password for ${user.role}`);
    }

    await page.goto("/login");

    await page.getByPlaceholder("Enter username").fill(user.username);
    await page.getByPlaceholder("Enter password").fill(user.password);

    await page.getByRole("button", { name: "Sign In" }).click();

    await expect(page).toHaveURL(/\/$/);

    await expect(page.getByText(user.role)).toBeVisible();

    const userManagementButton = page.getByRole("button", {
      name: /user management/i,
    });

    if (user.canManageUsers) {
      await expect(userManagementButton).toBeVisible();
    } else {
      await expect(userManagementButton).toHaveCount(0);
    }
  });
}
