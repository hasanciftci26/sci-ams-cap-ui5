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
};

entity EmployeeAddresses : cuid, CountryAspect {
    key employeeID            : Employees:ID;
        city                  : String(150) not null;
        postalCode            : String(150) not null;
        street                : String(150) not null;
        houseNumber           : String(150) not null;
        additionalAddressLine : String(150);
};

entity Departments : cuid {
    name : String(100) not null;
};
