import { Instagram } from '../Instagram';
import { Params } from '../Request/Params';
import { Fields } from '../Request/Fields';

/**
 * Container
 *
 * Get info on a container.
 */
export class Container extends Instagram {
    /**
     * @var string containerId Instagram container id for publishing media.
     */
    protected containerId: string;

     /**
     * @var string[] fields a list of all the fields we are requesting to get back.
     */
    protected fields: string[] = [
        Fields.ID,
        Fields.STATUS,
        Fields.STATUS_CODE
    ];

    /**
     * Contructor for instantiating a new object.
     *
     * @param config for the class.
     */
    constructor(config: any) {
        // call parent for setup
        super(config);

        // store the container id
        this.containerId = config.container_id;
    }

    /**
     * Get the status of a container.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.containerId,
            params: params || Params.getFieldsParam(this.fields)
        };

        // ig get request
        return this.get(getParams);
    }
}
