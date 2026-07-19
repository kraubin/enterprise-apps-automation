import { test, expect } from '../../fixtures/api-fixtures';
import { SalesforceAuthService } from '../../api/services/SalesforceAuthService';
import { SalesforceAccountService } from '../../api/services/SalesforceAccountService';
import { AccountResponse } from '../../api/responses/AccountResponse';
import { AccountFactory } from '../../factories/AccountFactory';
import * as allure from 'allure-js-commons';

test(
    'Verify Salesforce Account CRUD Operations',
    async ({ accountService }) => {

    await allure.owner('Raubin Kumar');
    await allure.severity('critical');
    await allure.epic('Salesforce API');
    await allure.feature('Account Management');
    await allure.story('Account CRUD Operations');

    // Verify authentication
    const auth = await SalesforceAuthService.getAccessToken();

    expect(auth.accessToken).toBeTruthy();
    expect(auth.instanceUrl).toBeTruthy();

    let accountId: string;
    let account: AccountResponse;
    let updatedAccount: AccountResponse;

    const accountData = AccountFactory.create();

    await test.step('Create Account', async () => {

        accountId = await accountService.createAccount({
            Name: accountData.name,
            Phone: accountData.phone,
            Website: accountData.website,
            Description: accountData.description
        });

        expect(accountId).toBeTruthy();

        console.log(`✅ CREATE completed. Account Id: ${accountId}`);

    });

    await test.step('Read Account', async () => {

        account = await accountService.getAccountById(accountId);

        expect(account.Id).toBe(accountId);
        expect(account.Name).toBe(accountData.name);
        expect(account.Phone).toBe(accountData.phone);
        expect(account.Website).toBe(accountData.website);
        expect(account.Description).toBe(accountData.description);
        expect(account.OwnerId).toBeTruthy();
        expect(account.CreatedDate).toBeTruthy();

        console.log('✅ READ completed.');
        console.log(account);

    });

    await test.step('Update Account', async () => {

        const updatedAccountData = AccountFactory.create();

        await accountService.updateAccount(accountId, {
            Name: `Updated ${updatedAccountData.name}`,
            Phone: updatedAccountData.phone,
            Website: updatedAccountData.website,
            Description: updatedAccountData.description
        });

        console.log('✅ UPDATE completed.');

    });

    await test.step('Verify Updated Account', async () => {

        updatedAccount = await accountService.getAccountById(accountId);

        expect(updatedAccount.Id).toBe(accountId);
        expect(updatedAccount.Name).toContain('Updated');
        expect(updatedAccount.OwnerId).toBeTruthy();

        console.log('✅ VERIFY UPDATE completed.');
        console.log(updatedAccount);

    });

    await test.step('Delete Account', async () => {

        await accountService.deleteAccount(accountId);

        console.log('✅ DELETE completed.');

    });

});