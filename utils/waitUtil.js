/**
 * Wait utilities for Playwright pages and locators.
 */
module.exports = {
  async waitForSelector(page, selector, timeout = 10000) {
    try {
      await page.locator(selector).waitFor({ state: 'visible', timeout });
    } catch (error) {
      throw new Error(`Element '${selector}' was not visible after ${timeout}ms`);
    }
  },

  async waitForVisible(locator, timeout = 10000) {
    try {
      await locator.waitFor({ state: 'visible', timeout });
    } catch (error) {
      throw new Error(`Locator was not visible after ${timeout}ms`);
    }
  },

  async waitForEnabled(locator, timeout = 10000) {
    try {
      await locator.waitFor({ state: 'attached', timeout });
      await locator.isEnabled({ timeout });
    } catch (error) {
      throw new Error(`Locator was not enabled after ${timeout}ms`);
    }
  },

  async waitForText(page, selector, text, timeout = 10000) {
    try {
      await page.waitForFunction(
        (s, t) => {
          const element = document.querySelector(s);
          return element && element.innerText.trim().includes(t);
        },
        selector,
        text,
        { timeout }
      );
    } catch (error) {
      throw new Error(`Text '${text}' was not found inside '${selector}' after ${timeout}ms`);
    }
  }
};
