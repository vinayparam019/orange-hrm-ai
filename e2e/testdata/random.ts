import { EmployeeDetails, EmployeeLoginDetails } from "./orangeHrmInterfaces";
import { faker } from "@faker-js/faker";

export function getRandomEmployeeDetails(): EmployeeDetails {
  return {
    firstName: faker.person.firstName(),
    middleName: faker.person.middleName(),
    lastName: faker.person.lastName(),
    employeeId: faker.number.int(1000).toString(),
  };
}

export function getRandomLoginDetails(): EmployeeLoginDetails {
  const suffix = faker.string.alphanumeric(6);
  return {
    username: `user_${suffix}`,
    password: `Admin@${faker.number.int({ min: 1000, max: 9999 })}`,
    status: "Enabled",
  };
}
