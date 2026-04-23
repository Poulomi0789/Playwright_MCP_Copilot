// @ts-check
import { test, expect } from './fixtures.js';

test.describe('Login Tests with POM', () => {
  test.beforeEach(async ({ loginPage }) => {
    // Navigate to login page
    await loginPage.navigateToLoginPage();
  });

  test('should login with valid credentials', async ({ loginPage, dashboardPage }) => {
    // Perform login
    await loginPage.login('Admin', 'admin123');

    // Verify login success
    await loginPage.verifyLoginSuccess();
    await dashboardPage.verifyDashboardHeadingVisible();
  });

  test('should display dashboard after successful login', async ({ loginPage, dashboardPage }) => {
    // Perform login
    await loginPage.login('Admin', 'admin123');

    // Verify dashboard is loaded and heading is visible
    await dashboardPage.verifyDashboardLoaded();
  });

  test('should have enabled login button initially', async ({ loginPage }) => {
    // Verify login button is enabled
    const isEnabled = await loginPage.isLoginButtonEnabled();
    expect(isEnabled).toBe(true);
  });
});
