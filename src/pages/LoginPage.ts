import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private emailField = '#email';
  private passwordField = '#pass';
  private loginButton = '#send2';
  private errorMessage = '.message-error.error.message';

  // ✅ better than URL
  private dashboardElement = 'input[placeholder*="Search"]';

  constructor(page: Page) {
    super(page);
  }

  async navigateToLogin(baseUrl: string) {
    await this.goto(baseUrl);

    // ✅ ensure login page loaded
    await this.waitForElement(this.emailField);
  }

  async enterEmail(email: string) {
    await this.fillField(this.emailField, email);
  }

  async enterPassword(password: string) {
    await this.fillField(this.passwordField, password);
  }

  async clickLoginButton() {
    await this.clickElement(this.loginButton);
  }

  async verifyDashboardNavigation() {
    // ✅ DO NOT wait exact URL
    await this.waitForElement(this.dashboardElement);
  }

  async verifyLoginFailure() {
    await expect(this.getElement(this.errorMessage)).toBeVisible({
      timeout: 10000
    });
  }

  async login(email: string, password: string) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }
}