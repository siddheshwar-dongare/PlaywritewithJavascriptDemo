const { expect } = require('@playwright/test');

function expectUrl(page, expectedUrl) {
  return expect(page).toHaveURL(expectedUrl, { timeout: 10000 });
}

function expectElementVisible(locator) {
  return expect(locator).toBeVisible({ timeout: 10000 });
}

function expectElementHidden(locator) {
  return expect(locator).toBeHidden({ timeout: 10000 });
}

function expectTextContains(locator, expectedText) {
  return expect(locator).toContainText(expectedText, { timeout: 10000 });
}

function expectTextEquals(locator, expectedText) {
  return expect(locator).toHaveText(expectedText, { timeout: 10000 });
}

module.exports = {
  expectUrl,
  expectElementVisible,
  expectElementHidden,
  expectTextContains,
  expectTextEquals
};
