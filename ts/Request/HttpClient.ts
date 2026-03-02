import axios, { AxiosResponse, Method } from 'axios';
import { Request } from './Request';

/**
 * HttpClient
 *
 * Responsible for sending requests to the API.
 */
export class HttpClient {
    /**
     * Send a request to the API.
     *
     * @param request the request object.
     * @returns Promise with the API response.
     */
    public async send(request: Request): Promise<any> {
        const method = request.getMethod() as Method;
        const url = request.getUrl();
        const data = request.getPostParams();

        try {
            const response: AxiosResponse = await axios({
                method,
                url,
                data: method === 'POST' ? new URLSearchParams(data).toString() : undefined,
                headers: method === 'POST' ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}
            });

            return response.data;
        } catch (error: any) {
            if (error.response) {
                // The request was made and the server responded with a status code
                // that falls out of the range of 2xx
                return error.response.data;
            } else if (error.request) {
                // The request was made but no response was received
                throw new Error('No response received from the API');
            } else {
                // Something happened in setting up the request that triggered an Error
                throw new Error(error.message);
            }
        }
    }
}
