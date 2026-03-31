import { Page } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  async goto(url: string) {
    await this.page.goto(url, {
      timeout: 60000
    });
  }

  async waitForNavigation(url: string) {
    await this.page.waitForURL(url, { timeout: 60000 });
  }

  async fillField(selector: string, value: string) {
    const element = this.page.locator(selector);

    await element.waitFor({ state: 'visible', timeout: 60000 }); // ✅ FIX
    await element.fill(value);
  }

  async clickElement(selector: string) {
    const element = this.page.locator(selector);

    await element.waitFor({ state: 'visible', timeout: 60000 }); // ✅ FIX
    await element.click();
  }

  async waitForElement(selector: string) {
    await this.page.locator(selector).waitFor({
      state: 'visible',
      timeout: 60000
    });
  }

  protected getElement(selector: string) {
    return this.page.locator(selector);
  }
}