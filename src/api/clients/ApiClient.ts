import {
    APIRequestContext,
    APIResponse,
    request
} from '@playwright/test';

import { ApiLogger } from '../logging/ApiLogger';

export class ApiClient {

    private requestContext!: APIRequestContext;

    public async initialize(
        baseURL: string,
        headers?: Record<string, string>
    ): Promise<void> {

        this.requestContext = await request.newContext({
            baseURL,
            extraHTTPHeaders: headers
        });

    }

    public async get(
        endpoint: string,
        headers?: Record<string, string>
    ): Promise<APIResponse> {

        await ApiLogger.logRequest('GET', endpoint);

        const start = Date.now();

        const response = await this.requestContext.get(endpoint, {
            headers
        });

        const duration = Date.now() - start;

        const responseBody = await this.getResponseBody(response);

        await ApiLogger.logResponse(
            'GET',
            endpoint,
            response.status(),
            duration,
            responseBody
        );

        return response;
    }

    public async post(
        endpoint: string,
        data?: unknown,
        headers?: Record<string, string>
    ): Promise<APIResponse> {

        await ApiLogger.logRequest(
            'POST',
            endpoint,
            data
        );

        const start = Date.now();

        const response = await this.requestContext.post(endpoint, {
            data,
            headers
        });

        const duration = Date.now() - start;

        const responseBody = await this.getResponseBody(response);

        await ApiLogger.logResponse(
            'POST',
            endpoint,
            response.status(),
            duration,
            responseBody
        );

        return response;
    }

    public async put(
        endpoint: string,
        data?: unknown,
        headers?: Record<string, string>
    ): Promise<APIResponse> {

        await ApiLogger.logRequest(
            'PUT',
            endpoint,
            data
        );

        const start = Date.now();

        const response = await this.requestContext.put(endpoint, {
            data,
            headers
        });

        const duration = Date.now() - start;

        const responseBody = await this.getResponseBody(response);

        await ApiLogger.logResponse(
            'PUT',
            endpoint,
            response.status(),
            duration,
            responseBody
        );

        return response;
    }

    public async patch(
        endpoint: string,
        data?: unknown,
        headers?: Record<string, string>
    ): Promise<APIResponse> {

        await ApiLogger.logRequest(
            'PATCH',
            endpoint,
            data
        );

        const start = Date.now();

        const response = await this.requestContext.patch(endpoint, {
            data,
            headers
        });

        const duration = Date.now() - start;

        const responseBody = await this.getResponseBody(response);

        await ApiLogger.logResponse(
            'PATCH',
            endpoint,
            response.status(),
            duration,
            responseBody
        );

        return response;
    }

    public async delete(
        endpoint: string,
        headers?: Record<string, string>
    ): Promise<APIResponse> {

        await ApiLogger.logRequest(
            'DELETE',
            endpoint
        );

        const start = Date.now();

        const response = await this.requestContext.delete(endpoint, {
            headers
        });

        const duration = Date.now() - start;

        const responseBody = await this.getResponseBody(response);

        await ApiLogger.logResponse(
            'DELETE',
            endpoint,
            response.status(),
            duration,
            responseBody
        );

        return response;
    }

    private async getResponseBody(
        response: APIResponse
    ): Promise<unknown> {

        try {
            return await response.json();
        } catch {
            return await response.text();
        }

    }

    public async dispose(): Promise<void> {

        await this.requestContext.dispose();

    }

}