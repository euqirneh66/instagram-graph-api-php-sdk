import { Instagram } from '../Instagram';
import { Request } from '../Request/Request';
import { Params } from '../Request/Params';
import { ResponseTypes } from '../Request/ResponseTypes';

/**
 * FacebookLogin
 *
 * Core functionality for login dialog.
 */
export class FacebookLogin extends Instagram {
    /**
     * @const debug token endpoint
     */
    public static readonly ENDPOINT = 'dialog/oauth';

    /**
     * @var string appId Facebook application id.
     */
    protected appId: string;

    /**
     * @var string appSecret Facebook application secret.
     */
    protected appSecret: string;

    /**
     * Contructor for instantiating a new object.
     *
     * @param config for the class.
     */
    constructor(config: any = {}) {
        // call parent for setup
        super(config);

        // set the application id
        this.appId = config.app_id;

        // set the application secret
        this.appSecret = config.app_secret;
    }

    /**
     * Get the url for a user to prompt them with the login dialog.
     *
     * @param redirectUri uri the user gets sent to after logging in with facebook.
     * @param permissions array of the permissions you want to request from the user.
     * @param state this gets passed back from facebook in the redirect uri.
     * @returns string login dialog url.
     */
    public getLoginDialogUrl(redirectUri: string, permissions: string[], state: string = ''): string {
        const params: any = {
            [Params.CLIENT_ID]: this.appId,
            [Params.REDIRECT_URI]: redirectUri,
            [Params.STATE]: state,
            [Params.SCOPE]: Params.commaImplodeArray(permissions),
            [Params.RESPONSE_TYPE]: ResponseTypes.CODE,
        };

        const queryParams = new URLSearchParams(params);
        return Request.BASE_AUTHORIZATION_URL + '/' + this.graphVersion + '/' + FacebookLogin.ENDPOINT + '?' + queryParams.toString();
    }
}
