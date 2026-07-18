import { test, expect } from '@playwright/test';
import { ApiClient } from '../../api/clients/ApiClient';
import { ApiResponseValidator } from '../../api/services/ApiResponseValidator';
import { ApiBaseUrls } from '../../constants/ApiBaseUrls';

test.describe('API Tests', () => {

    let apiClient: ApiClient;

    test.beforeEach(async () => {

        apiClient = new ApiClient();

        await apiClient.initialize(
            ApiBaseUrls.JSON_PLACEHOLDER
        );

    });

    test.afterEach(async () => {

        await apiClient.dispose();

    });

    test('Verify GET Posts API', async () => {

        const response = await apiClient.get('/posts');

        await ApiResponseValidator.verifyStatusAndSuccess(
            response,
            200
        );

        const responseBody = await response.json();

        expect(responseBody.length).toBeGreaterThan(0);

        expect(responseBody[0].id).toBe(1);

        expect(responseBody[0]).toHaveProperty('title');

        expect(responseBody[0]).toHaveProperty('body');

    });

});