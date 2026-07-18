import { test as setup } from '@playwright/test';
import { Config } from '../../config/env';
import { LoginPage } from '../../pages/LoginPage';

setup('authenticate', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate(Config.baseUrl);

    await loginPage.login(
        Config.username,
        Config.password
    );

    await page.pause();

    await page.waitForURL('**/lightning/**', {
        timeout: 120000,
    });

    await page.context().storageState({
        path: 'playwright/.auth/user.json',
    });
});