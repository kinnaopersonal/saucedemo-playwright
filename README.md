# SauceDemo Playwright Tests

![Playwright Tests](https://github.com/kinnaopersonal/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)

End-to-end tests for [saucedemo.com](https://www.saucedemo.com/), written with **Playwright** and **TypeScript**.
This is a learning project, built step by step to practice the Page Object pattern, data-driven tests, Playwright fixtures and handling of credentials in tests and CI.

## What is covered

- **Login**
  - successful login for all users who can log in (data-driven, including the slow `performance_glitch_user`);
  - failed login: locked out user, wrong password, non-existent user, empty username, empty password.
- **Protected pages**: opening `/inventory.html` and `/cart.html` without logging in redirects to the login page with an error.
- **Inventory**
  - adding and removing each of the six products (data-driven);
  - adding 1, 2 and all products at once, with the cart badge counter checked;
  - the state of the Add to cart / Remove buttons after each action.
- **Known issue**: `error_user` cannot remove an item from the cart. The test is marked with `test.fail()`, so it is reported as an expected failure. The expected behaviour is described in a comment above the test.

## Tech stack

- Playwright Test
- TypeScript
- dotenv for local configuration
- GitHub Actions for CI

## Project structure

```
data/        test data (users, products, login errors, protected pages)
helpers/     helper functions (login via cookie)
pages/       Page Objects (LoginPage, InventoryPage)
tests/       test specs
fixtures.ts  custom fixtures (inventoryPage, username option)
```

## Design notes

- Page Objects expose locators and actions; assertions live in the tests.
- Tests for inventory do not log in through the UI. The `inventoryPage` fixture sets the session cookie and opens the page directly. The UI login is covered separately in `login.spec.ts`. This shortcut works because SauceDemo keeps the session in a plain cookie; in a real project an API login or Playwright `storageState` would be used instead.
- The user for a group of tests is chosen with `test.use({ username: ... })`.
- Credentials are not stored in the code. The password is read from the `SAUCEDEMO_PASSWORD` environment variable: from a local `.env` file when running locally, and from a GitHub Actions secret on CI. The SauceDemo password is public (it is shown on the login page), so this is done to practise the approach used in real projects.

## How to run

1. Install dependencies and browsers:

   ```bash
   npm ci
   npx playwright install
   ```

2. Create a local config file from the example and fill in the password:

   ```bash
   cp .env.example .env
   ```

3. Run the tests:

   ```bash
   npx playwright test                      # all browsers
   npx playwright test --project=chromium   # Chromium only
   npx playwright show-report               # open the HTML report
   ```

### CI

Tests run on GitHub Actions for every push and pull request to `main`. The workflow needs a repository secret named `SAUCEDEMO_PASSWORD` (Settings → Secrets and variables → Actions).

## Planned

- Cart page tests
- Checkout flow
