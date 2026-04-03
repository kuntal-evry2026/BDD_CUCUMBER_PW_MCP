import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { pageFixture } from '../../hooks/pageFixture';
import { LoginPage } from '../../pages/LoginPage';
import { Utility } from '../../helper/utility/generalUtilities';

setDefaultTimeout(60 * 1000);

let loginPage: LoginPage;
let utility: Utility;

Given('user is on the login page', async function() {
  loginPage = new LoginPage(pageFixture.page);
  utility = new Utility(pageFixture.page);
  await utility.navigateTo('https://www.saucedemo.com/');
  await utility.assertVisibility(loginPage.usernameField);
});

When('User enters username {string}', async function(username: string) {
  await utility.fillInput(loginPage.usernameField, username);
});

When('User enters password {string}', async function(password: string) {
  await utility.fillInput(loginPage.passwordField, password);
});

When('User clicks on login button', async function() {
  await utility.clickElement(loginPage.loginButton);
});

Then('User should be navigated to the dashboard', async function() {
  await utility.assertVisibility(loginPage.productsTitle);
  await utility.assertText(loginPage.productsTitle, 'Products');
});

Then('Login should fail', async function() {
  await utility.assertVisibility(loginPage.errorMessage);
});