import { test as base, expect } from '@playwright/test';
import { SalesforceAccountService } from '../api/services/SalesforceAccountService';

type ApiFixtures = {
    accountService: SalesforceAccountService;
};

export const test = base.extend<ApiFixtures>({
    accountService: async ({}, use) => {
        await use(new SalesforceAccountService());
    }
});

export { expect };