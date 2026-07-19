import { faker } from '@faker-js/faker';

export class AccountFactory {

    static create() {
        return {
            name: faker.company.name(),
            phone: faker.phone.number(),
            website: faker.internet.url(),
            description: faker.company.catchPhrase()
        };
    }

}