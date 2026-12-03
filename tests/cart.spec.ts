import { test, expect } from "../fixtures";

test.describe("Standard user", () => {
  test("Cart page has correct title", async ({ cartPage }) => {
    await expect(cartPage.titleText).toHaveText("Your Cart");
  });
});
