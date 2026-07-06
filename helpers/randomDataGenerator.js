const crypto = require('crypto');

function randomString(length = 8) {
  return crypto.randomBytes(Math.ceil(length / 2)).toString('hex').slice(0, length);
}

function randomEmail() {
  return `qa+${randomString(6)}@example.com`;
}

module.exports = { randomString, randomEmail };
