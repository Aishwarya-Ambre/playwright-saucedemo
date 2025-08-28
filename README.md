# Playwright Saucedemo Project

This is a sample Playwright project demonstrating end-to-end testing for an e-commerce website using TypeScript and Page Object Model (POM).

## Project Structure

- Page Objects: `basePage.ts`, `loginPage.ts`, `cartPage.ts`, `checkoutPage.ts`, `inventoryPage.ts`  
- Tests: `auth.spec.ts`, `cart.spec.ts`, `checkout.spec.ts`, `search-sort.spec.ts`, `smoke.spec.ts`  
- Fixtures & Setup: `test-fixtures.ts`, `global.setup.ts`  
- Test Data: `test-data.json`, `money.ts`  
- Config: `playwright.config.ts`, `tsconfig.json`  
- Others: `package.json`, `package-lock.json`, `storageState.json`

---

## Prerequisites

- Node.js (v16+ recommended)
- npm
- Playwright

## Setup

1. Created a folder `playwright-saucedemo` and opened it in VS Code
2. Ran `npm install`
3. Installed Playwright: `npx playwright install`


## Problems I faced

* Error: Cannot find name 'process'
  Fixed by installing node types:

  ```
  npm install --save-dev @types/node
  ```

* Error: Cannot find module '@playwright/test'
  Fixed by re-installing the package

* Timeout errors when elements were slow to load

## Issues I faced while testing

1. Wrong locator: I wrote `login-btn` instead of `login_button`, got strict mode violation. Fixed the locator.
2. Typo in attribute: used `data-test='user_name'` instead of `user-name`. Playwright could not find the element.
3. Timeout errors: page was slow, so test failed. Fixed by adding `waitForSelector` before interacting.
4. Element detached: clicking Add to Cart sometimes gave element not attached error. Fixed by relocating element before clicking.
5. Wrong assertion: checked title as `Swag Lab`, actual was `Swag Labs`. Fixed expected title.
6. Case sensitivity: tried `standard user`, actual was `Standard User`. Fixed selector text.

## How to run tests

* Run all tests:

  ```
  npx playwright test
  ```
* Run in headed mode:

  ```
  npx playwright test --headed
  ```
* Open report:

  ```
  npx playwright show-report
  ```

## Future improvements

* Add more test cases like login, add to cart, checkout flow
* Use Page Object Model to keep code organized
* Add environment configuration for different browsers

---

