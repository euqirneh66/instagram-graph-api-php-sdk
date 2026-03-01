import { User } from './User';
import { Params } from '../Request/Params';
import { Fields } from '../Request/Fields';
import { MediaTypes } from '../Request/MediaTypes';

/**
 * Media
 *
 * Handle reading and creating media on the IG user.
 */
export class Media extends User {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'media';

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
     * Create a container for posting an image.
     *
     * @param params params for the POST request.
     * @returns Instagram response.
     */
    public async create(params: any): Promise<any> {
        const postParams: any = {
            endpoint: '/' + this.userId + '/' + Media.ENDPOINT,
            params: params ? { ...params } : {}
        };

        if (params[Params.CHILDREN]) { // carousel container requires more children params
            postParams.params[Params.MEDIA_TYPE] = MediaTypes.CAROUSEL;
        } else if (params[Params.VIDEO_URL] && !params[Params.MEDIA_TYPE]) { // video container requires more params and to not overide in case REELS is passed
            postParams.params[Params.MEDIA_TYPE] = MediaTypes.VIDEO;
        } else if (params[Params.VIDEO_URL] && params[Params.MEDIA_TYPE]) { // set url and type to whatever is passed in
            postParams.params[Params.MEDIA_TYPE] = params[Params.MEDIA_TYPE];
        } else if (params[Params.IMAGE_URL] && params[Params.MEDIA_TYPE]) { // set url and type to whatever is passed in
            postParams.params[Params.MEDIA_TYPE] = MediaTypes.STORIES;
        }

        // ig post request
        return this.post(postParams);
    }

    /**
     * Get the users media.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = {}): Promise<any> {
        const getParams = {
            endpoint: '/' + this.userId + '/' + Media.ENDPOINT,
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
    public getParams(params: any = {}): any {
        if (Object.keys(params).length > 0) { // specific params have been requested
            return params;
        } else { // get all params
            // get field params
            params[Params.FIELDS] = Fields.getDefaultMediaFieldsString();

            // return our params
            return params;
        }
    }
}
