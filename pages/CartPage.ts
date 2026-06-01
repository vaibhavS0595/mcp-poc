import { Page, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async verifyBikeLightInCart() {
    const cartItem = this.page.locator('.cart_item:has-text("Sauce Labs Bike Light")');
    await expect(cartItem).toBeVisible();
  }
}
