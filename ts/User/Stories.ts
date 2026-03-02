import { User } from './User';

/**
 * Stories
 *
 * Get stories on the IG user.
 */
export class Stories extends User {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'stories';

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
     * Get the users stories.
     *
     * @param params params for the GET request.
     * @returns Instagram Response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.userId + '/' + Stories.ENDPOINT
        };

        // ig get request
        return this.get(getParams);
    }
}
