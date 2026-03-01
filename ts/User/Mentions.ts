import { User } from './User';

/**
 * Mentions
 *
 * Create comment on a comment the user is mentioned in.
 */
export class Mentions extends User {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'mentions';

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
     * Create a comment on a media post in which a user was mentioned.
     *
     * @param params parameters for our endpoint
     * @returns Instagram response.
     */
    public async replyToMedia(params: any): Promise<any> {
         const postParams = {
            endpoint: '/' + this.userId + '/' + Mentions.ENDPOINT,
            params: params
        };

        // ig get request
        return this.post(postParams);
    }

    /**
     * Create a comment on a comment in which a user was mentioned.
     *
     * @param params parameters for our endpoint
     * @returns Instagram response.
     */
    public async replyToComment(params: any): Promise<any> {
         const postParams = {
            endpoint: '/' + this.userId + '/' + Mentions.ENDPOINT,
            params: params
        };

        // ig get request
        return this.post(postParams);
    }
}
