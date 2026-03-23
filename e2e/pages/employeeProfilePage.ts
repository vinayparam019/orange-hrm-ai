import { Page } from "@playwright/test";

class EmployeeProfilePage {
  constructor(private readonly page: Page) {}

  private readonly jobTab = this.page.getByRole("link", { name: "Job" });
  private readonly jobTitleDropdown = this.page
    .locator(".oxd-input-group")
    .filter({ hasText: /Job Title/ })
    .locator(".oxd-select-wrapper");
  private readonly saveButton = this.page
    .getByRole("button", { name: "Save" })
    .first();

  public readonly successMessage = this.page.getByText(/Successfully Updated/i);

  async navigateToJobTab() {
    await this.jobTab.click();
  }

  async updateJobTitle(jobTitle: string) {
    await this.jobTitleDropdown.click();
    await this.page.getByRole("option", { name: jobTitle }).click();
    await this.saveButton.click();
  }
}

export default EmployeeProfilePage;
