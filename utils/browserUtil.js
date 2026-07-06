const { devices } = require('@playwright/test');
const env = require('../config/env');

function getLaunchOptions() {
  return {
    headless: env.headless,
    slowMo: env.slowMo
  };
}

function getContextOptions() {
  return {
    viewport: { width: 1280, height: 800 },
    ignoreHTTPSErrors: true,
    baseURL: env.baseUrl
  };
}

function getDevice(deviceName = 'Desktop Chrome') {
  return devices[deviceName] || devices['Desktop Chrome'];
}

module.exports = { getLaunchOptions, getContextOptions, getDevice };
