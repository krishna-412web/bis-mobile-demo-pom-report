# Android Home Before Each Test Design

## Goal

Ensure every test in `D:\bis-mobile-demo-pom-report` starts from the Android home screen on the Android 12 AOSP `Pixel_4_3` emulator.

## Approach

Update the existing `beforeTest` global hook in `hooks/globalHooks.js`. Its first device action will be:

```js
await driver.pressKeyCode(3);
```

Android key code `3` is the Home action supported by the existing Appium UiAutomator2 session. `onPrepare` will remain unchanged because it runs before an Appium session exists and therefore cannot use driver commands.

After Home succeeds, the hook will log the test name and start native screen recording as it does now. Existing tests already activate their required Settings or Contacts application, so their scenario behavior will remain unchanged.

## Failure Behavior

A Home-command failure will fail test setup rather than silently running the test from an unknown screen. Existing reporting safeguards remain unchanged.

## Files

- Change `hooks/globalHooks.js` to press Home at the start of `beforeTest`.
- Update `REPORTING-WORKFLOW.md` to document the automatic home-screen reset.

No capabilities, locators, test cases, page objects, dependencies, or report behavior will change.

## Validation

Validate JavaScript syntax and confirm statically that Home key code `3` is the first awaited device command in `beforeTest`. Do not start the AVD, following the existing performance constraint.
