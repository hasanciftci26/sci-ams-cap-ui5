import MessageStrip from "sap/m/MessageStrip";
import Text from "sap/m/Text";
import BusyIndicator from "sap/ui/core/BusyIndicator";
import SimpleForm from "sap/ui/layout/form/SimpleForm";
import Filter from "sap/ui/model/Filter";
import Context from "sap/ui/model/odata/v2/Context";
import ODataListBinding from "sap/ui/model/odata/v2/ODataListBinding";
import { ODataModel$RequestFailedEvent } from "sap/ui/model/odata/v2/ODataModel";
import Table from "sap/ui/table/Table";
import BaseController from "sci/ams/cap/controller/BaseController";
import FragmentManager from "sci/ams/cap/lib/core/FragmentManager";
import ODataDeleteResponseParser from "sci/ams/cap/lib/core/ODataDeleteResponseParser";
import ODataSubmitResponseParser from "sci/ams/cap/lib/core/ODataSubmitResponseParser";
import SimpleFormValidator from "sci/ams/cap/lib/core/SimpleFormValidator";
import { ODataDeleteResponse } from "sci/ams/cap/types/ODataDeleteResponseParser.types";
import { ODataResponse } from "sci/ams/cap/types/ODataSubmitResponseParser.types";

/**
 * @namespace sci.ams.cap.controller
 */
export default class Homepage extends BaseController {
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    // Properties
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

    private selectedEmployeeID: string;
    private selectedEmployeeName: string;
    private employeeContext: Context;
    private employeeAddressContext: Context;
    private departmentContext: Context;
    private employeeAddressFragment: FragmentManager;

    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    // Lifecycle Methods
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

    public override onInit() {
        this.getODataModel().attachRequestFailed(this.onODataRequestFailed, this);
        this.employeeAddressFragment = new FragmentManager(this);
    }

    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    // Event Handlers
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

    public onNewEmployee() {
        this.employeeContext = this.getODataModel().createEntry("/Employees", {}) as Context;

        this.fragment.openDialog("homepage.employee.NewEmployee").then((dialog) => {
            dialog.setBindingContext(this.employeeContext);
        });
    }

    public async onCreateNewEmployee() {
        const hasError = await SimpleFormValidator.hasError(this.getById<SimpleForm>("sfNewEmployee"));

        if (hasError) {
            this.showError("Please correct the highlighted fields.");
            return;
        }

        this.submitODataChanges("You are not authorized to create an employee.", this.fragment);
    }

    public onNewDepartment() {
        this.departmentContext = this.getODataModel().createEntry("/Departments", {}) as Context;

        this.fragment.openDialog("homepage.department.NewDepartment").then((dialog) => {
            dialog.setBindingContext(this.departmentContext);
        });
    }

    public async onCreateNewDepartment() {
        const hasError = await SimpleFormValidator.hasError(this.getById<SimpleForm>("sfNewDepartment"));

        if (hasError) {
            this.showError("Please correct the highlighted fields.");
            return;
        }

        this.submitODataChanges("You are not authorized to create a department.", this.fragment);
    }

    public onEditEmployee() {
        const context = this.getSelectedEmployeeContext();

        if (!context) {
            this.showError("Please select an employee record on the table.");
            return;
        }

        this.employeeContext = context;
        this.selectedEmployeeID = context.getProperty("ID");
        this.selectedEmployeeName = `${context.getProperty("firstName")} ${context.getProperty("lastName")}`;

        this.fragment.openDialog("homepage.employee.EditEmployee").then((dialog) => {
            dialog.setBindingContext(context);
            dialog.setTitle(`Edit ${this.selectedEmployeeName}`);
        });
    }

    public async onCompleteEditEmployee() {
        if (!this.getODataModel().hasPendingChanges()) {
            this.showError("No changes were made.");
            return;
        }

        const hasError = await SimpleFormValidator.hasError(this.getById<SimpleForm>("sfEditEmployee"));

        if (hasError) {
            this.showError("Please correct the highlighted fields.");
            return;
        }

        this.submitODataChanges("You are not authorized to update an employee.", this.fragment);
    }

    public onEditDepartment() {
        const context = this.getSelectedDepartmentContext();

        if (!context) {
            this.showError("Please select a department record on the table.");
            return;
        }

        this.departmentContext = context;

        this.fragment.openDialog("homepage.department.EditDepartment").then((dialog) => {
            dialog.setBindingContext(context);
            dialog.setTitle(`Edit ${context.getProperty("name")}`);
        });
    }

    public async onCompleteEditDepartment() {
        if (!this.getODataModel().hasPendingChanges()) {
            this.showError("No changes were made.");
            return;
        }

        const hasError = await SimpleFormValidator.hasError(this.getById<SimpleForm>("sfEditDepartment"));

        if (hasError) {
            this.showError("Please correct the highlighted fields.");
            return;
        }

        this.submitODataChanges("You are not authorized to update a department.", this.fragment);
    }

