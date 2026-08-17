import settingsPage from '../pageobjects/settings.page.js';
import { settingsData } from '../data/settings.data.js';

describe('Android Settings with Page Object Model', () => {
    it('TC001 - should return Wi-Fi through Settings search @smoke', async () => {
        const resultText = await settingsPage.searchFor(
            settingsData.searchTerm,
            settingsData.expectedResult
        );

        expect(resultText).toContain(settingsData.expectedResult);
    });
});
