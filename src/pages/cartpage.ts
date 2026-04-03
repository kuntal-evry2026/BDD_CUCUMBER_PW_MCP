import { Locator, Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  get cartIcon(): Locator {
    return this.page.locator('.shopping_cart_link');
  }

  get cartItems(): Locator {
    return this.page.locator('.cart_item');
  }

  get cartItemNames(): Locator {
    return this.page.locator('.inventory_item_name');
  }

  get checkoutButton(): Locator {
    return this.page.locator('#checkout');
  }

  get continueShoppingButton(): Locator {
    return this.page.locator('#continue-shopping');
  }

  get cartQuantity(): Locator {
    return this.page.locator('.cart_quantity');
  }

  get cartBadge(): Locator {
    return this.page.locator('.shopping_cart_badge');
  }
}