import { test, expect } from '@playwright/test';

test('Login, add item to cart, and verify cart on SauceDemo', async ({ page }) => {
  // Step 1: Navigate to the URL
  await page.goto('https://www.saucedemo.com/');

  // Step 2: Enter the user ID
  await page.fill('#user-name', 'standard_user');

  // Step 3: Enter the password
  await page.fill('#password', 'secret_sauce');

  // Step 4: Click the login button
  await page.click('#login-button');

  // Step 5: Verify login is successful (URL contains inventory.html)
  await expect(page).toHaveURL(/inventory\.html/);

  // Step 6: Verify the page title
  await expect(page).toHaveTitle('Swag Labs');

  // Step 7: Verify products are visible on the page after login
  const products = page.locator('.inventory_item');
  await expect(products.first()).toBeVisible();
  await expect(products).toHaveCount(6); // There are 6 products on the page

  // Step 8: Add 'Sauce Labs Bike Light' to cart
  const bikeLightAddBtn = page.locator('button[data-test="add-to-cart-sauce-labs-bike-light"]');
  await expect(bikeLightAddBtn).toBeVisible();
  await bikeLightAddBtn.click();

  // Step 9: Click on the cart icon and verify the item is added in the cart
  await page.click('.shopping_cart_link');
  const cartItem = page.locator('.cart_item:has-text("Sauce Labs Bike Light")');
  await expect(cartItem).toBeVisible();
});
