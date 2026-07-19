import * as allure from 'allure-js-commons';
import { Logger } from '../../utils/Logger';

export class ApiLogger {

    public static async logRequest(
        method: string,
        endpoint: string,
        body?: unknown
    ): Promise<void> {

        Logger.info(`${method} ${endpoint}`);

        if (body !== undefined) {

            const maskedBody = this.maskSensitiveData(body);

            const requestBody = JSON.stringify(
                maskedBody,
                null,
                2
            );

            Logger.debug(requestBody);

            await allure.attachment(
                `${method} Request`,
                requestBody,
                'application/json'
            );
        }
    }

    public static async logResponse(
        method: string,
        endpoint: string,
        status: number,
        duration: number,
        body?: unknown
    ): Promise<void> {

        Logger.info(
            `${method} ${endpoint} -> ${status} (${duration} ms)`
        );

        await allure.attachment(
            `${method} Status`,
            status.toString(),
            'text/plain'
        );

        await allure.attachment(
            `${method} Duration`,
            `${duration} ms`,
            'text/plain'
        );

        if (body !== undefined) {

            const maskedBody = this.maskSensitiveData(body);

            const responseBody =
                typeof maskedBody === 'string'
                    ? maskedBody
                    : JSON.stringify(maskedBody, null, 2);

            Logger.debug(responseBody);

            await allure.attachment(
                `${method} Response`,
                responseBody,
                'application/json'
            );
        }
    }

    public static async logError(
        method: string,
        endpoint: string,
        error: unknown
    ): Promise<void> {

        const message =
            error instanceof Error
                ? error.message
                : String(error);

        Logger.error(`${method} ${endpoint}`);
        Logger.error(message);

        await allure.attachment(
            `${method} Error`,
            message,
            'text/plain'
        );
    }

    private static maskSensitiveData(data: unknown): unknown {

        if (data === null || data === undefined) {
            return data;
        }

        if (typeof data !== 'object') {
            return data;
        }

        return JSON.parse(
            JSON.stringify(data, (key, value) => {

                const sensitiveKeys = [
                    'authorization',
                    'access_token',
                    'refresh_token',
                    'token',
                    'client_secret',
                    'password',
                    'secret',
                    'api_key',
                    'apikey'
                ];

                if (
                    key &&
                    sensitiveKeys.includes(key.toLowerCase())
                ) {
                    return '********';
                }

                return value;
            })
        );
    }

}