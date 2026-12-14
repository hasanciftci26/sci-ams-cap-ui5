import type { RemoteServiceError } from "../../types/core/ErrorParser.types.js";

export default class ErrorParser {
    public static getStatusCodeForRemote(error: unknown, fallback = 502) {
        if (error instanceof Error || (typeof error === "object" && error !== null)) {
            const status = (error as RemoteServiceError).reason?.response?.status;

            if (typeof status === "number") {
                return status;
            }
        }

        return fallback;
    }
}