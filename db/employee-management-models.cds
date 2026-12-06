using {cuid} from '@sap/cds/common';

aspect CountryAspect {
    countryCode : String(2) not null;
};

entity Employees : CountryAspect {
    key ID           : String(12);
        firstName    : String(40) not null;
        lastName     : String(40) not null;
        dateOfBirth  : Date not null;
        departmentID : Departments:ID not null;
        toAddresses  : Composition of many EmployeeAddresses
                           on toAddresses.toEmployee = $self;
        toDepartment : Association to one Departments
                           on toDepartment.ID = $self.departmentID;
};

entity EmployeeAddresses : cuid, CountryAspect {
    key employeeID            : Employees:ID;
        city                  : String(150) not null;
        postalCode            : String(150) not null;
        street                : String(150) not null;
        houseNumber           : String(150) not null;
        additionalAddressLine : String(150);
        toEmployee            : Association to one Employees
                                    on toEmployee.ID = $self.employeeID;
};

entity Departments : cuid {
    name : String(100) not null;
};
