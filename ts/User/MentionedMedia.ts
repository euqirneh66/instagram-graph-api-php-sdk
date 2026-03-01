import { User } from './User';
import { Params } from '../Request/Params';
import { Fields } from '../Request/Fields';

/**
 * Mentioned Media
 *
 * Get info on the media a user is mentioned in.
 */
export class MentionedMedia extends User {
    /**
     * @var string mediaId Instagram media id making the api request.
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
     * Get media the user is mentioned in.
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
                [Params.FIELDS]: Fields.MENTIONED_MEDIA + '.' + Fields.MEDIA_ID + '(' + this.mediaId + '){' +
                    Fields.getDefaultMediaFieldsString() +
                '}'
            };
        }
    }
}
