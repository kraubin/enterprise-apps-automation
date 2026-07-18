import {
    APIRequestContext,
    APIResponse,
    request
} from '@playwright/test';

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

        return await this.requestContext.get(endpoint, {
            headers
        });

    }

    public async post(
        endpoint: string,
        data?: unknown,
        headers?: Record<string, string>
    ): Promise<APIResponse> {

        return await this.requestContext.post(endpoint, {
            data,
            headers
        });

    }

    public async put(
        endpoint: string,
        data?: unknown,
        headers?: Record<string, string>
    ): Promise<APIResponse> {

        return await this.requestContext.put(endpoint, {
            data,
            headers
        });

    }

    public async patch(
    endpoint: string,
    data?: unknown,
    headers?: Record<string, string>
): Promise<APIResponse> {

    return await this.requestContext.patch(endpoint, {
        data,
        headers
    });

}

    public async delete(
        endpoint: string,
        headers?: Record<string, string>
    ): Promise<APIResponse> {

        return await this.requestContext.delete(endpoint, {
            headers
        });

    }

    public async dispose(): Promise<void> {

        await this.requestContext.dispose();

    }

}