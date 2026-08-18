import Page from './page.js';

class ContactsPage extends Page {
    get searchButton () {
        return $('id=com.android.contacts:id/menu_search');
    }

    get searchField () {
        return $('id=com.android.contacts:id/search_view');
    }

    get editButton () {
        return $('id=com.android.contacts:id/menu_edit');
    }

    get createContactButton () {
        return $('id=com.android.contacts:id/add_account_button');
    }

    get nameField () {
        return $('id=com.android.contacts:id/first_name');
    }

    get discardButton () {
        return $('android=new UiSelector().text("Discard")');
    }

    contactNamed (name) {
        return $(`android=new UiSelector().text("${name}").className("android.widget.TextView")`);
    }

    async openContactEditor (searchTerm) {
        await this.openApp('com.android.contacts');
        await this.searchButton.waitForDisplayed();
        await this.searchButton.waitForEnabled();
        await this.searchButton.click();
        await this.searchField.waitForDisplayed();
        await this.searchField.waitForEnabled();
        await this.searchField.setValue(searchTerm);

        const contact = await this.contactNamed(searchTerm);
        const contactExists = await contact.waitForExist({ timeout: 5000 }).then(() => true, () => false);

        if (contactExists) {
            await contact.click();
            await this.editButton.waitForDisplayed();
            await this.editButton.waitForEnabled();
            await this.editButton.click();
        } else {
            await driver.back();
            await this.createContactButton.waitForDisplayed();
            await this.createContactButton.waitForEnabled();
            await this.createContactButton.click();
        }

        await this.nameField.waitForDisplayed();
        await this.nameField.waitForEnabled();
    }

    async enterName (value) {
        await this.nameField.clearValue();
        await this.nameField.setValue(value);
    }

    async discardChanges () {
        await driver.back();

        if (await this.discardButton.isExisting()) {
            await this.discardButton.click();
        }
    }
}

export default new ContactsPage();
