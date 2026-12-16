using {
    Employees         as DBEmployees,
    EmployeeAddresses as DBEmployeeAddresses,
    Departments       as DBDepartments
} from '../db/employee-models';

using from './annotations/employee-management/authorization/system-api';

@requires: 'system-user'
@path    : 'employee-management/system-api'
service EmployeeManagementSystemApi {
    @readonly
    entity Employees         as
        select from DBEmployees {
            *,
            virtual requestedBy : String(255)
        };

    @readonly
    entity EmployeeAddresses as
        select from DBEmployeeAddresses {
            *,
            virtual requestedBy : String(255)
        };

    @readonly
    entity Departments       as
        select from DBDepartments {
            *,
            virtual requestedBy : String(255)
        };
};
