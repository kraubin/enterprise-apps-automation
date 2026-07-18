import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { CustomWorld } from '../support/world';
import { AccountsData } from '../../src/test-data/accounts/AccountsData';

When(
    'I create an Account from JSON',
    async function (this: CustomWorld) {

        const account = AccountsData.getAllAccounts()[0];

        this.accountName = account.accountName;

        await this.accountsPage.createAccount(
            this.accountName
        );

    }
);

Then(
    'the Account from JSON should be created successfully',
    async function (this: CustomWorld) {

        expect(
            await this.accountsPage.isAccountCreated(
                this.accountName
            )
        ).toBe(true);

    }
);