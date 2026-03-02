import { User } from './User';
import { Params } from '../Request/Params';
import { Fields } from '../Request/Fields';

/**
 * Content Publishing Limit
 *
 * Get the IG Users info.
 */
export class ContentPublishingLimit extends User {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'content_publishing_limit';

    /**
     * @var string[] fields a list of all the fields we are requesting to get back.
     */
    protected fields: string[] = [
        Fields.CONFIG,
        Fields.QUOTA_USAGE
    ];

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
     * Get info on the users content publishing limits.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.userId + '/' + ContentPublishingLimit.ENDPOINT,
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
            const fieldsParam = Params.getFieldsParam(this.fields) as any;

            // add on the since query param farthest back it can be set is 24 hours
            fieldsParam[Params.SINCE] = Math.floor((Date.now() - (23 * 60 * 60 * 1000)) / 1000);

            // return our params
            return fieldsParam;
        }
    }
}
