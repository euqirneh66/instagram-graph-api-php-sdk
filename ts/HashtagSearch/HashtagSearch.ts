import { Instagram } from '../Instagram';
import { Params } from '../Request/Params';

/**
 * Hashtag Search.
 *
 * Get the id for a hashtag.
 */
export class HashtagSearch extends Instagram {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'ig_hashtag_search';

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
     * @param hashtagName name of hashtag to get ID for.
     * @returns Instagram response.
     */
    public async getSelf(hashtagName: string): Promise<any> {
        const getParams = {
            endpoint: '/' + HashtagSearch.ENDPOINT,
            params: {
                [Params.USER_ID]: this.userId,
                [Params.Q]: hashtagName
            }
        };

        // ig get request
        return this.get(getParams);
    }
}
