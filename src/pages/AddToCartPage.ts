import { Page, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';

export class AddToCartPage extends LoginPage {
  
  private searchBox = "input[placeholder*='Search']";
  private searchButton = '.input-search-icon';
  private productName = '.product-head-name';
  
  private addToCartButton = '.primary-btn.medium';
  private cartCounter = '.counter-number';
  private productItemName = '.product-item-name';

  private cartUrl = 'https://qa2-now.tirehubonline.com/checkout/cart/';

  constructor(page: Page) {
    super(page);
  }

  async searchForTire(tireType: string) {
    const search = this.getElement(this.searchBox);

    await search.waitFor({ state: 'visible', timeout: 60000 });
    await search.fill(tireType);
  }

  async clickSearchButton() {
    await this.clickElement(this.searchButton);

    await this.getElement(this.productName).first().waitFor({
      state: 'visible',
      timeout: 60000
    });
  }

  async clickFirstProduct() {
    await this.getElement(this.productName).first().click();
  }

  async clickAddToCartButton() {
    const addToCart = this.getElement(this.addToCartButton);

    await addToCart.waitFor({ state: 'visible', timeout: 60000 });
    await addToCart.click();

    // ✅ wait cart update
    await expect(this.getElement(this.cartCounter)).not.toHaveText('0', {
      timeout: 60000
    });

    await this.page.waitForTimeout(2000);
  }

  async verifyProductInCart() {
    // ✅ ensure item added
    await expect(this.getElement(this.cartCounter)).not.toHaveText('0', {
      timeout: 60000
    });

    // ✅ BEST FIX → direct navigation
    await this.page.goto(this.cartUrl);

    const product = this.getElement(this.productItemName).first();

    await product.waitFor({
      state: 'visible',
      timeout: 60000
    });

    await expect(product).toBeVisible();
  }
}