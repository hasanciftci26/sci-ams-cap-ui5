import cds from "@sap/cds";
import ErrorParser from "./lib/core/ErrorParser.js";

export default class EmployeeManagementUi extends cds.ApplicationService {
    public override async init() {
        this.on("READ", "EmployeesSystemApi", async (req) => {
            const remoteService = await cds.connect.to("ExpressSystemApi");

            try {
                const employees = await remoteService.get("/employee");
                return employees;
            } catch (error) {
                const statusCode = ErrorParser.getStatusCodeForRemote(error);
                return req.reject(statusCode);
            }
        });

        this.on("READ", "EmployeesUserApi", async (req) => {
            const remoteService = await cds.connect.to("ExpressUserApi");

            try {
                const employees = await remoteService.get("/employee");
                return employees;
            } catch (error) {
                const statusCode = ErrorParser.getStatusCodeForRemote(error);
                return req.reject(statusCode);
            }
        });

        return super.init();
    }
} 