import cds from "@sap/cds";
import ErrorParser from "./lib/core/ErrorParser.js";
import type { EntityData } from "./types/core/Global.types.js";
import JwtTokenUtil from "./lib/core/JwtTokenUtil.js";

export default class EmployeeManagement extends cds.ApplicationService {
    public override async init() {
        this.after("READ", ["Employees", "EmployeeAddresses", "Departments"], (results: EntityData | EntityData[], req) => {
            const requestedBy = JwtTokenUtil.getEmail(req);

            for (const data of [results].flat()) {
                data.requestedBy = requestedBy;
            }
        });

        this.on("READ", "RemoteEmployeesTechnical", async (req) => {
            const remoteService = await cds.connect.to("ExpressTechnical");

            try {
                const employees = await remoteService.get("/employee");
                return employees;
            } catch (error) {
                const statusCode = ErrorParser.getStatusCodeForRemote(error);
                return req.reject(statusCode);
            }
        });

        this.on("READ", "RemoteEmployeesPrincipal", async (req) => {
            const remoteService = await cds.connect.to("ExpressPrincipal");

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