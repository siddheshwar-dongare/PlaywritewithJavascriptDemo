# PlaywrightAutomationSID

PlaywrightAutomationSID is an enterprise-grade automation framework built on Playwright and Node.js for scalable, maintainable UI regression testing.

## Project Overview

This framework is developed for enterprise test engineering teams that need:

- maintainable Page Object Model (POM) structure
- environment-driven configuration
- reusable test data management
- professional reporting and artifact generation
- multi-browser support
- robust failure handling

The current implementation automates the login flow for the application under test at `https://practice.expandtesting.com/login`.

## Features

- Page Object Model with `BasePage` and `LoginPage`
- Environment profiles: `dev`, `qa`, `stage`, `prod`
- JSON-based test data management
- Reusable fixture layer for page objects and configuration
- Browser support for Chromium, Firefox, and WebKit
- Headed and headless execution modes
- Parallel execution and CI-friendly retries
- Playwright HTML reporting and Allure reporting
- Failure screenshots, videos, and traces
- File-based logs with timestamped filenames

## Folder Structure

```
PlaywrightAutomationSID/
├── config/                 # Environment configuration
├── constants/              # Selectors and validation constants
├── fixtures/               # Custom Playwright fixtures
├── helpers/                # Reusable helpers and test data utilities
├── logs/                   # Execution logs
├── pages/                  # Page object classes
├── reports/                # HTML reports and generated output
├── screenshots/            # Failure screenshots
├── test-data/              # JSON test data
├── tests/                  # Test suites
├── traces/                 # Playwright traces
├── utils/                  # Framework utility modules
├── videos/                 # Failure videos
├── .env                    # Local environment variables
├── .gitignore              # Ignored artifacts
├── allure.properties       # Allure configuration
├── package.json            # npm scripts and dependencies
├── playwright.config.js    # Playwright configuration
└── README.md               # Framework documentation
```

## Installation

```bash
npm install
npx playwright install --with-deps
```

## Environment Setup

Configure your environment in `.env` or through CI variables.

Example `.env`:

```env
NODE_ENV=dev
BASE_URL=https://practice.expandtesting.com
HEADLESS=true
LOG_LEVEL=debug
SLOW_MO=0
```

## Running Tests

Run all tests:

```bash
npm test
```

Run headed mode:

```bash
npm run test:headed
```

Run headless mode:

```bash
npm run test:headless
```

Run Chrome only:

```bash
npm run chromium
```

Run Firefox only:

```bash
npm run firefox
```

Run WebKit only:

```bash
npm run webkit
```

Run smoke tests:

```bash
npm run smoke
```

Run regression tests:

```bash
npm run regression
```

## Reporting

This framework supports both Playwright HTML reports and Allure reports.

Run with Allure collection:

```bash
npm run test:allure
```

Generate Allure HTML report:

```bash
npm run allure:generate
```

Open Allure report:

```bash
npm run allure:open
```

## Artifact Capture

Artifacts are generated automatically during test runs:

- `screenshots/` for failed step screenshots
- `videos/` for failed test videos
- `traces/` for Playwright traces on retry
- `reports/html/` for Playwright HTML reports
- `allure-results/` for Allure raw results
- `logs/` for test execution logs

## Key Components

- `config/env.js`: environment selector and runtime configuration values
- `constants/constants.js`: reusable app selectors and validation messages
- `fixtures/playwrightFixtures.js`: custom fixtures for Playwright tests
- `helpers/testDataHelper.js`: JSON test data loader
- `helpers/assertionHelper.js`: shared assertion helpers
- `helpers/pageHelper.js`: navigation and text normalization utilities
- `utils/logger.js`: file-based logging
- `utils/waitUtil.js`: explicit wait helpers
- `utils/screenshotUtil.js`: screenshot capture utility
- `pages/BasePage.js`: base page actions and browser interactions
- `pages/LoginPage.js`: login page object and business actions
- `tests/login/login.spec.js`: login validation scenarios

## Test Data

All test data is stored in `test-data/loginData.json`:

```json
{
  "validUser": {
    "username": "practice",
    "password": "SuperSecretPassword!"
  },
  "invalidUser": {
    "username": "wrongUser",
    "password": "wrongPassword"
  }
}
```

## Best Practices

- Keep tests focused on business validation.
- Centralize locators and page operations inside page objects.
- Avoid hardcoded values in tests; use environment and test data files.
- Use tagged tests for smoke and regression execution.
- Keep utilities single-purpose and reusable.

## Future Enhancements

- Add a custom base test class and fixture hierarchy.
- Implement data-driven tests with parameterization.
- Add cross-team CI examples (GitHub Actions, Azure Pipelines).
- Add component-level page objects for common UI modules.
- Add API integration utilities for hybrid UI/API tests.
- Add dashboard reporting with analytics and historical trends.

## Notes

This framework is delivered as a production-ready starting point for enterprise automation engineering, with a strong emphasis on maintainability, scalability, and professional reporting.
