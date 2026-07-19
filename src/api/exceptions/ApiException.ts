import { APIResponse } from '@playwright/test';
import { Logger } from '../../utils/Logger';

export class ApiException {

    public static async throwIfFailed(
        response: APIResponse,
        operation: string
    ): Promise<void> {

        if (response.ok()) {
            return;
        }

        let responseBody: string;

        try {
            responseBody = await response.text();
        } catch {
            responseBody = 'Unable to read response body.';
        }

        Logger.error(
            `${operation} failed. Status: ${response.status()}, Response: ${responseBody}`
        );

        throw new Error(
            `${operation} failed. Status: ${response.status()}, Response: ${responseBody}`
        );
    }
}