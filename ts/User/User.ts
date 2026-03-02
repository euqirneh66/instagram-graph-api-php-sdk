import { Instagram } from '../Instagram';
import { Fields } from '../Request/Fields';
import { Params } from '../Request/Params';

/**
 * User
 *
 * Get the IG Users info.
 */
export class User extends Instagram {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'me/accounts';

    /**
     * @var string userId Instagram user id.
     */
    protected userId: string;

    /**
     * @var string[] fields a list of all the fields we are requesting to get back.
     */
    protected fields: string[] = [
        Fields.BIOGRAPHY,
        Fields.ID,
        Fields.IG_ID,
        Fields.FOLLOWERS_COUNT,
        Fields.FOLLOWS_COUNT,
        Fields.MEDIA_COUNT,
        Fields.NAME,
        Fields.PROFILE_PICTURE_URL,
        Fields.USERNAME,
        Fields.WEBSITE
    ];

    /**
     * Contructor for instantiating a new object.
     *
     * @param config for the class.
     */
    constructor(config: any) {
        // call parent for setup
        super(config);

        // store the user id
        this.userId = config.user_id || '';
    }

    /**
     * Get the users info.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.userId,
            params: params || Params.getFieldsParam(this.fields)
        };

        // ig get request
        return this.get(getParams);
    }

    /**
     * Get the users facebook pages.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getUserPages(params: any = {}): Promise<any> {
        const getParams = {
            endpoint: '/' + User.ENDPOINT,
            params: params
        };

        // ig get request
        const response = await this.get(getParams);

        // calculate the next link for paging
        this.calcLinkFromCursor(Params.AFTER, response, getParams.endpoint, params);

        // calculate the before link
        this.calcLinkFromCursor(Params.BEFORE, response, getParams.endpoint, params);

        // set prev and next links
        this.setPrevNextLinks(response);

        // return response
        return response;
    }
}
