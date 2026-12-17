import cds from "@sap/cds";
import type { EntityData } from "./types/core/Global.types.js";
import JwtTokenUtil from "./lib/core/JwtTokenUtil.js";

export default class EmployeeManagementUserApi extends cds.ApplicationService {
    public override async init() {
        this.after("READ", ["Employees", "EmployeeAddresses", "Departments"], (results: EntityData | EntityData[], req) => {
            const email = JwtTokenUtil.getEmail(req);

            for (const data of [results].flat()) {
                data.requestedBy = email;
            }
        });

        return super.init();
    }
}