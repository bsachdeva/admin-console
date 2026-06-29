import { test, expect } from "@playwright/test";

test("open admin dashboard and view metrics", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { name: /Admin Dashboard/i })).toBeVisible();
  await expect(page.getByText(/Active Users/i)).toBeVisible();
});
