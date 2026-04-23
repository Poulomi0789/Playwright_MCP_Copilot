// @ts-check
import { test, expect } from '@playwright/test';

test('Login functionality', async ({ page }) => {
  // Step 1: Navigate to the login page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Step 2: Enter "Admin" into "username"
  await page.getByPlaceholder('Username').fill('Admin');

  // Step 3: Enter "admin123" into "password"
  await page.getByPlaceholder('Password').fill('admin123');

  // Step 4: Click on "Login"
  await page.getByRole('button', { name: 'Login' }).click();

  // Step 5: Verify "Dashboard is visible"
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});