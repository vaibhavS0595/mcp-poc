import { Page, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async verifyProductsVisible() {
    await expect(this.page.locator('.inventory_list')).toBeVisible();
  }

  async addBikeLightToCart() {
    const bikeLightAddBtn = this.page.locator('button[data-test="add-to-cart-sauce-labs-bike-light"]');
    await expect(bikeLightAddBtn).toBeVisible();
    await bikeLightAddBtn.click();
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }
}
