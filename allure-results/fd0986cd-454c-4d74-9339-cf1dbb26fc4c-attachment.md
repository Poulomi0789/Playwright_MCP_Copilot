# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login-pom.spec.js >> Login Tests with POM >> should display dashboard after successful login
- Location: tests\login-pom.spec.js:19:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByPlaceholder('Username')
    - locator resolved to <input autofocus="" name="username" data-v-1f99f73c="" placeholder="Username" class="oxd-input oxd-input--focus"/>
    - fill("Admin")
  - attempting fill action
    - waiting for element to be visible, enabled and editable

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - generic [ref=e7]:
      - img "company-branding"
    - generic [ref=e8]:
      - heading "Login" [level=5] [ref=e9]
      - generic [ref=e10]:
        - generic [ref=e12]:
          - paragraph [ref=e13]: "Username : Admin"
          - paragraph [ref=e14]: "Password : admin123"
        - generic [ref=e15]:
          - generic [ref=e17]:
            - generic [ref=e18]:
              - generic [ref=e19]: 
              - generic [ref=e20]: Username
            - textbox "Username" [active] [ref=e22]
          - generic [ref=e24]:
            - generic [ref=e25]:
              - generic [ref=e26]: 
              - generic [ref=e27]: Password
            - textbox "Password" [ref=e29]
          - button "Login" [ref=e31] [cursor=pointer]
          - paragraph [ref=e33] [cursor=pointer]: Forgot your password?
      - generic [ref=e34]:
        - generic [ref=e35]:
          - link [ref=e36] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e39] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e42] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e45] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e48]:
          - paragraph [ref=e49]: OrangeHRM OS 5.8
          - paragraph [ref=e50]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e51] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - generic [ref=e52]:
    - img "orangehrm-logo"
```

# Test source

```ts
  1   | // @ts-check
  2   | import { BasePage } from './BasePage.js';
  3   | import { expect } from '@playwright/test';
  4   | 
  5   | /**
  6   |  * LoginPage class - Page Object for Login page
  7   |  * Contains all selectors and methods related to login functionality
  8   |  */
  9   | export class LoginPage extends BasePage {
  10  |   // Selectors
  11  |   usernameInput = () => this.page.getByPlaceholder('Username');
  12  |   passwordInput = () => this.page.getByPlaceholder('Password');
  13  |   loginButton = () => this.page.getByRole('button', { name: 'Login' });
  14  |   errorMessage = () => this.page.locator('[role="alert"]');
  15  | 
  16  |   // URLs
  17  |   loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  18  |   dashboardUrl = '**dashboard**';
  19  | 
  20  |   /**
  21  |    * Constructor for LoginPage
  22  |    * @param {import('@playwright/test').Page} page - Playwright page object
  23  |    */
  24  |   constructor(page) {
  25  |     super(page);
  26  |   }
  27  | 
  28  |   /**
  29  |    * Navigate to login page
  30  |    */
  31  |   async navigateToLoginPage() {
  32  |     await this.goto(this.loginUrl);
  33  |   }
  34  | 
  35  |   /**
  36  |    * Enter username
  37  |    * @param {string} username - Username to enter
  38  |    */
  39  |   async enterUsername(username) {
> 40  |     await this.usernameInput().fill(username);
      |                                ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  41  |   }
  42  | 
  43  |   /**
  44  |    * Enter password
  45  |    * @param {string} password - Password to enter
  46  |    */
  47  |   async enterPassword(password) {
  48  |     await this.passwordInput().fill(password);
  49  |   }
  50  | 
  51  |   /**
  52  |    * Click login button
  53  |    */
  54  |   async clickLoginButton() {
  55  |     await this.loginButton().click();
  56  |   }
  57  | 
  58  |   /**
  59  |    * Perform login with username and password
  60  |    * @param {string} username - Username
  61  |    * @param {string} password - Password
  62  |    */
  63  |   async login(username, password) {
  64  |     await this.enterUsername(username);
  65  |     await this.enterPassword(password);
  66  |     await this.clickLoginButton();
  67  |   }
  68  | 
  69  |   /**
  70  |    * Verify login success by waiting for dashboard URL
  71  |    * @param {Object} options - Wait options
  72  |    */
  73  |   async verifyLoginSuccess(options = { timeout: 10000 }) {
  74  |     await this.waitForURL(this.dashboardUrl, options);
  75  |   }
  76  | 
  77  |   /**
  78  |    * Get error message text
  79  |    * @returns {Promise<string>} Error message text
  80  |    */
  81  |   async getErrorMessage() {
  82  |     return await this.errorMessage().textContent();
  83  |   }
  84  | 
  85  |   /**
  86  |    * Verify error message is displayed
  87  |    */
  88  |   async verifyErrorMessageDisplayed() {
  89  |     await expect(this.errorMessage()).toBeVisible();
  90  |   }
  91  | 
  92  |   /**
  93  |    * Clear username input
  94  |    */
  95  |   async clearUsername() {
  96  |     await this.usernameInput().clear();
  97  |   }
  98  | 
  99  |   /**
  100 |    * Clear password input
  101 |    */
  102 |   async clearPassword() {
  103 |     await this.passwordInput().clear();
  104 |   }
  105 | 
  106 |   /**
  107 |    * Check if login button is enabled
  108 |    * @returns {Promise<boolean>} True if login button is enabled
  109 |    */
  110 |   async isLoginButtonEnabled() {
  111 |     return await this.loginButton().isEnabled();
  112 |   }
  113 | }
  114 | 
```