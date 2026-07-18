import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

    readonly homeLink: Locator;

constructor(page: Page) {
    super(page);

    this.homeLink = page.getByRole('link', {
        name: 'Home',
        exact: true,
    });
}
    async isHomePageDisplayed(): Promise<boolean> {
        return this.isVisible(this.homeLink);
    }
}