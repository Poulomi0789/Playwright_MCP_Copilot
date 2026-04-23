// @ts-check
import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

/**
 * DashboardPage class - Page Object for Dashboard page
 * Contains all selectors and methods related to dashboard functionality
 */
export class DashboardPage extends BasePage {
  // Selectors
  dashboardHeading = () => this.page.getByRole('heading', { name: 'Dashboard' });
  userMenuButton = () => this.page.locator('button i.oxd-userdropdown-img').first();
  logoutButton = () => this.page.getByText('Logout');
  mainContent = () => this.page.locator('[role="main"]');

  // URLs
  dashboardUrl = '**dashboard**';

  /**
   * Constructor for DashboardPage
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    super(page);
  }

  /**
   * Verify dashboard is loaded
   * @param {Object} options - Wait options
   */
  async verifyDashboardLoaded(options = { timeout: 10000 }) {
    await this.waitForURL(this.dashboardUrl, options);
    await expect(this.dashboardHeading()).toBeVisible(options);
  }

  /**
   * Verify dashboard heading is visible
   */
  async verifyDashboardHeadingVisible() {
    await expect(this.dashboardHeading()).toBeVisible();
  }

  /**
   * Verify main content area is visible
   */
  async verifyMainContentVisible() {
    await expect(this.mainContent()).toBeVisible();
  }

  /**
   * Logout from application
   */
  async logout() {
    await this.userMenuButton().click();
    await this.logoutButton().click();
  }

  /**
   * Take dashboard screenshot
   */
  async takeDashboardScreenshot() {
    await this.takeScreenshot('dashboard');
  }
}
