import { Page, Locator } from "@playwright/test";

export class InventoryPage {
  readonly titleText: Locator;
  readonly shoppingCartLink: Locator;
  readonly shoppingCartBadge: Locator;
  private static readonly ADD_TO_CART_BUTTON_NAME = "Add to Cart";
  private static readonly REMOVE_FROM_CART_BUTTON_NAME = "Remove";

  constructor(private readonly page: Page) {
    this.titleText = page.getByTestId("title");
    this.shoppingCartLink = page.getByTestId("shopping-cart-link");
    this.shoppingCartBadge = page.getByTestId("shopping-cart-badge");
  }

  async addProductToCart(productName: string) {
    await this.addToCartButton(productName).click();
  }

  async removeProductFromCart(productName: string) {
    await this.removeFromCartButton(productName).click();
  }

  addToCartButton(productName: string): Locator {
    return this.inventoryItemBy(productName).getByRole("button", {
      name: InventoryPage.ADD_TO_CART_BUTTON_NAME,
    });
  }

  removeFromCartButton(productName: string): Locator {
    return this.inventoryItemBy(productName).getByRole("button", {
      name: InventoryPage.REMOVE_FROM_CART_BUTTON_NAME,
    });
  }

  private inventoryItemBy(productName: string): Locator {
    return this.page
      .getByTestId("inventory-item")
      .filter({ hasText: productName });
  }
}
