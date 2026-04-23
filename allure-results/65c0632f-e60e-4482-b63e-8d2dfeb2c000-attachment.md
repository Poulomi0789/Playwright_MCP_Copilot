# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login-pom.spec.js >> Login Tests with POM >> should login with valid credentials
- Location: tests\login-pom.spec.js:10:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForURL: net::ERR_ABORTED; maybe frame was detached?
=========================== logs ===========================
waiting for navigation to "**dashboard**" until "load"
============================================================
```

# Test source

```ts
  1  | // @ts-check
  2  | 
  3  | /**
  4  |  * BasePage class - Base class for all page objects
  5  |  * Contains common methods and properties
  6  |  */
  7  | export class BasePage {
  8  |   /**
  9  |    * Constructor for BasePage
  10 |    * @param {import('@playwright/test').Page} page - Playwright page object
  11 |    */
  12 |   constructor(page) {
  13 |     this.page = page;
  14 |   }
  15 | 
  16 |   /**
  17 |    * Navigate to a specific URL
  18 |    * @param {string} url - URL to navigate to
  19 |    */
  20 |   async goto(url) {
  21 |     await this.page.goto(url);
  22 |   }
  23 | 
  24 |   /**
  25 |    * Get the current URL
  26 |    * @returns {string} Current page URL
  27 |    */
  28 |   getCurrentUrl() {
  29 |     return this.page.url();
  30 |   }
  31 | 
  32 |   /**
  33 |    * Wait for navigation
  34 |    * @param {Object} options - Navigation options
  35 |    */
  36 |   async waitForNavigation(options = {}) {
  37 |     await this.page.waitForNavigation(options);
  38 |   }
  39 | 
  40 |   /**
  41 |    * Wait for URL to match pattern
  42 |    * @param {string} urlPattern - URL pattern to match
  43 |    * @param {Object} options - Wait options
  44 |    */
  45 |   async waitForURL(urlPattern, options = {}) {
> 46 |     await this.page.waitForURL(urlPattern, options);
     |                     ^ Error: page.waitForURL: net::ERR_ABORTED; maybe frame was detached?
  47 |   }
  48 | 
  49 |   /**
  50 |    * Take screenshot
  51 |    * @param {string} filename - Screenshot filename
  52 |    */
  53 |   async takeScreenshot(filename) {
  54 |     await this.page.screenshot({ path: `screenshots/${filename}.png` });
  55 |   }
  56 | }
  57 | 
```