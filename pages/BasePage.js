const logger = require('../utils/logger');
const { takeScreenshot } = require('../utils/screenshotUtil');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  locator(selector) {
    return this.page.locator(selector);
  }

  async navigate(url = '') {
    try {
      await this.page.goto(url, { waitUntil: 'load', timeout: 30000 });
      await this.waitForPageLoad();
      logger.info(`Navigated to ${url}`);
    } catch (error) {
      logger.error(`Failed to navigate to ${url}: ${error.message}`);
      throw error;
    }
  }

  async click(selector, options = {}) {
    await this.waitForElement(selector);
    return this.locator(selector).click(options);
  }

  async fill(selector, text, options = {}) {
    await this.waitForElement(selector);
    return this.locator(selector).fill(text, options);
  }

  async clear(selector) {
    await this.waitForElement(selector);
    const locator = this.locator(selector);
    await locator.fill('');
  }

  async pressKey(selector, key, options = {}) {
    await this.waitForElement(selector);
    return this.locator(selector).press(key, options);
  }

  async waitForElement(selector, timeout = 10000) {
    try {
      return await this.locator(selector).waitFor({ state: 'visible', timeout });
    } catch (error) {
      const message = `Element '${selector}' was not visible after ${timeout}ms`;
      logger.error(message);
      throw new Error(message);
    }
  }

  async waitForPageLoad(timeout = 30000) {
    try {
      await this.page.waitForLoadState('load', { timeout });
    } catch (error) {
      const message = `Page did not finish loading after ${timeout}ms`;
      logger.error(message);
      throw new Error(message);
    }
  }

  async selectDropdown(selector, value, options = {}) {
    await this.waitForElement(selector);
    return this.locator(selector).selectOption(value, options);
  }

  async hover(selector, options = {}) {
    await this.waitForElement(selector);
    return this.locator(selector).hover(options);
  }

  async doubleClick(selector, options = {}) {
    await this.waitForElement(selector);
    return this.locator(selector).dblclick(options);
  }

  async rightClick(selector, options = {}) {
    await this.waitForElement(selector);
    return this.locator(selector).click({ button: 'right', ...options });
  }

  async scrollIntoView(selector) {
    const locator = this.locator(selector);
    return locator.scrollIntoViewIfNeeded();
  }

  async takeScreenshot(name = 'page-screenshot') {
    try {
      return await takeScreenshot(this.page, name);
    } catch (error) {
      logger.error(`Failed to capture screenshot: ${error.message}`);
      throw error;
    }
  }

  async getText(selector) {
    await this.waitForElement(selector);
    return this.locator(selector).innerText();
  }

  async isVisible(selector) {
    try {
      return await this.locator(selector).isVisible();
    } catch {
      return false;
    }
  }

  async isEnabled(selector) {
    try {
      return await this.locator(selector).isEnabled();
    } catch {
      return false;
    }
  }

  async refresh() {
    await this.page.reload({ waitUntil: 'load', timeout: 30000 });
  }

  async goBack() {
    await this.page.goBack({ waitUntil: 'load', timeout: 30000 });
  }

  async goForward() {
    await this.page.goForward({ waitUntil: 'load', timeout: 30000 });
  }
}

module.exports = BasePage;
