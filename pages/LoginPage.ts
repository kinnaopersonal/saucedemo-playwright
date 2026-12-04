import test, { Page, Locator } from "@playwright/test";

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByTestId("username");
    this.passwordInput = page.getByTestId("password");
    this.loginButton = page.getByTestId("login-button");
    this.errorMessage = page.getByTestId("error");
  }

  async goto() {
    await this.page.goto("/");
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.fillPasswordStep(password);
    await this.loginButton.click();
  }

  private async fillPasswordStep(password: string) {
    // evaluate(..) is used here to hide the password in the test report
    await test.step(
      "Fill password with ********",
      async () => {
        await this.passwordInput.evaluate(
          (el: HTMLInputElement, value: string) => {
            const setter = Object.getOwnPropertyDescriptor(
              HTMLInputElement.prototype,
              "value",
            )!.set!;
            setter.call(el, value);
            el.dispatchEvent(new Event("input", { bubbles: true }));
          },
          password,
        );
      },
      { box: true },
    );
  }
}
