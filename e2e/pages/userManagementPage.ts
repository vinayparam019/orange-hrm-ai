import { Page } from "@playwright/test";
import { Env } from "../frameworkConfig/env";

class UserManagementPage {
  constructor(private readonly page: Page) {}

  private readonly usernameSearchBox = this.page
    .locator("div.oxd-input-group:has-text('Username') input")
    .first();
  private readonly searchButton = this.page.getByRole("button", {
    name: "Search",
  });

  async navigate() {
    const origin = new URL(Env.BASE_URL).origin;
    await this.page.goto(`${origin}/web/index.php/admin/viewSystemUsers`);
  }

  async searchByUsername(username: string) {
    await this.usernameSearchBox.fill(username);
    await this.searchButton.click();
  }

  getUserStatusCell(username: string) {
    return this.page
      .getByRole("row", { name: new RegExp(username) })
      .getByRole("cell")
      .nth(4);
  }
}

export default UserManagementPage;
