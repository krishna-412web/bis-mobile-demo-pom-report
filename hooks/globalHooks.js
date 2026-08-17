import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import allureReporter from '@wdio/allure-reporter';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reportsDirectory = path.join(projectRoot, 'reports');
const screenshotsDirectory = path.join(reportsDirectory, 'screenshots');
const videosDirectory = path.join(reportsDirectory, 'videos');
const reportDirectories = [
    screenshotsDirectory,
    videosDirectory,
    path.join(reportsDirectory, 'allure-results'),
    path.join(reportsDirectory, 'allure-report'),
];
let recordingStarted = false;

function createReportDirectories () {
    for (const directory of reportDirectories) {
        fs.mkdirSync(directory, { recursive: true });
    }
}

function safeFilename (title) {
    return title
        .replace(/[<>:"/\\|?*\u0000-\u001F]/g, '_')
        .replace(/\s+/g, '_')
        .replace(/_+/g, '_')
        .replace(/[. ]+$/g, '')
        .slice(0, 120) || 'unnamed_test';
}

function logReportingError (operation, error) {
    console.error(`[Reporting] ${operation} failed: ${error.message}`);
}

export function onPrepare () {
    fs.rmSync(reportsDirectory, { recursive: true, force: true });
    createReportDirectories();
    console.log('[Reporting] Previous report artifacts cleared.');
}

export function before () {
    createReportDirectories();
    console.log('[Reporting] Report directories ready.');
}

export async function beforeTest (test, context) {
    recordingStarted = false;
    console.log(`[Test] START: ${test.title}`);

    try {
        await browser.startRecordingScreen();
        recordingStarted = true;
    } catch (error) {
        logReportingError('Starting screen recording', error);
    }
}

export async function afterTest (test, context, result) {
    const filename = safeFilename(test.title);
    let screenshot;
    let video;

    try {
        screenshot = Buffer.from(await browser.takeScreenshot(), 'base64');
    } catch (error) {
        logReportingError('Capturing screenshot', error);
    }

    if (recordingStarted) {
        try {
            video = Buffer.from(await browser.stopRecordingScreen(), 'base64');
        } catch (error) {
            logReportingError('Stopping screen recording', error);
        } finally {
            recordingStarted = false;
        }
    }

    if (screenshot) {
        try {
            fs.writeFileSync(path.join(screenshotsDirectory, `${filename}.png`), screenshot);
        } catch (error) {
            logReportingError('Saving screenshot', error);
        }

        try {
            allureReporter.addAttachment(`${test.title} screenshot`, screenshot, 'image/png');
        } catch (error) {
            logReportingError('Attaching screenshot to Allure', error);
        }
    }

    if (video) {
        try {
            fs.writeFileSync(path.join(videosDirectory, `${filename}.mp4`), video);
        } catch (error) {
            logReportingError('Saving video', error);
        }

        try {
            allureReporter.addAttachment(`${test.title} video`, video, 'video/mp4');
        } catch (error) {
            logReportingError('Attaching video to Allure', error);
        }
    }

    console.log(`[Test] ${result.passed ? 'PASS' : 'FAIL'}: ${test.title}`);
}

export function after () {
    console.log('[Reporting] Test suite reporting complete.');
}
