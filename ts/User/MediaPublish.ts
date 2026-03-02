import { User } from './User';
import { Params } from '../Request/Params';

/**
 * Media Publish
 *
 * Handle publishing media.
 */
export class MediaPublish extends User {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'media_publish';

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
     * Publish media to users IG account.
     *
     * @param containerId id of the container for posting the media.
     * @returns Instagram response.
     */
    public async create(containerId: string): Promise<any> {
        const postParams = {
            endpoint: '/' + this.userId + '/' + MediaPublish.ENDPOINT,
            params: {
                [Params.CREATION_ID]: containerId
            }
        };

        // ig post request
        return this.post(postParams);
    }
}
