import { ApiClient } from '../clients/ApiClient';
import { SalesforceAuthService } from './SalesforceAuthService';

export class SalesforceBaseService {

    protected async getApiClient(): Promise<ApiClient> {

        const auth = await SalesforceAuthService.getAccessToken();

        const apiClient = new ApiClient();

        await apiClient.initialize(auth.instanceUrl, {
            Authorization: `Bearer ${auth.accessToken}`
        });

        return apiClient;

    }

}