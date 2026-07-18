import { Page, Locator } from '@playwright/test';
import { Logger } from '../utils/Logger';

export class BasePage {

    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate(url: string): Promise<void> {

        Logger.info(`Navigating to: ${url}`);

        await this.page.goto(url);

    }

    async click(
        locator: Locator,
        elementName = 'Element'
    ): Promise<void> {

        Logger.info(`Clicking: ${elementName}`);

        await locator.click();

    }

    async fill(
        locator: Locator,
        value: string,
        elementName = 'Element'
    ): Promise<void> {

        Logger.info(
            `Entering '${value}' into ${elementName}`
        );

        await locator.fill(value);

    }

    async getText(locator: Locator): Promise<string | null> {

        return locator.textContent();

    }

    async isVisible(
        locator: Locator,
        elementName = 'Element'
    ): Promise<boolean> {

        try {

            Logger.info(
                `Checking visibility of ${elementName}`
            );

            await locator.waitFor({
                state: 'visible',
                timeout: 10000
            });

            Logger.info(
                `${elementName} is visible`
            );

            return true;

        } catch {

            Logger.warn(
                `${elementName} is not visible`
            );

            return false;

        }

    }

    async waitForVisible(
        locator: Locator,
        elementName = 'Element'
    ): Promise<void> {

        Logger.info(
            `Waiting for ${elementName}`
        );

        await locator.waitFor({
            state: 'visible'
        });

        Logger.info(
            `${elementName} is visible`
        );

    }

}