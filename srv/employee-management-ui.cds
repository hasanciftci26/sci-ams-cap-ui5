using {
    Employees         as DBEmployees,
    EmployeeAddresses as DBEmployeeAddresses,
    Departments       as DBDepartments,
    EmployeesApi      as DBEmployeesApi
} from '../db/employee-models';

using from './annotations/employee-management/authorization/ui';

@requires: 'authenticated-user'
@path    : 'employee-management/ui'
service EmployeeManagementUi {
    entity Employees          as select from DBEmployees;
    entity EmployeeAddresses  as select from DBEmployeeAddresses;
    entity Departments        as select from DBDepartments;

    @readonly
    entity EmployeesSystemApi as select from DBEmployeesApi;

    entity EmployeesUserApi   as select from DBEmployeesApi;
};
