/**
 * Params
 *
 * Functionality and defines for the Instagram Graph API query parameters.
 */
export class Params {
    public static readonly ACCESS_TOKEN = 'access_token';
    public static readonly AFTER = 'after';
    public static readonly BEFORE = 'before';
    public static readonly CAPTION = 'caption';
    public static readonly CHILDREN = 'children';
    public static readonly CLIENT_ID = 'client_id';
    public static readonly CLIENT_SECRET = 'client_secret';
    public static readonly CODE = 'code';
    public static readonly COMMENT_ENABLED = 'comment_enabled';
    public static readonly COMMENT_ID = 'comment_id';
    public static readonly CREATION_ID = 'creation_id';
    public static readonly FB_EXCHANGE_TOKEN = 'fb_exchange_token';
    public static readonly FIELDS = 'fields';
    public static readonly GRANT_TYPE = 'grant_type';
    public static readonly HIDE = 'hide';
    public static readonly IMAGE_URL = 'image_url';
    public static readonly INPUT_TOKEN = 'input_token';
    public static readonly IS_CAROUSEL_ITEM = 'is_carousel_item';
    public static readonly LIMIT = 'limit';
    public static readonly LOCATION_ID = 'location_id';
    public static readonly MEDIA_ID = 'media_id';
    public static readonly MEDIA_TYPE = 'media_type';
    public static readonly MESSAGE = 'message';
    public static readonly METRIC = 'metric';
    public static readonly NEXT = 'next';
    public static readonly PERIOD = 'period';
    public static readonly PREV = 'prev';
    public static readonly PREVIOUS = 'previous';
    public static readonly Q = 'q';
    public static readonly REDIRECT_URI = 'redirect_uri';
    public static readonly RESPONSE_TYPE = 'response_type';
    public static readonly SCOPE = 'scope';
    public static readonly SINCE = 'since';
    public static readonly STATE = 'state';
    public static readonly THUMB_OFFSET = 'thumb_offset';
    public static readonly UNTIL = 'until';
    public static readonly USER_ID = 'user_id';
    public static readonly USER_TAGS = 'user_tags';
    public static readonly VIDEO_URL = 'video_url';

    /**
     * Get fields for a request.
     *
     * @param fields list of fields for the request.
     * @param commaImplode to implode the array or not to implode the array.
     * @returns fields object with comma separated string.
     */
    public static getFieldsParam(fields: string | string[], commaImplode: boolean = true): { [key: string]: string | string[] } {
        return {
            [this.FIELDS]: (commaImplode && Array.isArray(fields)) ? this.commaImplodeArray(fields) : fields
        };
    }

    /**
     * Turn array into a comma separated string.
     *
     * @param array elements to be comma separated.
     * @returns comma separated list of fields
     */
    public static commaImplodeArray(array: string[] = []): string {
        return array.join(',');
    }
}
