import MessageStrip from "sap/m/MessageStrip";
import BusyIndicator from "sap/ui/core/BusyIndicator";
import SimpleForm from "sap/ui/layout/form/SimpleForm";
import Filter from "sap/ui/model/Filter";
import Context from "sap/ui/model/odata/v2/Context";
import ODataListBinding from "sap/ui/model/odata/v2/ODataListBinding";
import { ODataModel$RequestFailedEvent } from "sap/ui/model/odata/v2/ODataModel";
import Table from "sap/ui/table/Table";
import BaseController from "sci/ams/cap/controller/BaseController";
import FragmentManager from "sci/ams/cap/lib/core/FragmentManager";
import ODataResponseParser from "sci/ams/cap/lib/core/ODataResponseParser";
import SimpleFormValidator from "sci/ams/cap/lib/core/SimpleFormValidator";
import { ODataResponse } from "sci/ams/cap/types/ODataResponseParser.types";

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

        BusyIndicator.show(0);

        this.getODataModel().submitChanges({
            success: (response?: ODataResponse) => {
                BusyIndicator.hide();
                const parser = new ODataResponseParser(response);

                if (parser.isSuccessful()) {
                    this.fragment.closeDialog();
                } else {
                    const errorMessage = parser.getStatusCode() === "403" ?
                        "You are not authorized to create an employee." :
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

    // public onNewDepartment() {
    //     this.createDepartmentModel({
    //         departmentID: null,
    //         name: null
    //     });

    //     this.fragment.openDialog("homepage.department.NewDepartment");
    // }

    // public async onCreateNewDepartment() {
    //     const hasError = await SimpleFormValidator.hasError(this.getById<SimpleForm>("sfNewDepartment"));

    //     if (hasError) {
    //         this.showError("Please correct the highlighted fields.");
    //         return;
    //     }

    //     BusyIndicator.show(0);

    //     const data = this.json.getModelData<Department>("department");

    //     try {
    //         const http = new HttpClient();

    //         await http.post<Department, Department>("/department", data);

    //         this.fragment.closeDialog();
    //         this.loadDepartments();
    //     } catch (error) {
    //         if (error instanceof HttpError && error.status === 403) {
    //             this.showError("You are not authorized to create a department.");
    //             return;
    //         }

    //         this.showError((error as Error).message);
    //     } finally {
    //         BusyIndicator.hide();
    //     }
    // }

    // public onEditEmployee() {
    //     const employee = this.getSelectedEmployeeData();

    //     if (!employee) {
    //         this.showError("Please select an employee record on the table.");
    //         return;
    //     }

    //     this.initialEmployeeData = { ...employee };
    //     this.createEmployeeModel({ ...employee });
    //     this.fragment.openDialog("homepage.employee.EditEmployee");
    // }

    // public async onCompleteEditEmployee() {
    //     const data = this.json.getModelData<Employee>("employee");
    //     const { employeeID, ...current } = data;
    //     const { employeeID: _, ...initial } = this.initialEmployeeData;

    //     const payload = this.getChanges(initial, current);

    //     if (!Object.keys(payload).length) {
    //         this.showError("No changes were made.");
    //         return;
    //     }

    //     const hasError = await SimpleFormValidator.hasError(this.getById<SimpleForm>("sfEditEmployee"));

    //     if (hasError) {
    //         this.showError("Please correct the highlighted fields.");
    //         return;
    //     }

    //     BusyIndicator.show(0);

    //     try {
    //         const http = new HttpClient();

    //         await http.patch<Employee, Partial<Omit<Employee, "employeeID">>>(`/employee/${employeeID}`, payload);

    //         this.fragment.closeDialog();
    //         this.loadEmployees();
    //     } catch (error) {
    //         if (error instanceof HttpError && error.status === 403) {
    //             this.showError("You are not authorized to update an employee.");
    //             return;
    //         }

    //         this.showError((error as Error).message);
    //     } finally {
    //         BusyIndicator.hide();
    //     }
    // }

    // public onEditDepartment() {
    //     const department = this.getSelectedDepartmentData();

    //     if (!department) {
    //         this.showError("Please select a department record on the table.");
    //         return;
    //     }

    //     this.initialDepartmentData = { ...department };
    //     this.createDepartmentModel({ ...department });
    //     this.fragment.openDialog("homepage.department.EditDepartment");
    // }

    // public async onCompleteEditDepartment() {
    //     const data = this.json.getModelData<Department>("department");
    //     const { departmentID, ...current } = data;
    //     const { departmentID: _, ...initial } = this.initialDepartmentData;

    //     const payload = this.getChanges(initial, current);

    //     if (!Object.keys(payload).length) {
    //         this.showError("No changes were made.");
    //         return;
    //     }

    //     const hasError = await SimpleFormValidator.hasError(this.getById<SimpleForm>("sfEditDepartment"));

    //     if (hasError) {
    //         this.showError("Please correct the highlighted fields.");
    //         return;
    //     }

    //     BusyIndicator.show(0);

    //     try {
    //         const http = new HttpClient();

    //         await http.patch<Department, Partial<Omit<Department, "departmentID">>>(`/department/${departmentID}`, payload);

    //         this.fragment.closeDialog();
    //         this.loadDepartments();
    //     } catch (error) {
    //         if (error instanceof HttpError && error.status === 403) {
    //             this.showError("You are not authorized to update a department.");
    //             return;
    //         }

    //         this.showError((error as Error).message);
    //     } finally {
    //         BusyIndicator.hide();
    //     }
    // }

    // public onDeleteEmployee() {
    //     const employee = this.getSelectedEmployeeData();

    //     if (!employee) {
    //         this.showError("Please select an employee record on the table.");
    //         return;
    //     }

    //     this.showConfirm("The selected employee will be permanently deleted. Would you like to continue?", async () => {
    //         BusyIndicator.show(0);

    //         try {
    //             const http = new HttpClient();

    //             await http.delete(`/employee/${employee.employeeID}`);

    //             this.loadEmployees();
    //         } catch (error) {
    //             if (error instanceof HttpError && error.status === 403) {
    //                 this.showError("You are not authorized to delete an employee.");
    //                 return;
    //             }

    //             this.showError((error as Error).message);
    //         } finally {
    //             BusyIndicator.hide();
    //         }
    //     });
    // }

    // public onDeleteDepartment() {
    //     const department = this.getSelectedDepartmentData();

    //     if (!department) {
    //         this.showError("Please select a department record on the table.");
    //         return;
    //     }

    //     this.showConfirm("The selected department will be permanently deleted. Would you like to continue?", async () => {
    //         BusyIndicator.show(0);

    //         try {
    //             const http = new HttpClient();

    //             await http.delete(`/department/${department.departmentID}`);

    //             this.loadDepartments();
    //         } catch (error) {
    //             if (error instanceof HttpError && error.status === 403) {
    //                 this.showError("You are not authorized to delete a department.");
    //                 return;
    //             }

    //             this.showError((error as Error).message);
    //         } finally {
    //             BusyIndicator.hide();
    //         }
    //     });
    // }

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
        });
    }

    // public onNewEmployeeAddress() {
    //     this.createEmployeeAddressModel({
    //         employeeID: this.selectedEmployeeID,
    //         employeeName: this.selectedEmployeeName,
    //         addressID: null,
    //         countryCode: null,
    //         city: null,
    //         postalCode: null,
    //         street: null,
    //         houseNumber: null,
    //         additionalAddressLine: null
    //     });

    //     this.employeeAddressFragment.openDialog("homepage.employee.NewEmployeeAddress");
    // }

    // public async onCreateNewEmployeeAddress() {
    //     const hasError = await SimpleFormValidator.hasError(this.getById<SimpleForm>("sfNewEmployeeAddress"));

    //     if (hasError) {
    //         this.showError("Please correct the highlighted fields.");
    //         return;
    //     }

    //     BusyIndicator.show(0);

    //     const data = this.json.getModelData<EmployeeAddressFinalData>("employeeAddress");

    //     try {
    //         const http = new HttpClient();
    //         const { employeeID, employeeName, ...payload } = data;

    //         await http.post<EmployeeAddress, EmployeeAddressCreate>(`/employee/${this.selectedEmployeeID}/address`, payload);

    //         this.employeeAddressFragment.closeDialog();
    //         this.loadEmployeeAddresses();
    //     } catch (error) {
    //         if (error instanceof HttpError && error.status === 403) {
    //             this.showError("You are not authorized to create an employee address.");
    //             return;
    //         }

    //         this.showError((error as Error).message);
    //     } finally {
    //         BusyIndicator.hide();
    //     }
    // }

    // public onEditEmployeeAddress() {
    //     const employeeAddress = this.getSelectedEmployeeAddressData();

    //     if (!employeeAddress) {
    //         this.showError("Please select an employee address record on the table.");
    //         return;
    //     }

    //     const initialAddressData = {
    //         employeeName: this.selectedEmployeeName,
    //         ...employeeAddress
    //     };

    //     this.initialEmployeeAddressData = initialAddressData;
    //     this.createEmployeeAddressModel({ ...initialAddressData });
    //     this.employeeAddressFragment.openDialog("homepage.employee.EditEmployeeAddress");
    // }

    // public async onCompleteEditEmployeeAddress() {
    //     const data = this.json.getModelData<EmployeeAddressFinalData>("employeeAddress");
    //     const { employeeID, employeeName, addressID, ...current } = data;
    //     const { employeeID: _employeeID, employeeName: _employeeName, addressID: _addressID, ...initial } = this.initialEmployeeAddressData;

    //     const payload = this.getChanges(initial, current);

    //     if (!Object.keys(payload).length) {
    //         this.showError("No changes were made.");
    //         return;
    //     }

    //     const hasError = await SimpleFormValidator.hasError(this.getById<SimpleForm>("sfEditEmployeeAddress"));

    //     if (hasError) {
    //         this.showError("Please correct the highlighted fields.");
    //         return;
    //     }

    //     BusyIndicator.show(0);

    //     try {
    //         const http = new HttpClient();

    //         await http.patch<EmployeeAddress, Partial<Omit<EmployeeAddress, "employeeID" | "addressID">>>(
    //             `/employee/${employeeID}/address/${addressID}`, payload
    //         );

    //         this.employeeAddressFragment.closeDialog();
    //         this.loadEmployeeAddresses();
    //     } catch (error) {
    //         if (error instanceof HttpError && error.status === 403) {
    //             this.showError("You are not authorized to update an employee address.");
    //             return;
    //         }

    //         this.showError((error as Error).message);
    //     } finally {
    //         BusyIndicator.hide();
    //     }
    // }

    // public onDeleteEmployeeAddress() {
    //     const employeeAddress = this.getSelectedEmployeeAddressData();

    //     if (!employeeAddress) {
    //         this.showError("Please select an employee address record on the table.");
    //         return;
    //     }

    //     this.showConfirm("The selected employee address will be permanently deleted. Would you like to continue?", async () => {
    //         BusyIndicator.show(0);

    //         try {
    //             const http = new HttpClient();

    //             await http.delete(`/employee/${this.selectedEmployeeID}/address/${employeeAddress.addressID}`);

    //             this.loadEmployeeAddresses();
    //         } catch (error) {
    //             if (error instanceof HttpError && error.status === 403) {
    //                 this.showError("You are not authorized to delete an employee address.");
    //                 return;
    //             }

    //             this.showError((error as Error).message);
    //         } finally {
    //             BusyIndicator.hide();
    //         }
    //     });
    // }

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
}