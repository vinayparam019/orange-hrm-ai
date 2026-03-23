import { test as base } from "@playwright/test";
import LoginPage from "@pages/loginPage";
import HomePage from "@pages/homePage";
import AddEmployeePage from "@pages/addEmployeePage";
import UserManagementPage from "@pages/userManagementPage";
import EmployeeListPage from "@pages/employeeListPage";
import EmployeeProfilePage from "@pages/employeeProfilePage";

interface PageFixtures {
  loginPage: LoginPage;
  homePage: HomePage;
  addEmployeePage: AddEmployeePage;
  userManagementPage: UserManagementPage;
  employeeListPage: EmployeeListPage;
  employeeProfilePage: EmployeeProfilePage;
}

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  addEmployeePage: async ({ page }, use) => {
    await use(new AddEmployeePage(page));
  },
  userManagementPage: async ({ page }, use) => {
    await use(new UserManagementPage(page));
  },
  employeeListPage: async ({ page }, use) => {
    await use(new EmployeeListPage(page));
  },
  employeeProfilePage: async ({ page }, use) => {
    await use(new EmployeeProfilePage(page));
  },
});

export { expect } from "@playwright/test";
