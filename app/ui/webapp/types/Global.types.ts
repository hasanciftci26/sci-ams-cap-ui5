export type Nullable<T> = {
    [K in keyof T]: T[K] | null;
};

export type ErrorBody = {
    error?: {
        message?: {
            value?: string;
        };
    };
};