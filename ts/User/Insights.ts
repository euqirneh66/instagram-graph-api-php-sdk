import { User } from './User';
import { Params } from '../Request/Params';
import { Metric } from '../Request/Metric';
import { Period } from '../Request/Period';

/**
 * Insights
 *
 * Get insights on the IG users business account.
 */
export class Insights extends User {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'insights';

    /**
     * @var string[] metrics a list of all the metrics we are requesting to get back.
     */
    protected metrics: string[] = [
        Metric.IMPRESSIONS,
        Metric.REACH
    ];

    /**
     * @var string period the period we are requesting to get back.
     */
    protected period: string = Period.DAY;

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
     * Get insights on the user.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.userId + '/' + Insights.ENDPOINT,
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
            return {
                [Params.METRIC]: Params.commaImplodeArray(this.metrics),
                [Params.PERIOD]: this.period
            };
        }
    }
}
