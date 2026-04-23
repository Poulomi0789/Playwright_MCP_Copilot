// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('Login functionality', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Enter username
  await page.getByPlaceholder('Username').fill('Admin');

  // Enter password
  await page.getByPlaceholder('Password').fill('admin123');

  // Click on Login button
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify Dashboard is visible
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
