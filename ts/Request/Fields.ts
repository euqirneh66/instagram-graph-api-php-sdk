import { Params } from './Params';

/**
 * Fields
 *
 * Functionality and defines for the Instagram Graph API fields query parameter.
 */
export class Fields {
    public static readonly BIOGRAPHY = 'biography';
    public static readonly BUSINESS_DISCOVERY = 'business_discovery';
    public static readonly CAPTION = 'caption';
    public static readonly CHILDREN = 'children';
    public static readonly COMMENT_ID = 'comment_id';
    public static readonly COMMENTS = 'comments';
    public static readonly COMMENTS_COUNT = 'comments_count';
    public static readonly CONFIG = 'config';
    public static readonly CURSORS = 'cursors';
    public static readonly FOLLOWERS_COUNT = 'followers_count';
    public static readonly FOLLOWS_COUNT = 'follows_count';
    public static readonly FROM = 'from';
    public static readonly HIDDEN = 'hidden';
    public static readonly ID = 'id';
    public static readonly IG_ID = 'ig_id';
    public static readonly INSTAGRAM_BUSINESS_ACCOUNT = 'instagram_business_account';
    public static readonly IS_COMMENT_ENABLED = 'is_comment_enabled';
    public static readonly LIKE_COUNT = 'like_count';
    public static readonly MEDIA = 'media';
    public static readonly MEDIA_COUNT = 'media_count';
    public static readonly MEDIA_ID = 'media_id';
    public static readonly MEDIA_PRODUCT_TYPE = 'media_product_type';
    public static readonly MEDIA_TYPE = 'media_type';
    public static readonly MEDIA_URL = 'media_url';
    public static readonly MENTIONED_COMMENT = 'mentioned_comment';
    public static readonly MENTIONED_MEDIA = 'mentioned_media';
    public static readonly NAME = 'name';
    public static readonly OWNER = 'owner';
    public static readonly PAGING = 'paging';
    public static readonly PARENT_ID = 'parent_id';
    public static readonly PERMALINK = 'permalink';
    public static readonly PROFILE_PICTURE_URL = 'profile_picture_url';
    public static readonly QUOTA_USAGE = 'quota_usage';
    public static readonly REPLIES = 'replies';
    public static readonly SHORTCODE = 'shortcode';
    public static readonly STATUS = 'status';
    public static readonly STATUS_CODE = 'status_code';
    public static readonly TEXT = 'text';
    public static readonly THUMBNAIL_URL = 'thumbnail_url';
    public static readonly TIMESTAMP = 'timestamp';
    public static readonly USER = 'user';
    public static readonly USERNAME = 'username';
    public static readonly VIDEO_TITLE = 'video_title';
    public static readonly WEBSITE = 'website';

    /**
     * Return a list of all the fields we are requesting to get back for each comment.
     *
     * @param commaImplode defaults to always returning a comma imploded list of fields.
     * @returns list of fields to request.
     */
    public static getDefaultCommentFields(commaImplode: boolean = true): string | string[] {
        const defaultFields = [
            this.FROM,
            this.HIDDEN,
            this.ID,
            this.LIKE_COUNT,
            this.MEDIA,
            this.PARENT_ID,
            this.TEXT,
            this.TIMESTAMP,
            this.USER,
            this.USERNAME
        ];

        return (commaImplode && Array.isArray(defaultFields)) ? Params.commaImplodeArray(defaultFields) : defaultFields;
    }

    /**
     * Return a list of all the fields we are requesting to get back for a media post.
     *
     * @param commaImplode defaults to always returning a comma imploded list of fields.
     * @returns list of fields to request.
     */
    public static getDefaultMediaFields(commaImplode: boolean = true): string | string[] {
        const defaultFields = [
            this.ID,
            this.CAPTION,
            this.COMMENTS_COUNT,
            this.LIKE_COUNT,
            this.MEDIA_TYPE,
            this.MEDIA_URL,
            this.PERMALINK,
            this.TIMESTAMP,
            this.THUMBNAIL_URL
        ];

        return (commaImplode && Array.isArray(defaultFields)) ? Params.commaImplodeArray(defaultFields) : defaultFields;
    }

    /**
     * Return a list of all the fields we are requesting to get back for each of the media objects children.
     *
     * @param commaImplode defaults to always returning a comma imploded list of fields.
     * @returns list of fields to request.
     */
    public static getDefaultMediaChildrenFields(commaImplode: boolean = true): string | string[] {
        const defaultFields = [
            this.ID,
            this.MEDIA_TYPE,
            this.MEDIA_URL
        ];

        return (commaImplode && Array.isArray(defaultFields)) ? Params.commaImplodeArray(defaultFields) : defaultFields;
    }

    /**
     * Return a list of all the fields we are requesting to get back for each replies.
     *
     * @param commaImplode defaults to always returning a comma imploded list of fields.
     * @returns list of fields to request.
     */
    public static getDefaultRepliesFields(commaImplode: boolean = true): string | string[] {
        const defaultFields = [
            this.FROM,
            this.HIDDEN,
            this.ID,
            this.LIKE_COUNT,
            this.MEDIA,
            this.PARENT_ID,
            this.TEXT,
            this.TIMESTAMP,
            this.USER,
            this.USERNAME
        ];

        return (commaImplode && Array.isArray(defaultFields)) ? Params.commaImplodeArray(defaultFields) : defaultFields;
    }

    /**
     * Return a string with all the media fields params for the request.
     *
     * @returns string for the fields parameter.
     */
    public static getDefaultMediaFieldsString(): string {
        return this.getDefaultMediaFields() + ',' +
            this.CHILDREN + '{' +
                this.getDefaultMediaChildrenFields() +
            '},' +
            this.COMMENTS + '{' +
                this.getDefaultCommentFields() + ',' +
                this.REPLIES + '{' +
                    this.getDefaultRepliesFields() +
                '}' +
            '}'
        ;
    }
}
