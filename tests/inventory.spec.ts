import { test, expect } from "../fixtures";
import { ERROR_USER } from "../data/users";
import { products, productCounts } from "../data/products";

test.describe("Standard user", () => {
  test("No cart badge when no products in the cart", async ({
    inventoryPage,
  }) => {
    await expect(inventoryPage.shoppingCartBadge).toBeHidden();
  });

  for (const productName of products) {
    test(`Adding ${productName} to the cart`, async ({ inventoryPage }) => {
      await inventoryPage.addProductToCart(productName);

      await expect(inventoryPage.addToCartButton(productName)).toBeHidden();
      await expect(
        inventoryPage.removeFromCartButton(productName),
      ).toBeVisible();
    });
  }

  for (const productName of products) {
    test(`Removing ${productName} from the cart`, async ({ inventoryPage }) => {
      await inventoryPage.addProductToCart(productName);
      await inventoryPage.removeProductFromCart(productName);

      await expect(inventoryPage.addToCartButton(productName)).toBeVisible();
      await expect(
        inventoryPage.removeFromCartButton(productName),
      ).toBeHidden();
    });
  }

  for (const count of productCounts) {
    test(`Adding ${count} product(s) to the cart`, async ({
      inventoryPage,
    }) => {
      for (let i = 0; i < count; i++) {
        await inventoryPage.addProductToCart(products[i]);
      }
      await expect(inventoryPage.shoppingCartBadge).toHaveText(
        count.toString(),
      );
    });
  }
});

test.describe("Username = error_user", () => {
  test.use({ username: ERROR_USER });

  // Test fails for error_user, should be fixed => After clicking Remove the button name should be changed to Add to cart and the cart badge counter should disappear
  test.fail(
    "User isn't able to remove an item by clicking Remove button",
    async ({ inventoryPage }) => {
      await inventoryPage.addProductToCart(products[0]);
      await inventoryPage.removeProductFromCart(products[0]);

      await expect(inventoryPage.addToCartButton(products[0])).toBeVisible(); // test fails here -> cannot find a button by text 'Add to Cart'
      await expect(
        inventoryPage.removeFromCartButton(products[0]),
      ).toBeHidden();
      await expect(inventoryPage.shoppingCartBadge).toBeHidden();
    },
  );
});
