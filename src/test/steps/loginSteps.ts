import { Given, When, Then } from '@cucumber/cucumber';
import { pageFixture } from '../../hooks/pageFixture';
import { LoginPage } from '../../pages/LoginPage';

let loginPage: LoginPage;

Given('user is on the login page', async function () {
  loginPage = new LoginPage(pageFixture.page);
  await loginPage.navigateToLogin(process.env.BASE_URL);
});

Given('user able to click on login button', async function () {
  await loginPage.waitForLoginButton();
  await loginPage.clickLoginButton();
});

When('User enters username {string}', async function (username: string) {
  await loginPage.enterEmail(username);
});

When('User enters password {string}', async function (password: string) {
  await loginPage.enterPassword(password);
});

When('User clicks on login button', async function () {
  await loginPage.clickLoginButton();
});

Then('User should be navigated to the dashboard', async function () {
  await loginPage.verifyDashboardNavigation();
});

Then('Login should fail', async function () {
  await loginPage.verifyLoginFailure();
});