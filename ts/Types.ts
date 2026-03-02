/**
 * Configuration for the Instagram class.
 */
export interface InstagramConfig {
    access_token?: string;
    graph_version?: string;
    user_id?: string;
    username?: string;
    app_id?: string;
    app_secret?: string;
    value?: string;
    expires_at?: number;
    comment_id?: string;
    hashtag_id?: string;
    media_id?: string;
    container_id?: string;
    media_type?: string;
}

/**
 * Common structure for API responses.
 */
export interface ApiResponse<T = any> {
    data?: T;
    paging?: {
        cursors?: {
            before?: string;
            after?: string;
        };
        next?: string;
        previous?: string;
    };
    error?: {
        message: string;
        type: string;
        code: number;
        fbtrace_id: string;
    };
    [key: string]: any;
}
