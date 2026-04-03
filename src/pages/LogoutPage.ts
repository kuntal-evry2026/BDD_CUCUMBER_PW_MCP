import { Locator, Page } from '@playwright/test';

export class LogoutPage {
  constructor(private page: Page) {}

  get menuButton(): Locator {
    return this.page.locator('#react-burger-menu-btn');
  }

  get logoutButton(): Locator {
    return this.page.locator('#logout_sidebar_link');
  }

  get menuContainer(): Locator {
    return this.page.locator('.bm-menu');
  }
}
