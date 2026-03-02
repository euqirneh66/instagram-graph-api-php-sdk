import { Request } from './Request/Request';
import { HttpClient } from './Request/HttpClient';
import { Params } from './Request/Params';
import { Fields } from './Request/Fields';

/**
 * Instagram
 *
 * Core functionality for talking to the Instagram Graph API.
 */
export class Instagram {
    /**
     * @const string Default Graph API version for requests.
     */
    public static readonly DEFAULT_GRAPH_VERSION = 'v14.0';

    /**
     * @var string graphVersion the graph version we want to use.
     */
    protected graphVersion: string;

    /**
     * @var HttpClient client the Instagram client service.
     */
    protected client: HttpClient;

    /**
     * @var string accessToken access token to use with requests.
     */
    protected accessToken: string = '';

    /**
     * @var Request request the request to the api.
     */
    protected currentRequest: Request | null = null;

    /**
     * @var string pagingNextLink Instagram next page link.
     */
    public pagingNextLink: string = '';

    /**
     * @var string pagingPreviousLink Instagram previous page link.
     */
    public pagingPreviousLink: string = '';

    /**
     * Contructor for instantiating a new Instagram object.
     *
     * @param config for the class.
     */
    constructor(config: any) {
        // set our access token
        this.setAccessToken(config.access_token || '');

        // instantiate the client
        this.client = new HttpClient();

        // set graph version
        this.graphVersion = config.graph_version || Instagram.DEFAULT_GRAPH_VERSION;
    }

    /**
     * Sends a GET request to Graph and returns the result.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async get(params: any): Promise<any> {
        // check for params
        const endpointParams = params.params || {};

        // perform GET request
        return this.sendRequest(Request.METHOD_GET, params.endpoint, endpointParams);
    }

    /**
     * Sends a POST request to Graph and returns the result.
     *
     * @param params params for the POST request.
     * @returns Instagram response.
     */
    public async post(params: any): Promise<any> {
        // check for params
        const endpointParams = params.params || {};

        // perform POST request
        return this.sendRequest(Request.METHOD_POST, params.endpoint, endpointParams);
    }

    /**
     * Sends a DELETE request to Graph and returns the result.
     *
     * @param params params for the DELETE request.
     * @returns Instagram response.
     */
    public async delete(params: any): Promise<any> {
        // check for params
        const endpointParams = params.params || {};

        // perform DELETE request
        return this.sendRequest(Request.METHOD_DELETE, params.endpoint, endpointParams);
    }

    /**
     * Send a request to the Instagram Graph API and returns the result.
     *
     * @param method HTTP method.
     * @param endpoint endpoint for the request.
     * @param params parameters for the endpoint.
     * @returns Instagram response.
     */
    public async sendRequest(method: string, endpoint: string, params: any): Promise<any> {
        // create our request
        this.currentRequest = new Request(method, endpoint, params, this.graphVersion, this.accessToken);

        // send the request to the client for processing
        const response = await this.client.send(this.currentRequest);

        // set prev and next links
        this.setPrevNextLinks(response);

        // return the response
        return response;
    }

    /**
     * Send a custom GET request to the Instagram Graph API and returns the result.
     *
     * @param customUrl the entire url for the request.
     * @returns Instagram response.
     */
    public async sendCustomRequest(customUrl: string): Promise<any> {
        // create our request
        this.currentRequest = new Request(Request.METHOD_GET);

        // set our custom url for the request
        this.currentRequest.setUrl(this.graphVersion, customUrl);

        // return the response
        const response = await this.client.send(this.currentRequest);

        // set prev and next links
        this.setPrevNextLinks(response);

        // return the response
        return response;
    }

    /**
     * Request previous or next page data.
     *
     * @param page specific page to request.
     * @returns previous or next page data.
     */
    public async getPage(page: string): Promise<any> {
        // get the page to use
        const pageUrl = Params.NEXT === page ? this.pagingNextLink : this.pagingPreviousLink;

        if (!pageUrl) {
            return null;
        }

        // return the response from the request
        return this.sendCustomRequest(pageUrl);
    }

    /**
     * Set previous and next links from the response.
     *
     * @param response response from the api.
     */
    public setPrevNextLinks(response: any): void {
        // set paging next/previous links
        this.pagingNextLink = response.paging_next_link = (response[Fields.PAGING] && response[Fields.PAGING][Params.NEXT]) || '';
        this.pagingPreviousLink = response.paging_previous_link = (response[Fields.PAGING] && response[Fields.PAGING][Params.PREVIOUS]) || '';
    }

    /**
     * Set the access token.
     *
     * @param accessToken set the access token.
     */
    public setAccessToken(accessToken: string): void {
        this.accessToken = accessToken;
    }

    /**
     * Calculate next link based on the cursors.
     *
     * @param type type of link after or before.
     * @param response Instagram api response.
     * @param endpoint endpoint for the request.
     * @param params specific request params.
     */
    public calcLinkFromCursor(type: string, response: any, endpoint: string, params: any): void {
        if (response[Fields.PAGING] && response[Fields.PAGING][Fields.CURSORS] && response[Fields.PAGING][Fields.CURSORS][type]) { // we have paging
            // set the after cursor
            params[type] = response[Fields.PAGING][Fields.CURSORS][type];

            // create our request
            const request = new Request(Request.METHOD_GET, endpoint, params, this.graphVersion, this.accessToken);

            // set paging type based
            const pagingOrder = Params.AFTER === type ? Params.NEXT : Params.PREVIOUS;

            // set paging next to the url for the next request
            response[Fields.PAGING][pagingOrder] = request.getUrl();
        }
    }
}
