import { Media } from './Media';
import { Params } from '../Request/Params';
import { Metric } from '../Request/Metric';

/**
 * Insights
 *
 * Get insights on a specific media.
 */
export class Insights extends Media {
    /**
     * @const Instagram endpoint for the request.
     */
    public static readonly ENDPOINT = 'insights';

    /**
     * @var string mediaType so we know what metrics to call for.
     */
    protected mediaType: string;

    /**
     * @var any metrics a list of all the metrics we are requesting to get back on a certain media type.
     */
    protected metrics: any = {
        [Metric.MEDIA_TYPE_CAROUSEL_ALBUM]: [
            Metric.IMPRESSIONS,
            Metric.REACH,
            Metric.CAROUSEL_ALBUM_ENGAGEMENT,
            Metric.CAROUSEL_ALBUM_IMPRESSIONS,
            Metric.CAROUSEL_ALBUM_REACH,
            Metric.CAROUSEL_ALBUM_SAVED,
            Metric.CAROUSEL_ALBUM_VIDEO_VIEWS,
            Metric.ENGAGEMENT,
            Metric.VIDEO_VIEWS,
            Metric.SAVED
        ],
        [Metric.MEDIA_TYPE_VIDEO]: [
            Metric.IMPRESSIONS,
            Metric.REACH,
            Metric.ENGAGEMENT,
            Metric.VIDEO_VIEWS,
            Metric.SAVED
        ],
        [Metric.MEDIA_TYPE_STORY]: [
            Metric.IMPRESSIONS,
            Metric.REACH,
            Metric.EXITS,
            Metric.REPLIES,
            Metric.TAPS_FORWARD,
            Metric.TAPS_BACK
        ]
    };

    /**
     * Contructor for instantiating a new object.
     *
     * @param config for the class.
     */
    constructor(config: any) {
        // call parent for setup
        super(config);

        // set media type so we know what metrics to call for
        this.mediaType = config.media_type.toLowerCase();
    }

    /**
     * Get insights on a media post.
     *
     * @param params params for the GET request.
     * @returns Instagram response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.mediaId + '/' + Insights.ENDPOINT,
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
                [Params.METRIC]: Params.commaImplodeArray(this.metrics[this.mediaType])
            };
        }
    }
}
