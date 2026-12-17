import type cds from "@sap/cds";
import { Token } from "@sap/xssec";

export default class JwtTokenUtil {
    public static getEmail(req: cds.Request) {
        const token = req.user.authInfo?.token;
        const attrEmail = req.user.attr["email"];
        const fallback = req.user.id ?? "unknown";

        if (typeof attrEmail === "string") {
            return attrEmail;
        }

        if (!(token instanceof Token)) {
            return fallback;
        }

        return typeof token.email === "string" ? token.email : fallback;
    }
}