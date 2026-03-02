import { Media } from './Media';
import { Params } from '../Request/Params';
import { Fields } from '../Request/Fields';

/**
 * Children
 *
 * Get children of a specific media.
 */
export class Children extends Media {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'children';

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
     * Get children on a media post.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.mediaId + '/' + Children.ENDPOINT,
            params: params || Params.getFieldsParam(Fields.getDefaultMediaChildrenFields(false) as string[])
        };

        // ig get request
        return this.get(getParams);
    }
}
