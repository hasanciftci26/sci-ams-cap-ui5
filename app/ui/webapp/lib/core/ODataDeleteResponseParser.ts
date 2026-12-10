import BaseObject from "sap/ui/base/Object";
import { ErrorBody } from "sci/ams/cap/types/Global.types";
import { ODataDeleteResponse } from "sci/ams/cap/types/ODataDeleteResponseParser.types";

/**
 * @namespace sci.ams.cap.lib.core
 */
export default class ODataDeleteResponseParser extends BaseObject {
    private rawResponse?: ODataDeleteResponse;
    private statusCode = "500";
    private success = false;
    private errorMessage = "Something went wrong, and no further details are available. Please contact your administrator.";

    constructor(rawResponse?: ODataDeleteResponse) {
        super();
        this.rawResponse = rawResponse;
        this.parse();
    }

    public getRawResponse() {
        return this.rawResponse;
    }

    public getStatusCode() {
        return this.statusCode;
    }

    public isSuccessful() {
        return this.success;
    }

    public getErrorMessage() {
        return this.errorMessage;
    }

    private parse() {
        this.statusCode = this.rawResponse?.statusCode || "500";

        if (this.statusCode.startsWith("2")) {
            this.success = true;
            this.errorMessage = "";
        } else {
            if (this.rawResponse?.responseText) {
                this.extractErrorMessage(this.rawResponse.responseText);
            }
        }
    }

    private extractErrorMessage(body: string) {
        const parsedBody = this.tryParseErrorJson(body);
        const errorMessage = parsedBody?.error?.message?.value;

        if (typeof errorMessage === "string") {
            this.errorMessage = errorMessage;
        }
    }

    private tryParseErrorJson(body: string) {
        try {
            return JSON.parse(body) as ErrorBody;
        } catch {
            return undefined;
        }
    }
}