const fs = require('fs');
const path = require('path');

function ensureDirectory(directoryPath) {
  if (!fs.existsSync(directoryPath)) {
    fs.mkdirSync(directoryPath, { recursive: true });
  }
}

function readJson(filePath) {
  const absolutePath = path.resolve(process.cwd(), filePath);
  return JSON.parse(fs.readFileSync(absolutePath, 'utf8'));
}

function writeJson(filePath, obj) {
  const absolutePath = path.resolve(process.cwd(), filePath);
  ensureDirectory(path.dirname(absolutePath));
  fs.writeFileSync(absolutePath, JSON.stringify(obj, null, 2), 'utf8');
}

module.exports = { ensureDirectory, readJson, writeJson };