    public onDeleteEmployee() {
        const context = this.getSelectedEmployeeContext();

        if (!context) {
            this.showError("Please select an employee record on the table.");
            return;
        }

        this.showConfirm("The selected employee will be permanently deleted. Would you like to continue?", async () => {
            BusyIndicator.show(0);

            context.delete({
                groupId: "$direct"
            }).catch((error?: ODataDeleteResponse) => {
                const parser = new ODataDeleteResponseParser(error);

                if (!parser.isSuccessful()) {
                    const errorMessage = parser.getStatusCode() === "403" ?
                        "You are not authorized to delete an employee." :
                        parser.getErrorMessage();

                    this.showError(errorMessage);
                }
            }).finally(() => {
                BusyIndicator.hide();
            });
        });
    }

    public onDeleteDepartment() {
        const context = this.getSelectedDepartmentContext();

        if (!context) {
            this.showError("Please select a department record on the table.");
            return;
        }

        this.showConfirm("The selected department will be permanently deleted. Would you like to continue?", async () => {
            BusyIndicator.show(0);

            context.delete({
                groupId: "$direct"
            }).catch((error?: ODataDeleteResponse) => {
                const parser = new ODataDeleteResponseParser(error);

                if (!parser.isSuccessful()) {
                    const errorMessage = parser.getStatusCode() === "403" ?
                        "You are not authorized to delete a department." :
                        parser.getErrorMessage();

                    this.showError(errorMessage);
                }
            }).finally(() => {
                BusyIndicator.hide();
            });
        });
    }

    public onDisplayEmployeeAddresses() {
        const context = this.getSelectedEmployeeContext();

        if (!context) {
            this.showError("Please select an employee record on the table.");
            return;
        }

        this.selectedEmployeeID = context.getProperty("ID");
        this.selectedEmployeeName = `${context.getProperty("firstName")} ${context.getProperty("lastName")}`;

        this.fragment.openDialog("homepage.employee.DisplayEmployeeAddresses").then((dialog) => {
            const binding = this.getById<Table>("tblEmployeeAddresses").getBinding("rows") as ODataListBinding;
            dialog.setTitle(`${this.selectedEmployeeName}'s Addresses`);
            binding.filter(new Filter("employeeID", "EQ", this.selectedEmployeeID));
            binding.resume();
        });
    }

    public onNewEmployeeAddress() {
        this.employeeAddressContext = this.getODataModel().createEntry("/EmployeeAddresses", {
            properties: {
                employeeID: this.selectedEmployeeID
            }
        }) as Context;

        this.employeeAddressFragment.openDialog("homepage.employee.NewEmployeeAddress").then((dialog) => {
            dialog.setBindingContext(this.employeeAddressContext);
            this.getById<Text>("txtEmployeeName").setText(this.selectedEmployeeName);
        });
    }

    public async onCreateNewEmployeeAddress() {
        const hasError = await SimpleFormValidator.hasError(this.getById<SimpleForm>("sfNewEmployeeAddress"));

        if (hasError) {
            this.showError("Please correct the highlighted fields.");
            return;
        }

        this.submitODataChanges("You are not authorized to create an employee address.", this.employeeAddressFragment);
    }

    public onEditEmployeeAddress() {
        const context = this.getSelectedEmployeeAddressContext();

        if (!context) {
            this.showError("Please select an employee address record on the table.");
            return;
        }

        this.employeeAddressContext = context;

        this.employeeAddressFragment.openDialog("homepage.employee.EditEmployeeAddress").then((dialog) => {
            dialog.setBindingContext(context);
        });
    }

    public async onCompleteEditEmployeeAddress() {
        if (!this.getODataModel().hasPendingChanges()) {
            this.showError("No changes were made.");
            return;
        }

        const hasError = await SimpleFormValidator.hasError(this.getById<SimpleForm>("sfEditEmployeeAddress"));

        if (hasError) {
            this.showError("Please correct the highlighted fields.");
            return;
        }

        this.submitODataChanges("You are not authorized to update an employee address.", this.employeeAddressFragment);
    }

    public onDeleteEmployeeAddress() {
        const context = this.getSelectedEmployeeAddressContext();

        if (!context) {
            this.showError("Please select an employee address record on the table.");
            return;
        }

        this.showConfirm("The selected employee address will be permanently deleted. Would you like to continue?", async () => {
            BusyIndicator.show(0);

            context.delete({
                groupId: "$direct"
            }).catch((error?: ODataDeleteResponse) => {
                const parser = new ODataDeleteResponseParser(error);

                if (!parser.isSuccessful()) {
                    const errorMessage = parser.getStatusCode() === "403" ?
                        "You are not authorized to delete an employee address." :
                        parser.getErrorMessage();

                    this.showError(errorMessage);
                }
            }).finally(() => {
                BusyIndicator.hide();
            });
        });
    }

