import { amsCapPluginRuntime, CdsXssecAuthProvider, IdentityServiceAuthProvider, PRINCIPAL_PROPAGATION_FLOW, TECHNICAL_USER_FLOW } from "@sap/ams";
import cds from "@sap/cds";
import ExternalAPI from "./lib/auth/ExternalAPI.js";

cds.on("bootstrap", () => {
    const cdsAuthProvider = amsCapPluginRuntime.authProvider as CdsXssecAuthProvider;
    const authProvider = cdsAuthProvider.xssecAuthProvider as IdentityServiceAuthProvider;

    authProvider.withApiMapper(ExternalAPI.mapTechnicalUserApi, TECHNICAL_USER_FLOW);
    authProvider.withApiMapper(ExternalAPI.mapPrincipalPropagationApi, PRINCIPAL_PROPAGATION_FLOW);
});