import contactsPage from '../pageobjects/contacts.page.js';
import { contactsData } from '../data/contacts.data.js';

describe('Google Contacts with Page Object Model', () => {
    afterEach(async () => {
        await contactsPage.discardChanges();
    });

    it('TC002 - should accept alphanumeric, numeric, and symbol contact names', async () => {
        await contactsPage.openContactEditor(contactsData.searchTerm);

        for (const value of contactsData.nameValues) {
            await contactsPage.enterName(value);
            await expect(contactsPage.nameField).toHaveValue(value);
        }
    });
});
