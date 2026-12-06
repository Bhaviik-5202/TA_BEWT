import { expect, test } from "@playwright/test";

test("fills the registration form to add a user", async ({ page }) => {
  await page.goto("/register");

  const uniqueUser = `student_${Date.now()}`;
  await page.getByLabel("UserName").fill(uniqueUser);
  await page.getByLabel("Password").fill("securePass123");
  await page.getByRole("button", { name: "Register User" }).click();

  const statusBanner = page.getByRole("status");
  await expect(statusBanner).toBeVisible();
  await expect(statusBanner).toContainText(`User "${uniqueUser}" registered successfully`);
});
