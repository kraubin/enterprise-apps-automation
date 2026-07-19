import { test as setup, expect } from '@playwright/test';
import { Config } from '../../config/env';
import { LoginPage } from '../../pages/LoginPage';

setup('authenticate', async ({ page }) => {

    const loginPage = new LoginPage(page);

    // Login through the Salesforce login URL
    await loginPage.navigate(Config.baseUrl);

    await loginPage.login(
        Config.username,
        Config.password
    );

    await page.pause();

    // // Detect interactive verification
    // if (await page
    //     .getByRole('heading', { name: 'Verify Your Identity' })
    //     .isVisible()) {

    //     throw new Error(
    //         'Salesforce requested identity verification. Complete verification or use an automation account that can authenticate without this interactive step.'
    //     );
    // }

    await expect(page).toHaveURL(/lightning/, {
        timeout: 120000,
    });

    await page.context().storageState({
        path: 'playwright/.auth/user.json',
    });

});