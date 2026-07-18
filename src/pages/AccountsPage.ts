import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/Logger';

export class AccountsPage extends BasePage {

    readonly accountsLink: Locator;
    readonly accountsHeading: Locator;
    readonly newButton: Locator;
    readonly accountNameTextBox: Locator;
    readonly saveButton: Locator;
    readonly accountNameHeading: Locator;

    constructor(page: Page) {
        super(page);

        this.accountsLink = page.getByRole('link', {
            name: 'Accounts',
            exact: true,
        });

        this.accountsHeading = page.getByRole('heading', {
            name: 'Accounts',
            exact: true,
        });

        this.newButton = page.getByRole('button', {
            name: 'New',
            exact: true,
        });

        this.accountNameTextBox = page.getByRole('textbox', {
            name: 'Account Name',
        });

        this.saveButton = page.getByRole('button', {
            name: 'Save',
            exact: true,
        });

        this.accountNameHeading = page
            .locator('lightning-formatted-text')
            .filter({
                hasText: 'Playwright Automation Account'
            });
    }

    async openAccounts(): Promise<void> {

        Logger.info('Opening Accounts page...');

        await this.click(this.accountsLink);

        Logger.info('Accounts page opened successfully.');
    }

    async waitForAccountsPage(): Promise<void> {

        Logger.info('Waiting for Accounts page to load...');

        await this.page.waitForURL('**/lightning/o/Account/**');
        await this.waitForVisible(this.accountsHeading);

        Logger.info('Accounts page loaded successfully.');
    }

    async clickNew(): Promise<void> {

        Logger.info('Clicking New button...');

        await this.click(this.newButton);
    }

    async enterAccountName(accountName: string): Promise<void> {

        Logger.info(`Entering Account Name: ${accountName}`);

        await this.fill(this.accountNameTextBox, accountName);
    }

    async clickSave(): Promise<void> {

        Logger.info('Clicking Save button...');

        await this.click(this.saveButton);
    }

    async createAccount(accountName: string): Promise<void> {

        Logger.info(`Creating Account: ${accountName}`);

        await this.clickNew();
        await this.enterAccountName(accountName);
        await this.clickSave();

        Logger.info(`Account '${accountName}' created successfully.`);
    }

    async isAccountCreated(accountName: string): Promise<boolean> {

        Logger.info(`Verifying Account: ${accountName}`);

        const accountNameHeading = this.page
            .locator('lightning-formatted-text')
            .filter({
                hasText: accountName
            });

        await accountNameHeading.waitFor({
            state: 'visible'
        });

        const isCreated = await accountNameHeading.isVisible();

        if (isCreated) {
            Logger.info(`Account '${accountName}' verification successful.`);
        } else {
            Logger.error(`Account '${accountName}' verification failed.`);
        }

        return isCreated;
    }

}