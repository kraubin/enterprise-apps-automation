import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { CustomWorld } from '../support/world';
import { TestData } from '../../src/utils/TestData';

Given(
    'I am logged into Salesforce',
    async function (this: CustomWorld) {

        expect(
            await this.homePage.isHomePageDisplayed()
        ).toBe(true);

    }
);

When(
    'I open the Accounts page',
    async function (this: CustomWorld) {

        await this.accountsPage.openAccounts();

        await this.accountsPage.waitForAccountsPage();

    }
);

When(
    'I create a new Account',
    async function (this: CustomWorld) {

        this.accountName = TestData.getUniqueAccountName();

        await this.accountsPage.createAccount(
            this.accountName
        );
    }
);

Then(
    'the Account should be created successfully',
    async function (this: CustomWorld) {

        expect(
            await this.accountsPage.isAccountCreated(
                this.accountName
            )
        ).toBe(true);
    }
);

When(
    'I create a new Account {string}',
    async function (
        this: CustomWorld,
        accountName: string
    ) {

        this.accountName = accountName;

        await this.accountsPage.createAccount(
            this.accountName
        );

    }
);

Then(
    'the Account {string} should be created successfully',
    async function (
        this: CustomWorld,
        accountName: string
    ) {

        expect(
            await this.accountsPage.isAccountCreated(
                accountName
            )
        ).toBe(true);

    }

);