    public onCloseEmployeeDialog() {
        this.getODataModel().resetChanges([this.employeeContext.getPath()], true, true);
        this.fragment.closeDialog();
    }

    public onEmployeeDialogESC(event: { resolve: Function; reject: Function; }) {
        event.reject();
        this.getODataModel().resetChanges([this.employeeContext.getPath()], true, true);
        this.fragment.closeDialog();
    }

    public onCloseDepartmentDialog() {
        this.getODataModel().resetChanges([this.departmentContext.getPath()], true, true);
        this.fragment.closeDialog();
    }

    public onDepartmentDialogESC(event: { resolve: Function; reject: Function; }) {
        event.reject();
        this.getODataModel().resetChanges([this.departmentContext.getPath()], true, true);
        this.fragment.closeDialog();
    }

    public onCloseAddressDialog() {
        this.fragment.closeDialog();
    }

    public onAddressDialogESC(event: { resolve: Function; reject: Function; }) {
        event.reject();
        this.fragment.closeDialog();
    }

    public onCloseEditAddressDialog() {
        this.getODataModel().resetChanges([this.employeeAddressContext.getPath()], true, true);
        this.employeeAddressFragment.closeDialog();
    }

    public onEditAddressDialogESC(event: { resolve: Function; reject: Function; }) {
        event.reject();
        this.getODataModel().resetChanges([this.employeeAddressContext.getPath()], true, true);
        this.employeeAddressFragment.closeDialog();
    }

    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    // Internal Methods
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

    private onODataRequestFailed(event: ODataModel$RequestFailedEvent) {
        const url = event.getParameter("url") as string;
        const method = event.getParameter("method") as string;
        const statusCode = (event.getParameter("response") as { statusCode: string; }).statusCode;

        if (method === "GET" && statusCode === "403") {
            switch (true) {
                case url.startsWith("Employees"):
                    this.getById<MessageStrip>("msgEmployeeError").setVisible(true);
                    this.getById<MessageStrip>("msgEmployeeError").setText("You are not authorized to display employees.");
                    break;
                case url.startsWith("EmployeeAddresses"):
                    this.getById<MessageStrip>("msgEmployeeAddressError").setVisible(true);
                    this.getById<MessageStrip>("msgEmployeeAddressError").setText("You are not authorized to display employee addresses.");
                    break;
                case url.startsWith("Departments"):
                    this.getById<MessageStrip>("msgDepartmentError").setVisible(true);
                    this.getById<MessageStrip>("msgDepartmentError").setText("You are not authorized to display departments.");
                    break;
                case url.startsWith("RemoteEmployeesTechnical"):
                    this.getById<MessageStrip>("msgRemoteEmployeeTechnicalError").setVisible(true);
                    this.getById<MessageStrip>("msgRemoteEmployeeTechnicalError").setText("You are not authorized to display remote employees.");
                    break;
                case url.startsWith("RemoteEmployeesPrincipal"):
                    this.getById<MessageStrip>("msgRemoteEmployeePrincipalError").setVisible(true);
                    this.getById<MessageStrip>("msgRemoteEmployeePrincipalError").setText("You are not authorized to display remote employees.");
                    break;
            }
        }
    }

    private getSelectedEmployeeContext() {
        const table = this.getById<Table>("tblEmployees");
        const selectedIndices = table.getSelectedIndices();

        if (!selectedIndices.length) {
            return;
        }

        return table.getContextByIndex(selectedIndices[0] as number) as Context;
    }

    private getSelectedDepartmentContext() {
        const table = this.getById<Table>("tblDepartments");
        const selectedIndices = table.getSelectedIndices();

        if (!selectedIndices.length) {
            return;
        }

        return table.getContextByIndex(selectedIndices[0] as number) as Context;
    }

    private getSelectedEmployeeAddressContext() {
        const table = this.getById<Table>("tblEmployeeAddresses");
        const selectedIndices = table.getSelectedIndices();

        if (!selectedIndices.length) {
            return;
        }

        return table.getContextByIndex(selectedIndices[0] as number) as Context;
    }

    private submitODataChanges(unauthorizedErrorMessage: string, fragment: FragmentManager) {
        BusyIndicator.show(0);

        this.getODataModel().submitChanges({
            success: (response?: ODataResponse) => {
                BusyIndicator.hide();
                const parser = new ODataSubmitResponseParser(response);

                if (parser.isSuccessful()) {
                    fragment.closeDialog();
                } else {
                    const errorMessage = parser.getStatusCode() === "403" ?
                        unauthorizedErrorMessage :
                        parser.getErrorMessage();

                    this.showError(errorMessage);
                }
            },
            error: () => {
                BusyIndicator.hide();
                this.showError("An unexpected error has occurred. Please contact your administrator.");
            }
        });
    }
}