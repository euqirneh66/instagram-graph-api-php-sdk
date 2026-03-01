import { Hashtag } from './Hashtag';
import { Params } from '../Request/Params';
import { Fields } from '../Request/Fields';

/**
 * Recent Media
 *
 * Get recent media for a hashtag.
 */
export class RecentMedia extends Hashtag {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'recent_media';

    /**
     * @var string userId Instagram user id making the api request.
     */
    protected userId: string;

    /**
     * Contructor for instantiating a new object.
     *
     * @param config for the class.
     */
    constructor(config: any) {
        // call parent for setup
        super(config);

        // store the user id
        this.userId = config.user_id;
    }

    /**
     * Get info on a hashtag.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.hashtagId + '/' + RecentMedia.ENDPOINT,
            params: this.getParams(params)
        };

        // ig get request
        return this.get(getParams);
    }

    /**
     * Get params for the request.
     *
     * @param params Specific params for the request.
     * @returns any of params for the request.
     */
    public getParams(params: any = null): any {
        if (params) { // specific params have been requested
            return params;
        } else { // get all params
            return {
                [Params.FIELDS]: Fields.getDefaultMediaFields() + ',' +
                    Fields.CHILDREN + '{' +
                        Fields.getDefaultMediaChildrenFields() +
                    '}',
                [Params.USER_ID]: this.userId
            };
        }
    }
}
