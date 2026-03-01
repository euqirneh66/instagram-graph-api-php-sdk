import { User } from './User';
import { Fields } from '../Request/Fields';
import { Params } from '../Request/Params';

/**
 * Mentioned Comment
 *
 * Get mentioned comment for user.
 */
export class MentionedComment extends User {
    /**
     * @var string commentId id of the instagram comment.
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
     * Get comment user is mentioned in.
     *
     * @param params Params for the GET request.
     * @returns Instagram Response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.userId + '/',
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
                [Params.FIELDS]: Fields.MENTIONED_COMMENT + '.' + Fields.COMMENT_ID + '(' + this.commentId + '){' +
                    Fields.getDefaultCommentFields() + ',' +
                    Fields.REPLIES + '{' +
                        Fields.getDefaultRepliesFields() +
                    '}' +
                '}'
            };
        }
    }
}
