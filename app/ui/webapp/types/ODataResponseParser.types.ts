export type ODataResponse = {
    __batchResponses?: BatchResponse[];
};

export type BatchResponse = {
    $reported?: boolean;
    message?: string;
    response?: HTTPResponse;
    __changeResponses?: ChangeResponse[];
};

export type ChangeResponse = HTTPResponse & {
    data?: Record<string, any>;
};

export type HTTPResponse = {
    statusCode?: string;
    statusText?: string;
    headers?: Record<string, string>;
    body?: string;
};

export type ErrorBody = {
    error?: {
        message?: {
            value?: string;
        };
    };
};