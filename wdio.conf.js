import {
    onPrepare,
    before,
    after,
    beforeTest,
    afterTest,
} from './hooks/globalHooks.js';

export const config = {
    runner: 'local',
    specs: ['./test/specs/**/*.js'],
    suites: {
        settings: ['./test/specs/settings.e2e.js'],
        contacts: ['./test/specs/contacts.e2e.js'],
    },
    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': 'Pixel_4_3',
        'appium:appPackage': 'com.android.settings',
        'appium:appActivity': '.Settings',
        'appium:noReset': true,
        'appium:autoGrantPermissions': true,
        'appium:newCommandTimeout': 240,
    }],
    logLevel: 'info',
    address: '127.0.0.1',
    port: 4723,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: [['appium', {
        args: {
            address: '127.0.0.1',
            port: 4723,
        },
    }]],
    framework: 'mocha',
    reporters: [
        'spec',
        ['allure', {
            outputDir: './reports/allure-results',
            disableWebdriverStepsReporting: false,
            disableWebdriverScreenshotsReporting: true,
        }],
    ],
    waitforTimeout: 10000,
    mochaOpts: {
        ui: 'bdd',
        timeout: 120000,
    },
    onPrepare,
    before,
    after,
    beforeTest,
    afterTest,
}
