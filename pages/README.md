# Page Object Model (POM) Structure

This project uses the Page Object Model pattern to organize test code and page interactions. The POM structure helps maintain tests by centralizing page element selectors and actions.

## Directory Structure

```
pages/
  ├── index.js           # Exports all page objects
  ├── BasePage.js        # Base class for all pages
  ├── LoginPage.js       # Login page object
  └── DashboardPage.js   # Dashboard page object
```

## Page Objects

### BasePage.js
Base class containing common methods used across all pages:
- `goto(url)` - Navigate to a URL
- `getCurrentUrl()` - Get current page URL
- `waitForNavigation()` - Wait for page navigation
- `waitForURL(pattern, options)` - Wait for URL to match pattern
- `takeScreenshot(filename)` - Take a screenshot

### LoginPage.js
Handles all login page interactions:
- **Selectors:**
  - `usernameInput()` - Username input field
  - `passwordInput()` - Password input field
  - `loginButton()` - Login button
  - `errorMessage()` - Error message alert

- **Methods:**
  - `navigateToLoginPage()` - Navigate to login page
  - `enterUsername(username)` - Enter username
  - `enterPassword(password)` - Enter password
  - `clickLoginButton()` - Click login button
  - `login(username, password)` - Complete login flow
  - `verifyLoginSuccess()` - Verify successful login
  - `getErrorMessage()` - Get error message text
  - `verifyErrorMessageDisplayed()` - Verify error is shown

### DashboardPage.js
Handles dashboard page interactions after login:
- **Selectors:**
  - `dashboardHeading()` - Dashboard heading
  - `userMenuButton()` - User menu button
  - `logoutButton()` - Logout button
  - `sidebarMenu()` - Sidebar menu
  - `mainContent()` - Main content area

- **Methods:**
  - `verifyDashboardLoaded()` - Verify dashboard is loaded
  - `verifyDashboardHeadingVisible()` - Verify heading is visible
  - `verifySidebarVisible()` - Verify sidebar is visible
  - `verifyMainContentVisible()` - Verify main content is visible
  - `logout()` - Logout from application
  - `takeDashboardScreenshot()` - Take dashboard screenshot

## Usage Example

### Before (without POM)
```javascript
test('Login with valid credentials', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
```

### After (with POM)
```javascript
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';

test('Login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.navigateToLoginPage();
  await loginPage.login('Admin', 'admin123');
  await dashboardPage.verifyDashboardHeadingVisible();
});
```

## Benefits of POM

1. **Maintainability** - Changes to selectors only need to be made in one place
2. **Readability** - Test code is more readable and self-documenting
3. **Reusability** - Methods can be reused across multiple tests
4. **Scalability** - Easy to add new pages and methods as the project grows
5. **Reduced Duplication** - No repetition of selector logic in tests

## Running Tests with POM

```bash
# Run all tests
npx playwright test

# Run POM-based login tests
npx playwright test tests/login-pom.spec.js

# Run with headed browser
npx playwright test tests/login-pom.spec.js --headed

# Run specific test
npx playwright test tests/login-pom.spec.js -g "should login with valid credentials"
```

## Adding New Pages

1. Create a new file in `pages/` directory
2. Extend `BasePage` class
3. Add selectors as methods
4. Add action methods
5. Export from `pages/index.js`

Example:
```javascript
import { BasePage } from './BasePage.js';

export class NewPage extends BasePage {
  // Selectors
  element = () => this.page.locator('selector');

  // Methods
  async doSomething() {
    // Implementation
  }
}

```


## Prompt used for UI:

Prompt used:

Generate a Playwright test for the following scenario:
Test Scenario: Login with valid credentials

Steps:

Open the OrangeHRM login page
Enter username Admin
Enter password admin123
Click login button
Verify dashboard is visible

## Prompt used for API:

Create an API test in Playwright for the endpoint:
https://jsonplaceholder.typicode.com/posts/1

Steps:

Send a GET request to the endpoint.
Validate that the response status is 200.
Validate that the response body contains:
userId
id
title
body
Validate that id equals 1.
Print the full response in console.
validate the schema
Generate the code in JavaScript using Playwright apitestcontexts.
