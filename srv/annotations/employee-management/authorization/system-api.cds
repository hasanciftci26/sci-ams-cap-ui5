using EmployeeManagementSystemApi from '../../../employee-management-system-api';

annotate EmployeeManagementSystemApi.Employees with @(restrict: [{
    grant: 'READ',
    to   : 'SystemApiEmployee'
}]);

annotate EmployeeManagementSystemApi.EmployeeAddresses with @(restrict: [{
    grant: 'READ',
    to   : 'SystemApiEmployee'
}]);

annotate EmployeeManagementSystemApi.Departments with @(restrict: [{
    grant: 'READ',
    to   : 'SystemApiDepartment'
}]);
