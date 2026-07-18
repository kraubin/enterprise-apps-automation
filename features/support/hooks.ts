import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
setDefaultTimeout(60 * 1000);
import { Logger } from '../../src/utils/Logger';
import { Config } from '../../src/config/env';
import { CustomWorld } from './world';
import { Status } from '@cucumber/cucumber';

Before(async function (this: CustomWorld) {

    Logger.info('Launching browser...');

    await this.launchBrowser();

    Logger.info('Navigating to Salesforce...');

    await this.page.goto(Config.baseUrl);

    Logger.info('Salesforce application opened.');

});

After(async function (this: CustomWorld, scenario) {

    if (scenario.result?.status === Status.FAILED) {

        const screenshotPath =
            `test-results/screenshots/${Date.now()}.png`;

        await this.page.screenshot({
            path: screenshotPath,
            fullPage: true
        });

        Logger.error(
            `Screenshot captured: ${screenshotPath}`
        );
    }

    Logger.info('Closing browser...');

    await this.closeBrowser();

    Logger.info('Browser closed.');

});