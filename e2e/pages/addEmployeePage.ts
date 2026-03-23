import { Page } from "@playwright/test";
import {
  EmployeeDetails,
  EmployeeLoginDetails,
} from "../testdata/orangeHrmInterfaces";

class AddEmployeePage {
  constructor(private readonly page: Page) {}

  private readonly firstNameTextBox = this.page.getByRole("textbox", {
    name: "First Name",
  });
  private readonly lastNameTextBox = this.page.getByRole("textbox", {
    name: "Last Name",
  });
  private readonly middleNameTextBox = this.page.getByRole("textbox", {
    name: "Middle Name",
  });
  private readonly idTextBox = this.page
    .locator("form")
    .getByRole("textbox")
    .nth(3);
  private readonly saveButton = this.page.getByRole("button", { name: "Save" });

  // Login details section (visible after toggle)
  private readonly usernameTextBox = this.page.locator(
    "div.oxd-input-group:has-text('Username') input",
  );
  private readonly passwordTextBox = this.page
    .locator("div.oxd-input-group:has-text('Password') input")
    .first();
  private readonly confirmPasswordTextBox = this.page.locator(
    "div.oxd-input-group:has-text('Confirm Password') input",
  );

  public readonly successMessage = this.page.getByText(/Successfully Saved/i);

  // "Required" error specific to First Name field
  public readonly firstNameRequiredError = this.page
    .locator("input.orangehrm-firstname")
    .locator("xpath=../..")
    .locator(".oxd-input-field-error-message");

  async addEmployee(employeeDetails: EmployeeDetails) {
    await this.firstNameTextBox.fill(employeeDetails.firstName);
    await this.lastNameTextBox.fill(employeeDetails.lastName);
    await this.middleNameTextBox.fill(employeeDetails.middleName);
    await this.idTextBox.fill(employeeDetails.employeeId);
    await this.saveButton.click();
  }

  async addEmployeeWithLoginDetails(
    employeeDetails: EmployeeDetails,
    loginDetails: EmployeeLoginDetails,
  ) {
    await this.firstNameTextBox.fill(employeeDetails.firstName);
    await this.lastNameTextBox.fill(employeeDetails.lastName);
    await this.middleNameTextBox.fill(employeeDetails.middleName);
    await this.idTextBox.fill(employeeDetails.employeeId);

    // Toggle requires JS click — span intercepts pointer events in Vue
    await this.page.evaluate(() => {
      (document.querySelector("span.oxd-switch-input") as HTMLElement)?.click();
    });
    await this.usernameTextBox.waitFor({ state: "visible" });

    await this.usernameTextBox.fill(loginDetails.username);
    if (loginDetails.status === "Enabled") {
      await this.page
        .getByRole("radio", { name: "Enabled" })
        .click({ force: true });
    } else {
      await this.page
        .getByRole("radio", { name: "Disabled" })
        .click({ force: true });
    }
    await this.passwordTextBox.fill(loginDetails.password);
    await this.confirmPasswordTextBox.fill(loginDetails.password);
    await this.saveButton.click();
  }

  async clickSaveWithoutFirstName() {
    await this.saveButton.click();
  }

  async fillFirstName(value: string) {
    await this.firstNameTextBox.fill(value);
  }
}

export default AddEmployeePage;
