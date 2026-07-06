module.exports = {
  APP_NAME: 'PlaywrightAutomationSID',
  DEFAULT_TIMEOUT: 30000,
  LOGIN_PATH: '/login',
  SECURE_PATH: '/secure',
  SELECTORS: {
    login: {
      usernameInput: '#username',
      passwordInput: '#password',
      submitButton: '#submit-login',
      alertMessage: '.alert',
      logoutButton: 'a[href="/logout"]'
    }
  },
  MESSAGES: {
    loginSuccess: 'You logged into a secure area!',
    invalidCredentials: 'Invalid username.',
    invalidPassword: 'Invalid password.'
  }
};
