import { ApiBaseUrls } from '../../constants/ApiBaseUrls';
import { CreateAccountRequest } from '../requests/CreateAccountRequest';
import { UpdateAccountRequest } from '../requests/UpdateAccountRequest';
import { AccountResponse } from '../responses/AccountResponse';
import { CreateAccountResponse } from '../responses/CreateAccountResponse';
import { AccountSchema } from '../schemas/AccountSchema';
import { SalesforceBaseService } from './SalesforceBaseService';
import { AllureHelper } from '../../utils/AllureHelper';
import { Logger } from '../../utils/Logger';
import { ApiException } from '../exceptions/ApiException';

export class SalesforceAccountService extends SalesforceBaseService {

    public async createAccount(
        accountPayload: CreateAccountRequest
    ): Promise<string> {

        const apiClient = await this.getApiClient();

        Logger.info(`Creating Salesforce Account: ${accountPayload.Name}`);

        await AllureHelper.attachJson(
            'Create Account Request',
            accountPayload
        );

        const response = await apiClient.post(
            `${ApiBaseUrls.SALESFORCE_DATA}/${ApiBaseUrls.SALESFORCE_API_VERSION}/sobjects/Account`,
            accountPayload
        );

        const responseBody =
            await response.json() as CreateAccountResponse;

        await AllureHelper.attachJson(
            'Create Account Response',
            responseBody
        );

        await AllureHelper.attachText(
            'Create Account Status',
            `${response.status()}`
        );

        await ApiException.throwIfFailed(
    response,
    'Create Account'
);

        Logger.info(
            `Salesforce Account created successfully. Id: ${responseBody.id}`
        );

        return responseBody.id;

    }

    public async getAccountById(
        accountId: string
    ): Promise<AccountResponse> {

        const apiClient = await this.getApiClient();

        const response = await apiClient.get(
            `${ApiBaseUrls.SALESFORCE_DATA}/${ApiBaseUrls.SALESFORCE_API_VERSION}/sobjects/Account/${accountId}`
        );

        const json = await response.json();

        const responseBody = AccountSchema.parse(json);

        await AllureHelper.attachJson(
            'Read Account Response',
            responseBody
        );

        await AllureHelper.attachText(
            'Read Account Status',
            `${response.status()}`
        );

        await ApiException.throwIfFailed(
    response,
    'Retrieve Account'
);

        Logger.info(
            `Salesforce Account retrieved successfully. Id: ${responseBody.Id}`
        );

        return responseBody;

    }

    public async updateAccount(
        accountId: string,
        accountPayload: UpdateAccountRequest
    ): Promise<void> {

        const apiClient = await this.getApiClient();

        await AllureHelper.attachJson(
            'Update Account Request',
            accountPayload
        );

        const response = await apiClient.patch(
            `${ApiBaseUrls.SALESFORCE_DATA}/${ApiBaseUrls.SALESFORCE_API_VERSION}/sobjects/Account/${accountId}`,
            accountPayload
        );

        await ApiException.throwIfFailed(
    response,
    'Update Account'
);

        await AllureHelper.attachText(
            'Update Account Status',
            `${response.status()}`
        );

        Logger.info(
            `Salesforce Account updated successfully. Id: ${accountId}`
        );

    }

    public async deleteAccount(
        accountId: string
    ): Promise<void> {

        const apiClient = await this.getApiClient();

        const response = await apiClient.delete(
            `${ApiBaseUrls.SALESFORCE_DATA}/${ApiBaseUrls.SALESFORCE_API_VERSION}/sobjects/Account/${accountId}`
        );

        await ApiException.throwIfFailed(
    response,
    'Delete Account'
);

        await AllureHelper.attachText(
            'Delete Account Status',
            `${response.status()}`
        );

        Logger.info(
            `Salesforce Account deleted successfully. Id: ${accountId}`
        );

    }

}