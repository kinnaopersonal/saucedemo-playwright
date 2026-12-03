import { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly titleText: Locator;

  constructor(private readonly page: Page) {
    this.titleText = page.getByTestId("title");
  }
}
