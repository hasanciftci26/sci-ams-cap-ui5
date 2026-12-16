using EmployeeManagementUserApi from '../../../employee-management-user-api';

annotate EmployeeManagementUserApi.Employees with @(restrict: [{
    grant: 'READ',
    to   : 'UserApiEmployee'
}]);

annotate EmployeeManagementUserApi.EmployeeAddresses with @(restrict: [{
    grant: 'READ',
    to   : 'UserApiEmployee'
}]);

annotate EmployeeManagementUserApi.Departments with @(restrict: [{
    grant: 'READ',
    to   : 'UserApiDepartment'
}]);
