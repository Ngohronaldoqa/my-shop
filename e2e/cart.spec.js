const { test, expect } = require("@playwright/test");

test("a product goes into the cart", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByText("Cart: 1")).toBeVisible();
});
