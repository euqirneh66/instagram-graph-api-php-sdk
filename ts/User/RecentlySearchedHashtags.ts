import { User } from './User';
import { Params } from '../Request/Params';

/**
 * Recently Searched Hashtags
 *
 * Get recently searched hashtags for a user.
 */
export class RecentlySearchedHashtags extends User {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'recently_searched_hashtags';

    /**
     * @var number max limit per page in the response.
     */
    protected maxReturnLimit: number = 30;

    /**
     * Contructor for instantiating a new object.
     *
     * @param config for the class.
     */
    constructor(config: any) {
        // call parent for setup
        super(config);
    }

    /**
     * Get hashtags a user has recently searched.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.userId + '/' + RecentlySearchedHashtags.ENDPOINT,
            params: this.getParams(params)
        };

        // ig get request
        return this.get(getParams);
    }

    /**
     * Get params for the request.
     *
     * @param params specific params for the request.
     * @returns any of params for the request.
     */
    public getParams(params: any = null): any {
        if (params) { // specific params have been requested
            return params;
        } else { // get all params
            return {
                [Params.LIMIT]: this.maxReturnLimit
            };
        }
    }
}
