export default class Page {
    async openApp (appId) {
        await driver.activateApp(appId);
    }
}
