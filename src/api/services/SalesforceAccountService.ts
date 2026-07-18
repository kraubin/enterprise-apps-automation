import { ApiClient } from '../clients/ApiClient';
import { SalesforceAuthService } from './SalesforceAuthService';
import { ApiBaseUrls } from '../../constants/ApiBaseUrls';
import { CreateAccountResponse } from '../responses/CreateAccountResponse';
import { CreateAccountRequest } from '../requests/CreateAccountRequest';
import { AccountResponse } from '../responses/AccountResponse';
import { UpdateAccountRequest } from '../requests/UpdateAccountRequest';
import { SalesforceBaseService } from './SalesforceBaseService';

export class SalesforceAccountService extends SalesforceBaseService {

   public async createAccount(
    accountPayload: CreateAccountRequest
): Promise<string> {

    const apiClient = await this.getApiClient();

   const response = await apiClient.post(
    `${ApiBaseUrls.SALESFORCE_DATA}/${ApiBaseUrls.SALESFORCE_API_VERSION}/sobjects/Account`,
    accountPayload
);

const responseBody =
    await response.json() as CreateAccountResponse;

if (!response.ok()) {
    throw new Error(
        `Failed to create Account. Status: ${response.status()}, Response: ${JSON.stringify(responseBody)}`
    );
}

return responseBody.id;
}

public async getAccountById(
    accountId: string
): Promise<AccountResponse>  {

    const apiClient = await this.getApiClient();

    const response = await apiClient.get(
        `${ApiBaseUrls.SALESFORCE_DATA}/${ApiBaseUrls.SALESFORCE_API_VERSION}/sobjects/Account/${accountId}`
    );

    const responseBody =
    await response.json() as AccountResponse;

    if (!response.ok()) {
        throw new Error(
            `Failed to get Account. Status: ${response.status()}, Response: ${JSON.stringify(responseBody)}`
        );
    }

    
    return responseBody;
}

public async updateAccount(
    accountId: string,
    accountPayload: UpdateAccountRequest
): Promise<void> {

    const apiClient = await this.getApiClient();

    const response = await apiClient.patch(
        `${ApiBaseUrls.SALESFORCE_DATA}/${ApiBaseUrls.SALESFORCE_API_VERSION}/sobjects/Account/${accountId}`,
        accountPayload
    );

    if (!response.ok()) {

        const responseBody = await response.text();

        throw new Error(
            `Failed to update Account. Status: ${response.status()}, Response: ${responseBody}`
        );

    }

}

public async deleteAccount(
    accountId: string
): Promise<void> {

    const apiClient = await this.getApiClient();

    const response = await apiClient.delete(
        `${ApiBaseUrls.SALESFORCE_DATA}/${ApiBaseUrls.SALESFORCE_API_VERSION}/sobjects/Account/${accountId}`
    );

    if (!response.ok()) {

        const responseBody = await response.text();

        throw new Error(
            `Failed to delete Account. Status: ${response.status()}, Response: ${responseBody}`
        );

    }

}
}