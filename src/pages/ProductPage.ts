import { Locator, Page } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  get cartBadge(): Locator {
    return this.page.locator('.shopping_cart_badge');
  }

  get cartIcon(): Locator {
    return this.page.locator('.shopping_cart_link');
  }

  get inventoryItems(): Locator {
    return this.page.locator('.inventory_item');
  }

  get productTitles(): Locator {
    return this.page.locator('.inventory_item_name');
  }

  get addToCartButtons(): Locator {
    return this.page.locator('button.btn_inventory');
  }

  get productsTitle(): Locator {
    return this.page.locator('.title');
  }

  get filterDropdown(): Locator {
    return this.page.locator('.product_sort_container');
  }

  get firstProduct(): Locator {
    return this.page.locator('.inventory_item_name').first();
  }

  get productDetailsAddToCart(): Locator {
    return this.page.locator('button.btn_primary.btn_inventory');
  }

  get backToProductsButton(): Locator {
    return this.page.locator('#back-to-products');
  }

  addToCartButtonByProductName(productName: string): Locator {
    const productId = productName.toLowerCase().replace(/\s+/g, '-');
    return this.page.locator(`button[id="add-to-cart-${productId}"]`);
  }

  productItemByName(productName: string): Locator {
    return this.page.locator(`.inventory_item:has-text("${productName}")`);
  }
}