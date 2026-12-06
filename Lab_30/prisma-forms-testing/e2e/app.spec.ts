import { expect, test } from "@playwright/test";

test.describe("Basic Next.js E2E Navigation", () => {
  test("navigates across Home, Register, Add Task, Change Password, and Edit Task", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Lab 30/i })
    ).toBeVisible();

    await page.getByRole("link", { name: /Register User/i }).first().click();
    await expect(page).toHaveURL(/\/register/);
    await expect(page.getByRole("heading", { name: "Register User" })).toBeVisible();

    await page.getByRole("link", { name: /Add Task/i }).first().click();
    await expect(page).toHaveURL(/\/tasks\/add/);
    await expect(page.getByRole("heading", { name: "Add Task" })).toBeVisible();

    await page.getByRole("link", { name: /Change Password/i }).first().click();
    await expect(page).toHaveURL(/\/change-password/);
    await expect(page.getByRole("heading", { name: "Change Password" })).toBeVisible();

    await page.getByRole("link", { name: /Edit Task/i }).first().click();
    await expect(page).toHaveURL(/\/tasks\/edit/);
    await expect(page.getByRole("heading", { name: "Edit Task" })).toBeVisible();
  });
});
