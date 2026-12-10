import BaseObject from "sap/ui/base/Object";
import { ErrorBody } from "sci/ams/cap/types/Global.types";
import { BatchResponse, ChangeResponse, ODataResponse } from "sci/ams/cap/types/ODataSubmitResponseParser.types";

/**
 * @namespace sci.ams.cap.lib.core
 */
export default class ODataSubmitResponseParser extends BaseObject {
    private rawResponse?: ODataResponse;
    private statusCode = "500";
    private success = false;
    private errorMessage = "Something went wrong, and no further details are available. Please contact your administrator.";

    constructor(rawResponse?: ODataResponse) {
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
        if (this.rawResponse && this.rawResponse.__batchResponses && this.rawResponse.__batchResponses.length) {
            const batchResponse = this.rawResponse.__batchResponses[0] as BatchResponse;

            if (batchResponse.__changeResponses && batchResponse.__changeResponses.length) {
                const changeResponse = batchResponse.__changeResponses[0] as ChangeResponse;
                this.statusCode = changeResponse.statusCode || (changeResponse.data != null ? "200" : "500");

                if (this.statusCode.startsWith("2")) {
                    this.success = true;
                    this.errorMessage = "";
                } else {
                    this.success = false;

                    if (changeResponse.body) {
                        this.extractErrorMessage(changeResponse.body);
                    }
                }
            } else if (batchResponse.response) {
                this.statusCode = batchResponse.response.statusCode || "500";

                if (this.statusCode.startsWith("2")) {
                    this.success = true;
                    this.errorMessage = "";
                } else {
                    this.success = false;

                    if (batchResponse.response.body) {
                        this.extractErrorMessage(batchResponse.response.body);
                    }
                }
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