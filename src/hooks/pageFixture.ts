import { Page } from '@playwright/test';

class PageFixture {
  private _page!: Page;

  set page(page: Page) {
    this._page = page;
  }

  get page(): Page {
    if (!this._page) {
      throw new Error('Page is not initialized. Did you forget to run Before hook?');
    }
    return this._page;
  }
}

export const pageFixture = new PageFixture();