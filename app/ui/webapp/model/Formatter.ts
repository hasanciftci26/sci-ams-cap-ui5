
import BaseObject from "sap/ui/base/Object";
import BaseController from "sci/ams/cap/controller/BaseController";

/**
 * @namespace sci.ams.cap.model
 */
export default class Formatter extends BaseObject {
    public static getFormattedText(this: BaseController, text: string) {
        return text;
    }
}