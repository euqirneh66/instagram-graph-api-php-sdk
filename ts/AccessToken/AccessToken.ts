import { Instagram } from '../Instagram';
import { Params } from '../Request/Params';
import { GrantTypes } from '../Request/GrantTypes';

/**
 * AccessToken
 *
 * Core functionality for access tokens.
 */
export class AccessToken extends Instagram {
    /**
     * @const debug token endpoint
     */
    public static readonly ENDPOINT_DEBUG = 'debug_token';

    /**
     * @const token permissions endpoint
     */
    public static readonly ENDPOINT_PERMISSIONS = 'permissions';

    /**
     * @const access token endpoint.
     */
    public static readonly ENDPOINT_TOKEN = 'oauth/access_token';

    /**
     * @var string appId Facebook application id.
     */
    protected appId: string;

    /**
     * @var string appSecret Facebook application secret.
     */
    protected appSecret: string;

    /**
     * @var number expiresAt time when the access token expires.
     */
    protected expiresAt: number = 0;

    /**
     * @var string userId the user id of the access token.
     */
    protected userId: string;

    /**
     * @var string value the access token.
     */
    protected value: string;

    /**
     * Contructor for instantiating a new object.
     *
     * @param config for the class.
     */
    constructor(config: any = {}) {
        // call parent for setup
        super(config);

        // set the application id
        this.appId = config.app_id || '';

        // set the application secret
        this.appSecret = config.app_secret || '';

        // set the access token
        this.value = config.value || '';

        // set the access token expire date
        this.expiresAt = config.expires_at || this.expiresAt;

        // set the user id
        this.userId = config.user_id || '';
    }

    /**
     * Debug the access token.
     *
     * @returns Instagram response.
     */
    public async debug(): Promise<any> {
        const getParams = {
            endpoint: '/' + AccessToken.ENDPOINT_DEBUG,
            params: {
                [Params.INPUT_TOKEN]: this.value
            }
        };

        // get request
        return this.get(getParams);
    }

    /**
     * Get access token from a code.
     *
     * @param code the code from the facebook redirect.
     * @param redirectUri uri the user gets sent to after logging in with facebook.
     * @returns Instagram response.
     */
    public async getAccessTokenFromCode(code: string, redirectUri: string): Promise<any> {
        const getParams = {
            endpoint: '/' + AccessToken.ENDPOINT_TOKEN,
            params: {
                [Params.CLIENT_ID]: this.appId,
                [Params.CLIENT_SECRET]: this.appSecret,
                [Params.REDIRECT_URI]: redirectUri,
                [Params.CODE]: code
            }
        };

        // get request
        const response = await this.get(getParams);

        // set class vars from response data
        this.setDataFromResponse(response);

        // return response
        return response;
    }

    /**
     * Get a long lived access token.
     *
     * @param accessToken the access token to exchange for a long lived one.
     * @returns Instagram response.
     */
    public async getLongLivedAccessToken(accessToken: string): Promise<any> {
        const getParams = {
            endpoint: '/' + AccessToken.ENDPOINT_TOKEN,
            params: {
                [Params.CLIENT_ID]: this.appId,
                [Params.CLIENT_SECRET]: this.appSecret,
                [Params.FB_EXCHANGE_TOKEN]: accessToken,
                [Params.GRANT_TYPE]: GrantTypes.FB_EXCHANGE_TOKEN,
            }
        };

        // get request
        const response = await this.get(getParams);

        // set class vars from response data
        this.setDataFromResponse(response);

        // return response
        return response;
    }

    /**
     * Get the permissions a user has for the access token.
     *
     * @returns Instagram response.
     */
    public async getPermissions(): Promise<any> {
        const getParams = {
            endpoint: '/' + this.userId + '/' + AccessToken.ENDPOINT_PERMISSIONS
        };

        // get request
        return this.get(getParams);
    }

    /**
     * Check if the access token is long lived or not.
     *
     * @returns boolean
     */
    public isLongLived(): boolean {
        // check if expires at meets long lived requirements
        return this.expiresAt ? this.expiresAt > (Math.floor(Date.now() / 1000)) + (60 * 60 * 2) : true;
    }

    /**
     * Revoke permissions for a users access token.
     *
     * @param permissionName name of the permission to revoke leave blank to revoke all permissions.
     * @returns Instagram response.
     */
    public async revokePermissions(permissionName: string = ''): Promise<any> {
        const deleteParams = {
            endpoint: '/' + this.userId + '/' + AccessToken.ENDPOINT_PERMISSIONS + '/' + permissionName
        };

        // delete request
        return this.delete(deleteParams);
    }

    /**
     * Set class variables from the token response.
     *
     * @param response the response from the api call.
     */
    public setDataFromResponse(response: any): void {
        if (response.access_token) { // we have an access token
            // set the value from the response
            this.value = response.access_token;

            // set expires at if we have it in the response
            this.expiresAt = response.expires_in ? (Math.floor(Date.now() / 1000)) + response.expires_in : 0;
        }
    }
}
