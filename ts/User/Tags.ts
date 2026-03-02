import { User } from './User';
import { Fields } from '../Request/Fields';
import { Params } from '../Request/Params';

/**
 * Tags
 *
 * Get media the IG user has been tagged in.
 */
export class Tags extends User {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'tags';

    /**
     * @var string[] fields a list of all the fields we are requesting to get back.
     */
    protected fields: string[] = [
        Fields.ID,
        Fields.USERNAME,
        Fields.CAPTION,
        Fields.LIKE_COUNT,
        Fields.COMMENTS_COUNT,
        Fields.TIMESTAMP,
        Fields.MEDIA_PRODUCT_TYPE,
        Fields.MEDIA_TYPE,
        Fields.PERMALINK,
        Fields.MEDIA_URL
    ];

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
     * Get posts the user is tagged in.
     *
     * @param params Params for the GET request.
     * @returns Instagram Response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.userId + '/' + Tags.ENDPOINT,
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
            // get media fields for the tagged posts
            return {
                [Params.FIELDS]: Fields.getDefaultMediaFields() + ',' +
                    Fields.CHILDREN + '{' +
                        Fields.getDefaultMediaChildrenFields() +
                    '}'
            };
        }
    }
}
