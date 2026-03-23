export interface EmployeeDetails {
  firstName: string;
  middleName: string;
  lastName: string;
  employeeId: string;
}

export interface EmployeeLoginDetails {
  username: string;
  password: string;
  status: "Enabled" | "Disabled";
}
