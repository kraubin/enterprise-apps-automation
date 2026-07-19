import { test } from '@playwright/test';
import { AccountFactory } from '../../factories/AccountFactory';

test('Generate fake account data', async () => {
    const account = AccountFactory.create();
    console.log(account);
});