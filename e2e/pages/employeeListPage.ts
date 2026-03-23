import { Page } from "@playwright/test";
import { Env } from "../frameworkConfig/env";

class EmployeeListPage {
  constructor(private readonly page: Page) {}

  // Employee ID is a plain text input — no autocomplete, reliable for targeted search
  private readonly employeeIdSearch = this.page
    .locator("div.oxd-input-group")
    .filter({ hasText: "Employee Id" })
    .locator("input");
  private readonly searchButton = this.page.getByRole("button", {
    name: "Search",
  });

  async navigate() {
    const origin = new URL(Env.BASE_URL).origin;
    await this.page.goto(`${origin}/web/index.php/pim/viewEmployeeList`);
  }

  async searchEmployee(employeeId: string) {
    await this.employeeIdSearch.fill(employeeId);
    await this.searchButton.click();
    await this.page.waitForLoadState("load");
  }

  async clickEmployee(name: string) {
    // OrangeHRM rows have no <a> links — click the edit (pencil) button in Actions column
    const parts = name.trim().split(/\s+/);
    const firstName = parts[0];
    const lastName = parts[parts.length - 1];
    await this.page
      .getByRole("row")
      .filter({ hasText: firstName })
      .filter({ hasText: lastName })
      .getByRole("button")
      .first()
      .click();
  }
}

export default EmployeeListPage;
