import cds from "@sap/cds";
import type { EntityData } from "./types/core/Global.types.js";

export default class EmployeeManagementSystemApi extends cds.ApplicationService {
    public override async init() {
        this.after("READ", ["Employees", "EmployeeAddresses", "Departments"], (results: EntityData | EntityData[]) => {
            for (const data of [results].flat()) {
                data.requestedBy = "technical-user";
            }
        });

        return super.init();
    }
}