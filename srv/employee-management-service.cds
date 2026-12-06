using from './annotations/authorization/employee-management-authorizations';
using {
    Employees         as DBEmployees,
    EmployeeAddresses as DBEmployeeAddresses,
    Departments       as DBDepartments
} from '../db/employee-management-models';

@requires: 'authenticated-user'
service EmployeeManagement {
    entity Employees         as select from DBEmployees;
    entity EmployeeAddresses as select from DBEmployeeAddresses;
    entity Departments       as select from DBDepartments;
};
