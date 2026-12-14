export type RemoteServiceError = {
    reason?: {
        response?: {
            status?: number;
        };
    };
};