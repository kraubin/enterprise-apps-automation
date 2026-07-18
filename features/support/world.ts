import { IWorldOptions, World, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, chromium, Page } from '@playwright/test';

import { Config } from '../../src/config/env';
import { HomePage } from '../../src/pages/HomePage';
import { AccountsPage } from '../../src/pages/AccountsPage';

export class CustomWorld extends World {

    browser!: Browser;
    context!: BrowserContext;
    page!: Page;

    homePage!: HomePage;
    accountsPage!: AccountsPage;

    accountName!: string;

    constructor(options: IWorldOptions) {
        super(options);
    }

    async launchBrowser(): Promise<void> {

        this.browser = await chromium.launch({
            headless: Config.headless,
        });

        this.context = await this.browser.newContext({
            storageState: 'playwright/.auth/user.json',
        });

        this.page = await this.context.newPage();

        this.homePage = new HomePage(this.page);
        this.accountsPage = new AccountsPage(this.page);
    }

    async closeBrowser(): Promise<void> {
        await this.browser.close();
    }
}

setWorldConstructor(CustomWorld);