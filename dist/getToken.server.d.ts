export type GetTokenOpts = {
    template?: string;
};
export declare function getToken(opts?: GetTokenOpts): Promise<string | null>;
