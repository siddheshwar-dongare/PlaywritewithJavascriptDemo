const logger = require('../utils/logger');

function verifyNavigation(page, expectedUrl) {
  const actual = page.url();
  if (!actual.includes(expectedUrl)) {
    const message = `Expected navigation to '${expectedUrl}', but current URL is '${actual}'`;
    logger.error(message);
    throw new Error(message);
  }

  logger.info(`Navigation verified: ${actual}`);
  return true;
}

function normalizeText(text) {
  return text.trim().replace(/\s+/g, ' ');
}

module.exports = {
  verifyNavigation,
  normalizeText
};
