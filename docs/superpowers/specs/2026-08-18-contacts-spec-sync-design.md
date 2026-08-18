# Contacts Spec Synchronization Design

## Goal

Synchronize the Contacts value-verification behavior from `D:\bis-mobile-demo\test\specs\contacts.e2e.js` into the Page Object Model project at `D:\bis-mobile-demo-pom-report`.

## Existing Coverage

The target already contains the source flow for activating Contacts, searching for `jk123`, opening an existing contact or creating one, entering alphanumeric/numeric/symbol values, and discarding unsaved changes. These steps are correctly separated among the target spec, page object, and data module.

The remaining difference is the assertion. The source uses WebdriverIO's asynchronous `toHaveValue` element matcher, while the target reads the value once with `getValue` and performs an immediate equality assertion.

## Change

- Update `ContactsPage.enterName` in `test/pageobjects/contacts.page.js` to clear and set the name without returning an immediate value.
- Update `test/specs/contacts.e2e.js` to call `enterName` and then use `await expect(contactsPage.nameField).toHaveValue(value)`.

This preserves the POM boundary while matching the source test's retrying assertion behavior.

## Scope

Do not copy locators or UI actions into the target spec. Do not change test data, corrected `id=` selectors, capabilities, hooks, reports, or dependencies.

## Validation

Validate both changed JavaScript files and confirm the target uses `toHaveValue` for every value in `contactsData.nameValues`. Do not start the AVD.
