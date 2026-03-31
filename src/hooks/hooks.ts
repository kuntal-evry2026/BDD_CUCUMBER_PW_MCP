import { Before, After } from '@cucumber/cucumber';
import { Browser } from '@playwright/test';
import { pageFixture } from './pageFixture';
import { invokeBrowser } from '../helper/browser/browserManager';
import { getEnv } from '../helper/env/env';

getEnv();

let browser: Browser;

Before(async function () {
  browser = await invokeBrowser();
  const context = await browser.newContext();
  const page = await context.newPage();

  pageFixture.page = page;
});

After(async function ({ result, pickle }) {
  try {
    // ✅ FIXED condition
    if (result?.status === 'FAILED') {
      const img = await pageFixture.page.screenshot();
      await this.attach(img, 'image/png');
    }
  } catch (err) {
    console.log('Screenshot failed:', err);
  }

  // ✅ Safe close
  await pageFixture.page?.close();
  await browser?.close();
});