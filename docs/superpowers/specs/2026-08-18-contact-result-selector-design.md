# Contact Result Selector Fix Design

## Reported Problem

The Contacts test searches for `jk123`, then waits for the Edit button even when the search screen shows no contact result. The captured screenshot confirms the test remains in the search input screen.

## Root Cause

`contactNamed(name)` selects any element whose text equals the search term. After `searchField.setValue('jk123')`, the search input itself has that text, so `waitForExist` incorrectly reports that a contact exists. Clicking the input does not open a contact, and the subsequent Edit-button wait times out.

## Change

Update only `contactNamed(name)` in `test/pageobjects/contacts.page.js` to require an Android `TextView`:

```js
android=new UiSelector().text("${name}").className("android.widget.TextView")
```

This excludes the editable search field. A displayed contact name can enter the existing-contact branch; no matching contact result lets the existing five-second wait return false and enter the create-contact branch.

## Scope

Do not change the Edit locator, create-contact locator, branching logic, spec, data, hooks, capabilities, or reporting. The Edit locator has not yet been disproven because the failed run never opened a contact-details screen.

## Validation

Validate JavaScript syntax and confirm the dynamic result selector contains both the exact contact text and `android.widget.TextView`. Do not start the AVD.
