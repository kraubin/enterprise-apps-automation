import * as allure from 'allure-js-commons';

export class AllureHelper {

    static async attachJson(name: string, data: unknown) {
        await allure.attachment(
            name,
            JSON.stringify(data, null, 2),
            'application/json'
        );
    }

    static async attachText(name: string, text: string) {
        await allure.attachment(
            name,
            text,
            'text/plain'
        );
    }
}