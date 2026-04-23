// @ts-check

/**
 * BasePage class - Base class for all page objects
 * Contains common methods and properties
 */
export class BasePage {
  /**
   * Constructor for BasePage
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   * @param {string} url - URL to navigate to
   */
  async goto(url) {
    await this.page.goto(url);
  }

  /**
   * Get the current URL
   * @returns {string} Current page URL
   */
  getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Wait for navigation
   * @param {Object} options - Navigation options
   */
  async waitForNavigation(options = {}) {
    await this.page.waitForNavigation(options);
  }

  /**
   * Wait for URL to match pattern
   * @param {string} urlPattern - URL pattern to match
   * @param {Object} options - Wait options
   */
  async waitForURL(urlPattern, options = {}) {
    await this.page.waitForURL(urlPattern, options);
  }

  /**
   * Take screenshot
   * @param {string} filename - Screenshot filename
   */
  async takeScreenshot(filename) {
    await this.page.screenshot({ path: `screenshots/${filename}.png` });
  }
}
