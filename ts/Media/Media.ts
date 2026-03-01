import { Instagram } from '../Instagram';
import { Params } from '../Request/Params';
import { Fields } from '../Request/Fields';

/**
 * Media
 *
 * Get info on a specific media.
 */
export class Media extends Instagram {
    /**
     * @var string mediaId Instagram id of the media to get info on.
     */
    protected mediaId: string;

    /**
     * Contructor for instantiating a new object.
     *
     * @param config for the class.
     */
    constructor(config: any) {
        // call parent for setup
        super(config);

        // store the media id
        this.mediaId = config.media_id;
    }

    /**
     * Get info on a media post.
     *
     * @param params Params for the GET request.
     * @returns Instagram Response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.mediaId,
            params: this.getParams(params)
        };

        // ig get request
        return this.get(getParams);
    }

    /**
     * Set comments enabled for a media post.
     *
     * @param commentsEnabled enable or disable comments with true|false.
     * @returns Instagram Response.
     */
    public async setCommentsEnabled(commentsEnabled: boolean): Promise<any> {
        const postParams = {
            endpoint: '/' + this.mediaId,
            params: {
                [Params.COMMENT_ENABLED]: commentsEnabled
            }
        };

        // ig post request
        return this.post(postParams);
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
                [Params.FIELDS]: Fields.getDefaultMediaFieldsString()
            };
        }
    }
}
