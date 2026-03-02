import { Instagram } from '../Instagram';
import { Params } from '../Request/Params';
import { Fields } from '../Request/Fields';

/**
 * Hashtag.
 *
 * Get the info for a hashtag.
 */
export class Hashtag extends Instagram {
    /**
     * @var string hashtagId Instagram hashtag id.
     */
    protected hashtagId: string;

    /**
     * @var string[] fields a list of all the fields we are requesting to get back.
     */
    protected fields: string[] = [
        Fields.ID,
        Fields.NAME
    ];

    /**
     * Contructor for instantiating a new object.
     *
     * @param config for the class.
     */
    constructor(config: any) {
        // call parent for setup
        super(config);

        // store the hashtag id
        this.hashtagId = config.hashtag_id;
    }

    /**
     * Get info on a hashtag.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.hashtagId,
            params: params || Params.getFieldsParam(this.fields)
        };

        // ig get request
        return this.get(getParams);
    }
}
