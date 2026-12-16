import cds from "@sap/cds";
import { IdentityServiceToken } from "@sap/xssec";

export default class JwtTokenUtil {
    public static getEmail(req: cds.Request) {
        const token = req.user.authInfo?.token;

        if (!(token instanceof IdentityServiceToken)) {
            return req.user.id;
        }

        if (token.subject === token.azp) {
            return "technical-user";
        }

        const attrEmail = req.user.attr["email"];

        if (typeof attrEmail === "string") {
            return attrEmail;
        }

        return typeof token.email === "string" ? token.email : req.user.id;
    }
}