import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { pageFixture } from "../../hooks/pageFixture";
import { AddToCartPage } from "../../pages/AddToCartPage";

setDefaultTimeout(60 * 1000);

let addToCartPage: AddToCartPage;

Given('user navigates to the application', async function () {
  addToCartPage = new AddToCartPage(pageFixture.page);
  await addToCartPage.navigateToLogin(process.env.BASE_URL!);
});

When('User enter the Email as {string}', async function (username: string) {
  await addToCartPage.enterEmail(username);
});

When('User enter the password as {string}', async function (password: string) {
  await addToCartPage.enterPassword(password);
});

When('user clicks on login button', async function () {
  await addToCartPage.clickLoginButton();
  await pageFixture.page.waitForURL('**/');
});

When('user searches for {string}', async function (tire: string) {
  await addToCartPage.searchForTire(tire);
});

When('user clicks on search button', async function () {
  await addToCartPage.clickSearchButton();
});

When('user clicks on the first product from the search result', async function () {
  await addToCartPage.clickFirstProduct();
});

When('user clicks on add to cart button', async function () {
  await addToCartPage.clickAddToCartButton();
});

Then('user should see the product in the cart', async function () {
  await addToCartPage.verifyProductInCart();
});