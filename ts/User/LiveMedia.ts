import { User } from './User';
import { Fields } from '../Request/Fields';
import { Params } from '../Request/Params';

/**
 * Live Media
 *
 * Get live media on the IG user.
 */
export class LiveMedia extends User {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'live_media';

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
     * Get live media for a user.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.userId + '/' + LiveMedia.ENDPOINT,
            params: params || Params.getFieldsParam(Fields.getDefaultMediaFields(false) as string[])
        };

        // ig get request
        return this.get(getParams);
    }
}
