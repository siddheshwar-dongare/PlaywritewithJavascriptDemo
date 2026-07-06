const env = require('../config/env');

function getEnvironmentName() {
  return env.env;
}

function isProduction() {
  return env.env === 'prod';
}

function isQa() {
  return env.env === 'qa';
}

function isCi() {
  return process.env.CI === 'true' || process.env.CI === '1';
}

module.exports = {
  getEnvironmentName,
  isProduction,
  isQa,
  isCi
};
