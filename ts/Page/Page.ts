import { Instagram } from '../Instagram';
import { Params } from '../Request/Params';
import { Fields } from '../Request/Fields';

/**
 * Page
 *
 * Get the IG user connected to a Facebook Page.
 */
export class Page extends Instagram {
    /**
     * @var string pageId page id to use with requests.
     */
    protected pageId: string;

    /**
     * @var string[] fields a list of all the fields we are requesting to get back.
     */
    protected fields: string[] = [
        Fields.INSTAGRAM_BUSINESS_ACCOUNT
    ];

    /**
     * Contructor for instantiating a new object.
     *
     * @param config for the class.
     */
    constructor(config: any) {
        // call parent for setup
        super(config);

        // store the page id
        this.pageId = config.page_id;
    }

    /**
     * Get the Instagram user connected to the Facebook page.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.pageId,
            params: params || Params.getFieldsParam(this.fields)
        };

        // ig get request
        return this.get(getParams);
    }
}
