using EmployeeManagement from '../../../employee-management-service';

annotate EmployeeManagement.EmployeeAddresses with @(restrict: [
    {
        grant: '*',
        to   : 'EmployeeAddressAdmin'
    },
    {
        grant: 'READ',
        to   : 'EmployeeAddressViewer'
    }
]);