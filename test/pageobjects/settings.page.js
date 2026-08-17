import Page from './page.js';

class SettingsPage extends Page {
    get searchButton () {
        return $('id=com.android.settings:id/search_action_bar_title');
    }

    get searchField () {
        return $('id=android:id/search_src_text');
    }

    resultContaining (text) {
        return $(`android=new UiSelector().textContains("${text}")`);
    }

    async searchFor (term, expectedResult) {
        await this.openApp('com.android.settings');
        await this.searchButton.waitForDisplayed();
        await this.searchButton.waitForEnabled();
        await this.searchButton.click();
        await this.searchField.waitForDisplayed();
        await this.searchField.waitForEnabled();
        await this.searchField.setValue(term);

        const result = await this.resultContaining(expectedResult);
        await result.waitForDisplayed();
        await result.waitForEnabled();
        return await result.getText();
    }
}

export default new SettingsPage();
