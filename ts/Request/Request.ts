import { Params } from './Params';

/**
 * Request
 *
 * Responsible for setting up the request to the API.
 */
export class Request {
    /**
     * @const string production Graph API URL.
     */
    public static readonly BASE_GRAPH_URL = 'https://graph.facebook.com';

    /**
     * @const string production Graph API URL.
     */
    public static readonly BASE_AUTHORIZATION_URL = 'https://www.facebook.com';

    /**
     * @const string METHOD_GET HTTP GET method.
     */
    public static readonly METHOD_GET = 'GET';

    /**
     * @const string METHOD_POST HTTP POST method.
     */
    public static readonly METHOD_POST = 'POST';

    /**
     * @const string METHOD_DELETE HTTP DELETE method.
     */
    public static readonly METHOD_DELETE = 'DELETE';

    /**
     * @var string accessToken the access token to use for this request.
     */
    protected accessToken: string;

    /**
     * @var string method the HTTP method for this request.
     */
    protected method: string;

    /**
     * @var string endpoint the Graph endpoint for this request.
     */
    protected endpoint: string;

    /**
     * @var any params the parameters to send with this request.
     */
    protected params: any = {};

    /**
     * @var string url endpoint url.
     */
    protected url: string = '';

    /**
     * Contructor for instantiating a request.
     *
     * @param method the method type for the request.
     * @param endpoint the endpoint for the request.
     * @param params the parameters to be sent along with the request.
     * @param graphVersion the graph version for the request.
     * @param accessToken the access token to go along with the request.
     */
    constructor(method: string, endpoint: string = '', params: any = {}, graphVersion: string = '', accessToken: string = '') {
        // set HTTP method
        this.method = method.toUpperCase();

        // set endptoint
        this.endpoint = endpoint;

        // set any params
        this.params = params;

        // set access token
        this.accessToken = accessToken;

        // set url
        this.setUrl(graphVersion);
    }

    /**
     * Set the full url for the request.
     *
     * @param graphVersion the graph version we are using.
     * @param customUrl custom url for the request.
     */
    public setUrl(graphVersion: string, customUrl: string = ''): void {
        // generate the full url
        this.url = customUrl ? customUrl : Request.BASE_GRAPH_URL + '/' + graphVersion + this.endpoint;

        if (this.getMethod() !== Request.METHOD_POST && !customUrl) { // not post or custom request so we have work to do
            // get the params
            const params = this.getParams();

            // build the query string and append to url
            const queryParams = new URLSearchParams(params);
            this.url += '?' + queryParams.toString();
        }
    }

    /**
     * Return the params for this request.
     *
     * @returns any
     */
    public getParams(): any {
        if (this.accessToken) { // append access token to params
            this.params[Params.ACCESS_TOKEN] = this.accessToken;
        }

        // return params array
        return this.params;
    }

    /**
     * Return the HTTP method for this request.
     *
     * @returns string
     */
    public getMethod(): string {
        return this.method;
    }

    /**
     * Only return params on POST requests.
     *
     * @returns any
     */
    public getPostParams(): any {
        if (this.getMethod() === Request.METHOD_POST) { // request is a post
            // return the array of params
            return this.getParams();
        }

        // return emtpy object
        return {};
    }

    /**
     * Return the endpoint URL this request.
     *
     * @returns string
     */
    public getUrl(): string {
        return this.url;
    }
}
