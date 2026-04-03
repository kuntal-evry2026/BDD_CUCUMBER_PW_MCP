import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import * as dotenv from 'dotenv';

dotenv.config();

const testDir = defineBddConfig({
  features: 'src/test/features/*.feature',
  steps: 'src/test/steps/*.ts',
});

export default defineConfig({
  testDir,
  reporter: [['html', { open: 'never', outputFolder: 'reports' }]],
  fullyParallel: true,
  workers: undefined,
  timeout: 60 * 1000,

  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    launchOptions: {
      args: ['--disable-web-security']
    }
  },

  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 720 }
      },
      grepInvert: /@mobile-only/,
    },
    {
      name: 'Mobile Chrome',
      use: { 
        ...devices['iPhone 14'],
      },
      grepInvert: /@web-only/,
    },
  ],
});