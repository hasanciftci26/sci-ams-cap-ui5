using from './annotations/employee-management-service/authorization/authorizations';

using {
    Employees         as DBEmployees,
    EmployeeAddresses as DBEmployeeAddresses,
    Departments       as DBDepartments,
    RemoteEmployees   as DBRemoteEmployees
} from '../db/employee-management-models';

@requires: 'authenticated-user'
service EmployeeManagement {
    entity Employees                as select from DBEmployees;
    entity EmployeeAddresses        as select from DBEmployeeAddresses;
    entity Departments              as select from DBDepartments;

    @readonly
    entity RemoteEmployeesTechnical as select from DBRemoteEmployees;

    @readonly
    entity RemoteEmployeesPrincipal as select from DBRemoteEmployees;
};
