import UIComponent from "sap/ui/core/UIComponent";
import { MetadataOptions } from "sap/ui/core/Component";
import Mobile from "sap/ui/util/Mobile";
import JSONModelManager from "sci/ams/cap/model/JSONModelManager";

/**
 * @namespace sci.ams.cap
 */
export default class Component extends UIComponent {
    public static metadata: MetadataOptions = {
        manifest: "json"
    };

    public override init(): void {
        super.init();
        this.setModel(JSONModelManager.createDeviceModel(), "device");
        this.getRouter().initialize();

        Mobile.setIcons({
            favicon: "img/app_favicon.svg"
        });        
    }
}