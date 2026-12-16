using {
    Employees         as DBEmployees,
    EmployeeAddresses as DBEmployeeAddresses,
    Departments       as DBDepartments
} from '../db/employee-models';

using from './annotations/employee-management/authorization/user-api';

@requires: 'authenticated-user'
@path    : 'employee-management/user-api'
service EmployeeManagementUserApi {
    entity Employees         as
        select from DBEmployees {
            *,
            virtual requestedBy : String(255)
        };

    entity EmployeeAddresses as
        select from DBEmployeeAddresses {
            *,
            virtual requestedBy : String(255)
        };

    entity Departments       as
        select from DBDepartments {
            *,
            virtual requestedBy : String(255)
        };
};
