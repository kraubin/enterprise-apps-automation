import { test, expect } from '@playwright/test';
import { SalesforceAuthService } from '../../api/services/SalesforceAuthService';
import { SalesforceAccountService } from '../../api/services/SalesforceAccountService';
import { AccountResponse } from '../../api/responses/AccountResponse';
import * as allure from 'allure-js-commons';

test('Verify Salesforce Account CRUD Operations', async () => {

     await allure.owner('Raubin Kumar');
    await allure.severity('critical');
    await allure.epic('Salesforce API');
    await allure.feature('Account Management');
    await allure.story('Account CRUD Operations');

    // Verify authentication
    const auth = await SalesforceAuthService.getAccessToken();

    expect(auth.accessToken).toBeTruthy();
    expect(auth.instanceUrl).toBeTruthy();

    const accountService = new SalesforceAccountService();

    let accountId: string;
    let account: AccountResponse;
    let updatedAccount: AccountResponse;

    await test.step('Create Account', async () => {

        accountId = await accountService.createAccount({
            Name: `Playwright Account ${Date.now()}`
        });

        expect(accountId).toBeTruthy();

        console.log(`✅ CREATE completed. Account Id: ${accountId}`);

    });

    await test.step('Read Account', async () => {

        account = await accountService.getAccountById(accountId);

        expect(account.Id).toBe(accountId);
        expect(account.Name).toContain('Playwright Account');
        expect(account.OwnerId).toBeTruthy();
        expect(account.CreatedDate).toBeTruthy();

        console.log('✅ READ completed.');
        console.log(account);

    });

    await test.step('Update Account', async () => {

        await accountService.updateAccount(accountId, {
            Name: `Updated Playwright Account ${Date.now()}`
        });

        console.log('✅ UPDATE completed.');

    });

    await test.step('Verify Updated Account', async () => {

        updatedAccount = await accountService.getAccountById(accountId);

        expect(updatedAccount.Id).toBe(accountId);
        expect(updatedAccount.Name).toContain('Updated Playwright Account');

        console.log('✅ VERIFY UPDATE completed.');
        console.log(updatedAccount);

    });

    await test.step('Delete Account', async () => {

        await accountService.deleteAccount(accountId);

        console.log('✅ DELETE completed.');

    });

});