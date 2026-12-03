import { test as base } from "@playwright/test";
import { InventoryPage } from "./pages/InventoryPage";
import { CartPage } from "./pages/CartPage";
import { loginViaCookie } from "./helpers/auth";
import { STANDARD_USER } from "./data/users";

type Options = { username: string };
type Fixtures = { inventoryPage: InventoryPage; cartPage: CartPage };

export const test = base.extend<Fixtures & Options>({
  username: [STANDARD_USER, { option: true }],

  inventoryPage: async ({ page, context, username }, use) => {
    await loginViaCookie(context, username);
    await page.goto("/inventory.html");
    const invPage = new InventoryPage(page);

    await use(invPage);
  },
  cartPage: async ({ page, context, username }, use) => {
    await loginViaCookie(context, username);
    await page.goto("/cart.html");
    const cartPage = new CartPage(page);

    await use(cartPage);
  },
});

export { expect } from "@playwright/test";
