const { readJson } = require('./fileUtil');
const path = require('path');

const TEST_DATA_FOLDER = path.resolve(process.cwd(), 'test-data');

function getLoginData() {
  const loginFile = path.join(TEST_DATA_FOLDER, 'loginData.json');
  return readJson(loginFile);
}

function getTestData(fileName) {
  const filePath = path.join(TEST_DATA_FOLDER, fileName);
  return readJson(filePath);
}

function getCredentialSet(key) {
  const data = getLoginData();

  if (!data[key]) {
    throw new Error(`Test data credential key '${key}' was not found in loginData.json`);
  }

  return data[key];
}

module.exports = {
  getLoginData,
  getTestData,
  getCredentialSet
};
