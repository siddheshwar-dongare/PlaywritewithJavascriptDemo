const path = require('path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });

const dev = require('./dev.env');
const qa = require('./qa.env');
const stage = require('./stage.env');
const prod = require('./prod.env');

const environments = { dev, qa, stage, prod };
const currentEnv = (process.env.NODE_ENV || 'dev').toLowerCase();
const envConfig = environments[currentEnv] || dev;

module.exports = {
  name: envConfig.name,
  env: currentEnv,
  baseUrl: process.env.BASE_URL || envConfig.baseUrl || 'https://practice.expandtesting.com',
  apiUrl: process.env.API_URL || envConfig.apiUrl || '',
  logLevel: process.env.LOG_LEVEL || envConfig.logLevel || 'info',
  headless: process.env.HEADLESS !== 'false',
  slowMo: Number(process.env.SLOW_MO || 0)
};
