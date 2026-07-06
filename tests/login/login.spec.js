const { test, expect } = require('../../fixtures/playwrightFixtures');
const constants = require('../../constants/constants');

test.describe('Login Flow', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('Verify successful login using valid credentials @smoke', async ({ loginPage, loginData }) => {
    await loginPage.loginAsValidUser(loginData.validUser);

    await expect(loginPage.page).toHaveURL(/.*secure/, { timeout: 10000 });
    await expect(loginPage.locator(constants.SELECTORS.login.alertMessage)).toContainText(constants.MESSAGES.loginSuccess, { timeout: 10000 });
    await expect(loginPage.locator(constants.SELECTORS.login.logoutButton)).toBeVisible({ timeout: 10000 });

    await loginPage.logout();
    await expect(loginPage.page).toHaveURL(/.*login/, { timeout: 10000 });
  });

  test('Verify login fails using invalid credentials @regression', async ({ loginPage, loginData }) => {
    const { username, password } = loginData.invalidUser;
    await loginPage.login(username, password);

    await expect(loginPage.page).toHaveURL(/.*login/, { timeout: 10000 });
    await expect(loginPage.locator(constants.SELECTORS.login.alertMessage)).toContainText(/invalid/i, { timeout: 10000 });
    await expect(loginPage.locator(constants.SELECTORS.login.logoutButton)).toBeHidden({ timeout: 10000 });
  });
});
