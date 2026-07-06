module.exports = {
  name: 'prod',
  baseUrl: process.env.BASE_URL || 'https://practice.expandtesting.com',
  apiUrl: process.env.API_URL || '',
  logLevel: process.env.LOG_LEVEL || 'error'
};
