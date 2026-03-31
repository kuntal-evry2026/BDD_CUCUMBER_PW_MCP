import { chromium, firefox, webkit, Browser } from "@playwright/test";

export const invokeBrowser = async (): Promise<Browser> => {
  const browserType = (process.env.BROWSER || 'chrome').trim();

  switch (browserType) {
    case "chrome":
      return await chromium.launch({ headless: false });

    case "firefox":
      return await firefox.launch({ headless: false });

    case "webkit":
      return await webkit.launch({ headless: false });

    default:
      throw new Error("Invalid browser type");
  }
};