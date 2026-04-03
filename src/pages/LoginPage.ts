import { Locator, Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  get usernameField(): Locator {
    return this.page.locator('#user-name');
  }

  get passwordField(): Locator {
    return this.page.locator('#password');
  }

  get loginButton(): Locator {
    return this.page.locator('#login-button');
  }

  get errorMessage(): Locator {
    return this.page.locator('[data-test="error"]');
  }

  get productsTitle(): Locator {
    return this.page.locator('.title');
  }

  get inventoryContainer(): Locator {
    return this.page.locator('#inventory_container');
  }
}