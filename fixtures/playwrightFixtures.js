const base = require('@playwright/test');
const env = require('../config/env');
const LoginPage = require('../pages/LoginPage');
const testDataHelper = require('../helpers/testDataHelper');
const logger = require('../utils/logger');

const test = base.test.extend({
  envConfig: async ({}, use) => {
    await use(env);
  },

  loginData: async ({}, use) => {
    await use(testDataHelper.getLoginData());
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  logger: async ({}, use) => {
    await use(logger);
  }
});

module.exports = {
  test,
  expect: base.expect
};
