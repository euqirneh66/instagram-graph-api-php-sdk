import { Comment } from './Comment';
import { Params } from '../Request/Params';
import { Fields } from '../Request/Fields';

/**
 * Replies
 *
 * Replies on a specific media.
 */
export class Replies extends Comment {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'replies';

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
     * Create a reply on a comment.
     *
     * @param message reply to post.
     * @returns Instagram Response.
     */
    public async create(message: string): Promise<any> {
         const postParams = {
            endpoint: '/' + this.commentId + '/' + Replies.ENDPOINT,
            params: {
                [Params.MESSAGE]: message
            }
        };

        // ig get request
        return this.post(postParams);
    }

    /**
     * Get replies for a comment.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.commentId + '/' + Replies.ENDPOINT,
            params: params || Params.getFieldsParam(Fields.getDefaultCommentFields(false) as string[])
        };

        // ig get request
        return this.get(getParams);
    }
}
