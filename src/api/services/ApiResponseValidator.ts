import { APIResponse, expect } from '@playwright/test';

export class ApiResponseValidator {

    public static async verifyStatus(
        response: APIResponse,
        expectedStatus: number
    ): Promise<void> {

        expect(
            response.status(),
            `Expected status code ${expectedStatus} but received ${response.status()}`
        ).toBe(expectedStatus);

    }

    public static async verifySuccess(
        response: APIResponse
    ): Promise<void> {

        expect(
            response.ok(),
            'Expected API request to succeed.'
        ).toBeTruthy();

    }

    public static async verifyStatusAndSuccess(
        response: APIResponse,
        expectedStatus: number
    ): Promise<void> {

        await this.verifyStatus(
            response,
            expectedStatus
        );

        await this.verifySuccess(
            response
        );

    }

}