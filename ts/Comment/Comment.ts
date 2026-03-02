import { Instagram } from '../Instagram';
import { Params } from '../Request/Params';
import { Fields } from '../Request/Fields';

/**
 * Comment
 *
 * Get comments on a specific media.
 */
export class Comment extends Instagram {
    /**
     * @var string commentId Instagram id of the comment.
     */
    protected commentId: string;

    /**
     * Contructor for instantiating a new object.
     *
     * @param config for the class.
     */
    constructor(config: any) {
        // call parent for setup
        super(config);

        // store the comment id
        this.commentId = config.comment_id;
    }

    /**
     * Get a comment.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.commentId,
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
            // get field params
            return {
                [Params.FIELDS]: Fields.getDefaultCommentFields() + ',' +
                    Fields.REPLIES + '{' +
                        Fields.getDefaultCommentFields() +
                    '}'
            };
        }
    }

    /**
     * Set hide parameter on a comment.
     *
     * @param hide show or hide the comment with true|false.
     * @returns Instagram Response.
     */
    public async setHide(hide: boolean): Promise<any> {
        const postParams = {
            endpoint: '/' + this.commentId,
            params: {
                [Params.HIDE]: hide
            }
        };

        // ig post request
        return this.post(postParams);
    }

    /**
     * Delete a comment.
     *
     * @returns Instagram Response.
     */
    public async remove(): Promise<any> {
        const postParams = {
            endpoint: '/' + this.commentId
        };

        // ig delete request
        return this.delete(postParams);
    }
}
