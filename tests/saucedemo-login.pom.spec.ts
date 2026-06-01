import { test } from '@playwright/test';
import * as dotenv from 'dotenv';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

dotenv.config();

const userId = Buffer.from(process.env.USERID || '', 'base64').toString('utf-8');
const password = Buffer.from(process.env.PASSWORD || '', 'base64').toString('utf-8');

test('SauceDemo POM: login, verify, add to cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  // 1. Navigate to the site
  await loginPage.goto();

  // 2-4. Login
  await loginPage.login(userId, password);

  // 5. Verify login is successful
  await loginPage.verifyLoginSuccess();

  // 6. Verify the page title
  await loginPage.verifyTitle();

  // 7. Verify the products are visible
  await inventoryPage.verifyProductsVisible();

  // 8. Add Sauce Labs Bike Light to cart
  await inventoryPage.addBikeLightToCart();

  // 9. Click on the cart icon and verify the item is added
  await inventoryPage.goToCart();
	await cartPage.verifyBikeLightInCart();
});
