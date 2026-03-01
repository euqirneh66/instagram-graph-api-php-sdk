import { Media } from './Media';
import { Params } from '../Request/Params';
import { Fields } from '../Request/Fields';

/**
 * Comments
 *
 * Get comments on a specific media.
 */
export class Comments extends Media {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'comments';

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
     * Create a comment on a media post.
     *
     * @param message comment to post.
     * @returns Instagram Response.
     */
    public async create(message: string): Promise<any> {
         const postParams = {
            endpoint: '/' + this.mediaId + '/' + Comments.ENDPOINT,
            params: {
                [Params.MESSAGE]: message
            }
        };

        // ig get request
        return this.post(postParams);
    }

    /**
     * Get comments on a media post.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.mediaId + '/' + Comments.ENDPOINT,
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
                [Params.FIELDS]: Fields.getDefaultCommentFields() + ',' +
                    Fields.REPLIES + '{' +
                        Fields.getDefaultCommentFields() +
                    '}'
            };
        }
    }
}
