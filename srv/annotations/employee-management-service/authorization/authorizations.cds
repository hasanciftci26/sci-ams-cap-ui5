using EmployeeManagement from '../../../employee-management-service';

annotate EmployeeManagement.Employees with @(restrict: [
    {
        grant: '*',
        to   : 'EmployeeMasterDataAdmin'
    },
    {
        grant: '*',
        to   : 'EmployeeMasterDataAdminDE',
        where: (countryCode = 'DE')
    },
    {
        grant: '*',
        to   : 'EmployeeMasterDataAdminTR',
        where: (countryCode = 'TR')
    },
    {
        grant: '*',
        to   : 'EmployeeMasterDataAdminRegional',
        where: (countryCode = $user.userRegion)
    },
    {
        grant: 'READ',
        to   : 'EmployeeMasterDataViewer'
    },
    {
        grant: 'READ',
        to   : 'EmployeeMasterDataViewerDE',
        where: (countryCode = 'DE')
    },
    {
        grant: 'READ',
        to   : 'EmployeeMasterDataViewerTR',
        where: (countryCode = 'TR')
    }
]);

annotate EmployeeManagement.Employees with @ams.attributes: {countryCode: (countryCode)};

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

annotate EmployeeManagement.Departments with @(restrict: [
    {
        grant: '*',
        to   : 'DepartmentMasterDataAdmin'
    },
    {
        grant: 'READ',
        to   : 'DepartmentMasterDataViewer'
    }
]);
