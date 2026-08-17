# Global Hooks and Allure Reporting Design

## Goal

Create `D:\bis-mobile-demo-pom-report` as an isolated Page Object Model Appium training project based on `D:\bis-mobile-demo-pom`. Preserve its test scenarios and structure while adding reusable global hooks, native Android screen recording, screenshots for every test, and Allure HTML reporting.

## Source Projects

- Use `D:\bis-mobile-demo-pom` for the project structure, tests, page objects, data modules, WebdriverIO configuration, and dependency versions.
- Use `D:\bis-mobile-demo` as the verified source for Android Settings and Google Contacts resource IDs.
- Do not copy `node_modules`, screenshots, reports, or other generated artifacts.

## Project Structure

The project will retain `test/data`, `test/pageobjects`, and `test/specs`. It will add:

- `hooks/globalHooks.js` for suite and test reporting hooks.
- `reports/screenshots` for PNG evidence.
- `reports/videos` for MP4 evidence.
- `reports/allure-results` for Allure raw results.
- `reports/allure-report` for generated HTML output.
- A workflow Markdown file for Windows PowerShell setup, execution, report viewing, retesting, and troubleshooting.

Generated report contents will not be stored as source files. The hooks will create report directories when a run begins.

## Appium and Test Configuration

- Keep WebdriverIO 9.30.1, the Mocha framework, the Appium service, the existing Android Settings application package/activity, timeouts, suites, and single-instance execution.
- Use the approved emulator capability `appium:deviceName: Pixel_4_3`.
- Keep both Settings test behavior and Contacts test behavior unchanged.
- Update only Contacts page-object locators that differ from the verified resource IDs in `D:\bis-mobile-demo`.

## Global Hook Behavior

`before` will remove only generated contents under `reports` and recreate the four required report directories.

`beforeTest` will log the test title and attempt to start native Appium screen recording. Recording state will be tracked so `afterTest` only stops a recording that started successfully.

`afterTest` will:

1. Create a filesystem-safe name from the test title.
2. Attempt to save a PNG screenshot for every test.
3. Stop screen recording in a `finally`-safe flow.
4. Decode the returned Base64 recording and save it as MP4.
5. Explicitly attach available PNG and MP4 buffers to the current Allure test with `image/png` and `video/mp4` media types.
6. Log the original PASS or FAIL status.

Each reporting operation will catch and log its own error. Reporting failures will not throw from the hook or replace the original test result.

`after` will log completion without deleting generated evidence.

## Allure and Commands

- Retain the `spec` terminal reporter.
- Add `@wdio/allure-reporter` at the same 9.30.1 release line as the installed WebdriverIO packages.
- Add `allure-commandline` for local HTML generation.
- Configure raw results at `reports/allure-results`.
- Add `npm run test:report` to run tests and then generate `reports/allure-report/index.html`.
- Use a command structure that still generates the report when tests fail while preserving a failing process exit status.
- Preserve the existing focused Settings and Contacts scripts.

## Validation

1. Install dependencies and confirm installed WebdriverIO, Appium, Mocha, Allure reporter, and Allure command-line versions.
2. Validate JavaScript syntax and WebdriverIO configuration loading.
3. If `Pixel_4_3` and ADB are available, run at least one focused spec.
4. Confirm PNG, MP4, raw Allure result, and HTML report creation.
5. Inspect Allure result metadata for screenshot and video attachments.
6. Place a sentinel artifact in `reports`, run again, and confirm old generated artifacts are removed.

## Scope Boundaries

- No separate capabilities module.
- No changes to test assertions, scenario flow, or project layering.
- No custom reporter or additional reporting abstraction.
- No package upgrades or downgrades beyond adding compatible missing reporting packages.
