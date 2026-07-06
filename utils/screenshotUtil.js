const fs = require('fs');
const path = require('path');
const logger = require('./logger');
const { fileTimestamp } = require('./dateUtil');

async function takeScreenshot(page, label = 'screenshot') {
  const screenshotsDir = path.resolve(process.cwd(), 'screenshots');
  if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true });

  const fileName = `${label}-${fileTimestamp()}.png`;
  const filePath = path.join(screenshotsDir, fileName);

  await page.screenshot({ path: filePath, fullPage: true });
  logger.info(`Screenshot captured: ${filePath}`);

  return filePath;
}

module.exports = { takeScreenshot };
