import { test, expect } from '@playwright/test';
import { Config } from '../../config/env';
import { HomePage } from '../../pages/HomePage';
import { AccountsPage } from '../../pages/AccountsPage';
import { TestData } from '../../utils/TestData';
import * as allure from 'allure-js-commons';

test('Check authentication', async ({ page }) => {

    await allure.owner('Raubin Kumar');
    await allure.severity('critical');
    await allure.epic('Salesforce UI');
    await allure.feature('Account Management');
    await allure.story('Create Account');

    const accountName = TestData.getUniqueAccountName();

    const homePage = new HomePage(page);
    const accountsPage = new AccountsPage(page);

    await test.step('Open Salesforce Home Page', async () => {
    await page.goto(Config.baseUrl);
    expect(await homePage.isHomePageDisplayed()).toBe(true);
});

    await test.step('Open Accounts Page', async () => {
    await accountsPage.openAccounts();
    await accountsPage.waitForAccountsPage();
});

    await test.step('Create New Account', async () => {
    await accountsPage.createAccount(accountName);
});

await test.step('Verify Account Creation', async () => {
    expect(await accountsPage.isAccountCreated(accountName)).toBe(true);
});

    
});