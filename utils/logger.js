const fs = require('fs');
const path = require('path');
const util = require('util');
const env = require('../config/env');
const { fileTimestamp } = require('./dateUtil');

const LOG_LEVELS = { error: 0, warn: 1, info: 2, debug: 3 };
const configuredLevel = (process.env.LOG_LEVEL || env.logLevel || 'info').toLowerCase();
const CURRENT_LEVEL = LOG_LEVELS[configuredLevel] !== undefined ? configuredLevel : 'info';

const logsDir = path.resolve(process.cwd(), 'logs');
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });
const logFilePath = path.join(logsDir, `playwright-${fileTimestamp()}.log`);

function format(level, message) {
  const timestamp = new Date().toISOString();
  const text = typeof message === 'string' ? message : util.inspect(message, { depth: null, colors: false });
  return `${timestamp} [${level.toUpperCase()}] ${text}`;
}

function write(level, message) {
  if (LOG_LEVELS[level] > LOG_LEVELS[CURRENT_LEVEL]) return;
  const line = format(level, message) + '\n';

  try {
    fs.appendFileSync(logFilePath, line, 'utf8');
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Logger failed to write file:', error.message || error);
  }

  // eslint-disable-next-line no-console
  console.log(line.trim());
}

module.exports = {
  info: (message) => write('info', message),
  warn: (message) => write('warn', message),
  error: (message) => write('error', message),
  debug: (message) => write('debug', message),
  logFilePath
};
