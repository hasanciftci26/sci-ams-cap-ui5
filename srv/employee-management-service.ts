import cds from "@sap/cds";

export default class EmployeeManagement extends cds.ApplicationService {
    public override async init() {
        this.on("READ", "RemoteEmployeesTechnical", async () => {
            const remoteService = await cds.connect.to("ExpressTechnical");
            return remoteService.get("/employee");
        });

        this.on("READ", "RemoteEmployeesPrincipal", async () => {
            const remoteService = await cds.connect.to("ExpressPrincipal");
            return remoteService.get("/employee");
        });

        return super.init();
    }
} 