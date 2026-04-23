// @ts-check
import { test, expect } from '@playwright/test';

test('Login with valid credentials', async ({ page }) => {
  // Step 1: Open the OrangeHRM login page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Step 2: Enter username
  await page.getByPlaceholder('Username').fill('Admin');

  // Step 3: Enter password
  await page.getByPlaceholder('Password').fill('admin123');

  // Step 4: Click login button
  await page.getByRole('button', { name: 'Login' }).click();

  // Step 5: Verify dashboard is visible
  await page.waitForURL('**/dashboard**', { timeout: 10000 });
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible({ timeout: 10000 });
});
