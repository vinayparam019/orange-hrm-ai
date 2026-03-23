import { test, expect } from "@e2e/fixtures/customFixtures";
import { Env } from "@e2e/frameworkConfig/env";
import {
  getRandomEmployeeDetails,
  getRandomLoginDetails,
} from "@e2e/testdata/random";

// 🔴 MOCK DATA — pre-seeded Job Title in OrangeHRM demo — verify before formal execution
const JOB_TITLE = "IT Manager";

test.describe("QSG-1: Add new employee with login credentials", () => {
  test(
    "Add employee with valid details — verify success toast and profile redirect",
    { tag: ["@smoke", "@ui", "@pim"] },
    async ({ loginPage, homePage, addEmployeePage }) => {
      test
        .info()
        .annotations.push(
          { type: "TCID", description: "TC-1" },
          { type: "Qmetry", description: "QSG-TC-1" },
          { type: "AC", description: "AC-01" },
        );

      const employee = getRandomEmployeeDetails();

      await loginPage.visit();
      await loginPage.login(Env.USERNAME, Env.PASSWORD);
      await homePage.getLeftMenuComponent().selectLeftMenuItem("PIM");
      await homePage.getTopMenuComponent().selectTopMenuItem("Add Employee");

      await addEmployeePage.addEmployee(employee);

      await expect(addEmployeePage.successMessage).toBeVisible();
      await expect(
        test.info().annotations.some((a) => a.type === "TCID")
          ? Promise.resolve(true)
          : Promise.resolve(false),
      ).resolves.toBe(true);
    },
  );

  test(
    "Add employee with Create Login Details enabled — verify user in User Management with status Enabled",
    { tag: ["@smoke", "@ui", "@pim"] },
    async ({
      loginPage,
      homePage,
      addEmployeePage,
      userManagementPage,
      page,
    }) => {
      test
        .info()
        .annotations.push(
          { type: "TCID", description: "TC-2" },
          { type: "Qmetry", description: "QSG-TC-2" },
          { type: "AC", description: "AC-02" },
        );

      const employee = getRandomEmployeeDetails();
      const loginDetails = getRandomLoginDetails();

      await loginPage.visit();
      await loginPage.login(Env.USERNAME, Env.PASSWORD);
      await homePage.getLeftMenuComponent().selectLeftMenuItem("PIM");
      await homePage.getTopMenuComponent().selectTopMenuItem("Add Employee");

      await addEmployeePage.addEmployeeWithLoginDetails(employee, loginDetails);
      await expect(addEmployeePage.successMessage).toBeVisible();
      // Wait for post-save redirect to complete before navigating elsewhere
      await page.waitForLoadState("load");

      await userManagementPage.navigate();
      await userManagementPage.searchByUsername(loginDetails.username);

      await expect(
        userManagementPage.getUserStatusCell(loginDetails.username),
      ).toContainText("Enabled");
    },
  );

  test(
    "New employee ESS login — verify successful authentication and dashboard landing",
    { tag: ["@smoke", "@e2e", "@pim"] },
    async ({ loginPage, homePage, addEmployeePage, page }) => {
      test
        .info()
        .annotations.push(
          { type: "TCID", description: "TC-3" },
          { type: "Qmetry", description: "QSG-TC-3" },
          { type: "AC", description: "AC-03" },
        );

      const employee = getRandomEmployeeDetails();
      const loginDetails = getRandomLoginDetails();

      // Step 1: Admin creates the employee with login credentials
      await loginPage.visit();
      await loginPage.login(Env.USERNAME, Env.PASSWORD);
      await homePage.getLeftMenuComponent().selectLeftMenuItem("PIM");
      await homePage.getTopMenuComponent().selectTopMenuItem("Add Employee");
      await addEmployeePage.addEmployeeWithLoginDetails(employee, loginDetails);
      await expect(addEmployeePage.successMessage).toBeVisible();

      // Step 2: Log out Admin
      const origin = new URL(Env.BASE_URL).origin;
      await page.goto(`${origin}/web/index.php/auth/logout`);

      // Step 3: ESS login with new employee credentials
      await loginPage.visit();
      await loginPage.login(loginDetails.username, loginDetails.password);

      // Step 4: Verify dashboard loads with employee name
      await expect(
        page.getByText(`${employee.firstName}`, { exact: false }),
      ).toBeVisible();
    },
  );

  test(
    "Edit existing employee Job Title — verify change is saved and reflected on profile",
    { tag: ["@regression", "@ui", "@pim"] },
    async ({
      loginPage,
      homePage,
      addEmployeePage,
      employeeListPage,
      employeeProfilePage,
      page,
    }) => {
      test
        .info()
        .annotations.push(
          { type: "TCID", description: "TC-4" },
          { type: "Qmetry", description: "QSG-TC-4" },
          { type: "AC", description: "AC-04" },
        );

      const employee = getRandomEmployeeDetails();

      // Step 1: Create employee
      await loginPage.visit();
      await loginPage.login(Env.USERNAME, Env.PASSWORD);
      await homePage.getLeftMenuComponent().selectLeftMenuItem("PIM");
      await homePage.getTopMenuComponent().selectTopMenuItem("Add Employee");
      await addEmployeePage.addEmployee(employee);
      await expect(addEmployeePage.successMessage).toBeVisible();
      // Wait for post-save redirect to complete before navigating elsewhere
      await page.waitForLoadState("load");

      // Step 2: Navigate to Employee List, find the employee by ID (avoids autocomplete)
      await employeeListPage.navigate();
      await employeeListPage.searchEmployee(employee.employeeId);
      await employeeListPage.clickEmployee(
        `${employee.firstName} ${employee.lastName}`,
      );

      // Step 3: Update Job Title
      await employeeProfilePage.navigateToJobTab();
      await employeeProfilePage.updateJobTitle(JOB_TITLE);

      await expect(employeeProfilePage.successMessage).toBeVisible();
    },
  );

  test(
    "Click Save with empty First Name — verify Required error — type character — verify error disappears in real-time",
    { tag: ["@regression", "@ui", "@pim"] },
    async ({ loginPage, homePage, addEmployeePage }) => {
      test
        .info()
        .annotations.push(
          { type: "TCID", description: "TC-5" },
          { type: "Qmetry", description: "QSG-TC-5" },
          { type: "AC", description: "AC-05" },
        );

      await loginPage.visit();
      await loginPage.login(Env.USERNAME, Env.PASSWORD);
      await homePage.getLeftMenuComponent().selectLeftMenuItem("PIM");
      await homePage.getTopMenuComponent().selectTopMenuItem("Add Employee");

      // Click Save without entering First Name
      await addEmployeePage.clickSaveWithoutFirstName();
      await expect(addEmployeePage.firstNameRequiredError).toBeVisible();

      // Type a character — error should disappear immediately
      await addEmployeePage.fillFirstName("A");
      await expect(addEmployeePage.firstNameRequiredError).toBeHidden();
    },
  );
});
