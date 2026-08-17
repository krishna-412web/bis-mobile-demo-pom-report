# Appium POM and Allure Reporting Workflow

Run these commands in Windows PowerShell.

## 1. Verify required tools

```powershell
node --version
npm --version
java -version
adb --version
```

Java is required by the Allure command-line report generator.

## 2. Start and verify the emulator

```powershell
emulator -list-avds
Start-Process D:\Sdk\emulator\emulator.exe -ArgumentList '-avd Pixel_4_3'
adb devices
adb shell getprop sys.boot_completed
```

Continue only after `adb devices` shows the emulator as `device` and `sys.boot_completed` returns `1`.

## 3. Install the project

```powershell
Set-Location D:\bis-mobile-demo-pom-report
npm install
npx appium --version
npx appium driver list --installed
```

`uiautomator2` must appear as installed.

## 4. Understand the project flow

```text
spec -> data module
  |
  -> page-object method -> locator + wait + action -> Android app
  |
  -> global hooks -> screenshot + video -> Allure attachments
```

- `test/specs`: scenario flow and assertions.
- `test/pageobjects`: selectors, waits, and screen actions.
- `test/data`: input and expected values.
- `hooks/globalHooks.js`: report cleanup, native screen recording, screenshots, attachments, and test status logging.
- `wdio.conf.js`: Android capabilities, Appium service, suites, Mocha, and reporters.
- `reports/screenshots`: one PNG captured after every test.
- `reports/videos`: one native Appium MP4 recording captured for every test whose recording starts successfully.
- `reports/allure-results`: raw Allure result files and attachment copies.
- `reports/allure-report/index.html`: generated HTML report entry point.

## 5. Run tests and generate the report

Stop any manually started Appium server before running WebdriverIO because the configured Appium service uses port `4723`.

Run the full suite and automatically generate the HTML report:

```powershell
npm run test:report
```

The command generates the report even when a test fails and returns the test failure exit code after report generation.

Serve and open the generated report:

```powershell
npm run report:open
```

The generated entry point is:

```text
D:\bis-mobile-demo-pom-report\reports\allure-report\index.html
```

Use `report:open` instead of double-clicking `index.html` if the browser blocks report assets loaded from local files.

## 6. Run focused tests while developing

Run Settings only:

```powershell
npm run test:settings
```

Run Contacts only:

```powershell
npm run test:contacts
```

Run a named suite:

```powershell
npx wdio run wdio.conf.js --suite settings
npx wdio run wdio.conf.js --suite contacts
```

Run tests selected by title:

```powershell
npx wdio run wdio.conf.js --mochaOpts.grep "@smoke"
```

Generate or regenerate HTML from existing raw results:

```powershell
npm run report:generate
```

## 7. Verify report evidence

After a run, verify these locations:

```powershell
Get-ChildItem .\reports\screenshots
Get-ChildItem .\reports\videos
Get-ChildItem .\reports\allure-results
Test-Path .\reports\allure-report\index.html
```

Open a test in Allure and confirm its screenshot and video attachments are listed. Screenshots use `image/png`; videos use `video/mp4`.

## 8. Retest behavior

Every WebdriverIO run clears the previous generated contents under `reports` before tests begin and creates fresh report directories. Test files, page objects, data, configuration, dependencies, and application code are not deleted.

After changing a locator or test value:

1. Run the affected focused test.
2. Review its screenshot and video.
3. Run `npm run test:report` for the complete report.
4. Confirm only evidence from the latest run remains.

## 9. Debug safely

1. Read the console failure and original assertion or command error.
2. Open the saved screenshot and video.
3. Inspect the live element with Appium Inspector.
4. Change selectors only in the relevant page object.
5. Rerun the affected spec, then the full report workflow.

Errors while capturing or attaching report evidence are logged with a `[Reporting]` prefix and do not replace the original test result.
