import { User } from './User';
import { Fields } from '../Request/Fields';
import { Params } from '../Request/Params';
import { Request } from '../Request/Request';

/**
 * Business Discovery
 *
 * Get info on the Instagram users business account such as info and posts.
 */
export class BusinessDiscovery extends User {
    /**
     * @var string username Instagram username to get info on.
     */
    protected username: string;

    /**
     * @var string[] fields a list of all the fields we are requesting to get back for the business.
     */
    protected fields: string[] = [
        Fields.USERNAME,
        Fields.WEBSITE,
        Fields.NAME,
        Fields.IG_ID,
        Fields.ID,
        Fields.PROFILE_PICTURE_URL,
        Fields.BIOGRAPHY,
        Fields.FOLLOWS_COUNT,
        Fields.FOLLOWERS_COUNT,
        Fields.MEDIA_COUNT
    ];

    /**
     * @var string[] mediaFields a list of all the fields we are requesting to get back for each media object.
     */
    protected mediaFields: string[] = [
        Fields.ID,
        Fields.USERNAME,
        Fields.CAPTION,
        Fields.LIKE_COUNT,
        Fields.COMMENTS_COUNT,
        Fields.TIMESTAMP,
        Fields.MEDIA_PRODUCT_TYPE,
        Fields.MEDIA_TYPE,
        Fields.OWNER,
        Fields.PERMALINK,
        Fields.MEDIA_URL,
        Fields.THUMBNAIL_URL
    ];

    /**
     * Contructor for instantiating a new object.
     *
     * @param config for the class.
     */
    constructor(config: any) {
        // call parent for setup
        super(config);

        // set the username
        this.username = config.username;
    }

    /**
     * Get the users account business discovery information and posts.
     *
     * @param params Params for the GET request.
     * @returns Instagram Response.
     */
    public async getSelf(params: any = null): Promise<any> {
        const getParams = {
            endpoint: '/' + this.userId,
            params: params || this.getParams()
        };

        // ig get request
        const response = await this.get(getParams);

        // calculate the next link for paging
        this.calcNextLink(response);

        // set prev and next links
        this.setPrevNextLinks(response);

        // return response
        return response;
    }

    /**
     * Calculate next link based on the cursors.
     *
     * @param response Instagram api response.
     */
    public calcNextLink(response: any): void {
        const businessDiscovery = response[Fields.BUSINESS_DISCOVERY];
        if (!businessDiscovery || !businessDiscovery[Fields.MEDIA]) return;

        const media = businessDiscovery[Fields.MEDIA];
        const paging = media[Fields.PAGING];
        if (!paging || !paging[Fields.CURSORS]) return;

        const cursors = paging[Fields.CURSORS];

        if (cursors[Params.BEFORE]) { // we have previous page
            const fieldsParam = this.getParams();
            const fieldsString = fieldsParam[Params.FIELDS] as string;

            const snippet = Fields.MEDIA + '.' + Params.BEFORE + '(' + cursors[Params.BEFORE] + '){';
            const newFieldsParams = { [Params.FIELDS]: fieldsString.replace(Fields.MEDIA + '{', snippet) };

            const endpoint = '/' + this.userId + '/';
            const request = new Request(Request.METHOD_GET, endpoint, newFieldsParams, this.graphVersion, this.accessToken);
            response[Fields.PAGING][Params.PREVIOUS] = request.getUrl();
        }

        if (cursors[Params.AFTER]) { // we have another page
            const fieldsParam = this.getParams();
            const fieldsString = fieldsParam[Params.FIELDS] as string;

            const snippet = Fields.MEDIA + '.' + Params.AFTER + '(' + cursors[Params.AFTER] + '){';
            const newFieldsParams = { [Params.FIELDS]: fieldsString.replace(Fields.MEDIA + '{', snippet) };

            const endpoint = '/' + this.userId + '/';
            const request = new Request(Request.METHOD_GET, endpoint, newFieldsParams, this.graphVersion, this.accessToken);
            response[Fields.PAGING][Params.NEXT] = request.getUrl();
        }
    }

    /**
     * Request previous or next page data.
     *
     * @param page specific page to request.
     * @returns previous or next page data.
     */
    public async getMediaPage(page: string): Promise<any> {
        const pageUrl = Params.NEXT === page ? this.pagingNextLink : this.pagingPreviousLink;
        if (!pageUrl) return null;

        const mediaPageRequest = await this.sendCustomRequest(pageUrl);
        this.calcNextLink(mediaPageRequest);
        this.setPrevNextLinks(mediaPageRequest);

        return mediaPageRequest;
    }

    /**
     * Get params for the request.
     *
     * @param params specific params for the request.
     * @returns any of params for the request.
     */
    public getParams(params: any = null): any {
        if (params) {
            return params;
        } else {
            const fieldsString = Fields.BUSINESS_DISCOVERY + '.' + Fields.USERNAME + '(' + this.username + '){' +
                Params.commaImplodeArray(this.fields) + ',' +
                Fields.MEDIA + '{' +
                    Params.commaImplodeArray(this.mediaFields) + ',' +
                    Fields.CHILDREN + '{' +
                        Fields.getDefaultMediaChildrenFields() as string +
                    '}' +
                '}' +
            '}';

            return { [Params.FIELDS]: fieldsString };
        }
    }
}
