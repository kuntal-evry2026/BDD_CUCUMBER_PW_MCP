import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { pageFixture } from '../../hooks/pageFixture';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/cartpage';
import { Utility } from '../../helper/utility/generalUtilities';

setDefaultTimeout(60 * 1000);

let loginPage: LoginPage;
let productsPage: ProductsPage;
let cartPage: CartPage;
let utility: Utility;

Given('user navigates to the application', async function() {
  loginPage = new LoginPage(pageFixture.page);
  productsPage = new ProductsPage(pageFixture.page);
  cartPage = new CartPage(pageFixture.page);
  utility = new Utility(pageFixture.page);
  await utility.navigateTo('https://www.saucedemo.com/');
  await utility.assertVisibility(loginPage.usernameField);
});

When('User enter the username as {string}', async function(username: string) {
  await utility.fillInput(loginPage.usernameField, username);
});

When('User enter the password as {string}', async function(password: string) {
  await utility.fillInput(loginPage.passwordField, password);
});

When('user clicks on login button', async function() {
  await utility.clickElement(loginPage.loginButton);
  await utility.assertVisibility(productsPage.productsTitle);
  await utility.assertText(productsPage.productsTitle, 'Products');
});

When('user adds {string} to cart', async function(productName: string) {
  const addToCartBtn = productsPage.addToCartButtonByProductName(productName);
  await utility.clickElement(addToCartBtn);
});

Then('user should see the product in the cart', async function() {
  await utility.clickElement(cartPage.cartIcon);
  await utility.assertVisibility(cartPage.cartItems);
  const itemCount = await cartPage.cartItems.count();
  expect(itemCount).toBeGreaterThan(0);
});