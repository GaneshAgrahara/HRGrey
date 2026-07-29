import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';

test('GreyHR attendance flow', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.login();
  await expect(page).toHaveURL(/.+/);
  await expect(homePage.signOutButton).toBeVisible({ timeout: 30000 });
  await page.waitForTimeout(10);

  await homePage.clickSignOut();

 await page.waitForTimeout(12000); // Wait for 12 seconds before closing the browser
});
