// @ts-check
import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

/**
 * LoginPage class - Page Object for Login page
 * Contains all selectors and methods related to login functionality
 */
export class LoginPage extends BasePage {
  // Selectors
  usernameInput = () => this.page.getByPlaceholder('Username');
  passwordInput = () => this.page.getByPlaceholder('Password');
  loginButton = () => this.page.getByRole('button', { name: 'Login' });
  errorMessage = () => this.page.locator('[role="alert"]');

  // URLs
  loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  dashboardUrl = '**dashboard**';

  /**
   * Constructor for LoginPage
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage() {
    await this.goto(this.loginUrl);
  }

  /**
   * Enter username
   * @param {string} username - Username to enter
   */
  async enterUsername(username) {
    await this.usernameInput().fill(username);
  }

  /**
   * Enter password
   * @param {string} password - Password to enter
   */
  async enterPassword(password) {
    await this.passwordInput().fill(password);
  }

  /**
   * Click login button
   */
  async clickLoginButton() {
    await this.loginButton().click();
  }

  /**
   * Perform login with username and password
   * @param {string} username - Username
   * @param {string} password - Password
   */
  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Verify login success by waiting for dashboard URL
   * @param {Object} options - Wait options
   */
  async verifyLoginSuccess(options = { timeout: 10000 }) {
    await this.waitForURL(this.dashboardUrl, options);
  }

  /**
   * Get error message text
   * @returns {Promise<string>} Error message text
   */
  async getErrorMessage() {
    return await this.errorMessage().textContent();
  }

  /**
   * Verify error message is displayed
   */
  async verifyErrorMessageDisplayed() {
    await expect(this.errorMessage()).toBeVisible();
  }

  /**
   * Clear username input
   */
  async clearUsername() {
    await this.usernameInput().clear();
  }

  /**
   * Clear password input
   */
  async clearPassword() {
    await this.passwordInput().clear();
  }

  /**
   * Check if login button is enabled
   * @returns {Promise<boolean>} True if login button is enabled
   */
  async isLoginButtonEnabled() {
    return await this.loginButton().isEnabled();
  }
}
