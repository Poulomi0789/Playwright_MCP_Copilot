# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: validlogin.spec.js >> Login with valid credentials
- Location: tests\validlogin.spec.js:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
TimeoutError: page.waitForURL: Timeout 10000ms exceeded.
=========================== logs ===========================
waiting for navigation to "**/dashboard**" until "load"
============================================================
```

# Test source

```ts
  1  | // @ts-check
  2  | import { test, expect } from '@playwright/test';
  3  | 
  4  | test('Login with valid credentials', async ({ page }) => {
  5  |   // Step 1: Open the OrangeHRM login page
  6  |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  7  | 
  8  |   // Step 2: Enter username
  9  |   await page.getByPlaceholder('Username').fill('Admin');
  10 | 
  11 |   // Step 3: Enter password
  12 |   await page.getByPlaceholder('Password').fill('admin123');
  13 | 
  14 |   // Step 4: Click login button
  15 |   await page.getByRole('button', { name: 'Login' }).click();
  16 | 
  17 |   // Step 5: Verify dashboard is visible
> 18 |   await page.waitForURL('**/dashboard**', { timeout: 10000 });
     |              ^ TimeoutError: page.waitForURL: Timeout 10000ms exceeded.
  19 |   await expect(page.locator('text=Dashboard')).toBeVisible({ timeout: 10000 });
  20 | });
  21 | 
```