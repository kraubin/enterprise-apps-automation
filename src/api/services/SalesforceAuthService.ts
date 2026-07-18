import dotenv from 'dotenv';
import { request } from '@playwright/test';

dotenv.config();

export class SalesforceAuthService {

    public static async getAccessToken(): Promise<{
        accessToken: string;
        instanceUrl: string;
    }> {

        if (!process.env.SF_LOGIN_URL) {
            throw new Error('SF_LOGIN_URL is missing from .env');
        }

        const requestContext = await request.newContext();

        const response = await requestContext.post(
            `${process.env.SF_LOGIN_URL}/services/oauth2/token`,
            {
                    form: {
        grant_type: 'client_credentials',
        client_id: process.env.SF_CLIENT_ID!,
        client_secret: process.env.SF_CLIENT_SECRET!
}
            }
        );

        if (!response.ok()) {

            const error = await response.text();

            await requestContext.dispose();

            throw new Error(
                `Salesforce Authentication Failed\n\n${error}`
            );

        }

        const responseBody = await response.json();


        await requestContext.dispose();

        return {
    accessToken: responseBody.access_token,
    instanceUrl: responseBody.instance_url ?? process.env.SF_LOGIN_URL!
};

    }

}