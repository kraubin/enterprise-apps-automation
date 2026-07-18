import { test, expect } from '@playwright/test';
import { Config } from '../../config/env';
import { HomePage } from '../../pages/HomePage';
import { AccountsPage } from '../../pages/AccountsPage';
import { TestData } from '../../utils/TestData';

test('Check authentication', async ({ page }) => {

    const accountName = TestData.getUniqueAccountName();

    const homePage = new HomePage(page);
    const accountsPage = new AccountsPage(page);

    await page.goto(Config.baseUrl);

    expect(await homePage.isHomePageDisplayed()).toBe(true);

    await accountsPage.openAccounts();
    await accountsPage.waitForAccountsPage();

    await accountsPage.createAccount(accountName);

    expect(await accountsPage.isAccountCreated(accountName)).toBe(true);

    
});