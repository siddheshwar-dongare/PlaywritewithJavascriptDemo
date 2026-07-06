const BasePage = require('./BasePage');
const constants = require('../constants/constants');
const logger = require('../utils/logger');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.selectors = constants.SELECTORS.login;
    this.paths = {
      login: '/login',
      secure: '/secure'
    };
  }

  async open() {
    await this.navigate(this.paths.login);
    await this.waitForElement(this.selectors.usernameInput);
    logger.info('Login page opened successfully');
  }

  async login(username, password) {
    logger.info('Attempting login using provided credentials');
    await this.fill(this.selectors.usernameInput, username);
    await this.fill(this.selectors.passwordInput, password);
    await this.click(this.selectors.submitButton);
  }

  async loginAsValidUser(credentials) {
    return this.login(credentials.username, credentials.password);
  }

  async getAlertText() {
    return this.getText(this.selectors.alertMessage);
  }

  async isLogoutVisible() {
    return this.isVisible(this.selectors.logoutButton);
  }

  async logout() {
    if (await this.isLogoutVisible()) {
      await this.click(this.selectors.logoutButton);
      logger.info('Logout action performed');
    } else {
      throw new Error('Logout button is not visible, cannot perform logout');
    }
  }

  async isAtSecurePage() {
    return this.page.url().includes(this.paths.secure);
  }

  async getCurrentUrl() {
    return this.page.url();
  }
}

module.exports = LoginPage;
