import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { pageFixture } from '../../hooks/pageFixture';
import { LogoutPage } from '../../pages/LogoutPage';
import { LoginPage } from '../../pages/LoginPage';
import { Utility } from '../../helper/utility/generalUtilities';

setDefaultTimeout(60 * 1000);

let logoutPage: LogoutPage;
let loginPage: LoginPage;
let utility: Utility;

Given('user is logged in to the application', async function() {
  loginPage = new LoginPage(pageFixture.page);
  logoutPage = new LogoutPage(pageFixture.page);
  utility = new Utility(pageFixture.page);
  
  console.log('📋 [Step: User is logged in] - Navigating to application');
  await utility.navigateTo('https://www.saucedemo.com/');
  
  console.log('📋 [Step: User is logged in] - Entering credentials');
  await utility.fillInput(loginPage.usernameField, 'standard_user');
  await utility.fillInput(loginPage.passwordField, 'secret_sauce');
  
  console.log('📋 [Step: User is logged in] - Clicking login button');
  await utility.clickElement(loginPage.loginButton);
  
  console.log('📋 [Step: User is logged in] - Verifying dashboard is visible');
  await utility.assertVisibility(logoutPage.menuButton);
  console.log('✅ [Step: User is logged in] - Login successful');
});

When('user clicks on logout button', async function() {
  console.log('🔄 [Step: Click logout] - Opening menu');
  await utility.clickElement(logoutPage.menuButton);
  
  console.log('🔄 [Step: Click logout] - Clicking logout option');
  await utility.clickElement(logoutPage.logoutButton);
  console.log('✅ [Step: Click logout] - Logout button clicked');
});

Then('user should be redirected to login page', async function() {
  console.log('🔍 [Step: Verify redirect] - Checking if login page is visible');
  await utility.assertVisibility(loginPage.loginButton);
  
  console.log('🔍 [Step: Verify redirect] - Verifying username field exists');
  await utility.assertVisibility(loginPage.usernameField);
  console.log('✅ [Step: Verify redirect] - Successfully redirected to login page');
});
