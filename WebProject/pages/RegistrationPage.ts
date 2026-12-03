
import { Page, Locator } from "playwright";

export class RegistrationPage {

    private page: Page;

    firstNameField: Locator;
    lastNameField: Locator;
    emailField: Locator;
    passwordField: Locator;
    confirmPasswordField: Locator;
    groupDropdown: Locator;
    createAccountButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.firstNameField = this.page.getByPlaceholder("First Name");

        this.lastNameField = this.page.getByPlaceholder("Last Name");

        this.emailField = this.page.getByPlaceholder("Email");

        this.passwordField = this.page.getByPlaceholder("Password", { exact: true });

        this.confirmPasswordField = this.page.getByPlaceholder("Confirm Password");

        this.groupDropdown = this.page.getByRole("combobox");

        this.createAccountButton = this.page.getByRole("button", { name: "Create Account" });
    }

    async enterFirstName(firstName: string) {
        await this.firstNameField.fill(firstName);
    }

    async enterLastName(lastName: string) {
        await this.lastNameField.fill(lastName);
    }

    async enterEmail(email: string) {
        await this.emailField.fill(email);
    }

    async enterPassword(password: string) {
        await this.passwordField.fill(password);
    }

    async enterConfirmPassword(password: string) {
        await this.confirmPasswordField.fill(password);
    }

    async selectGroup(group: string) {
        await this.groupDropdown.selectOption({ label: group });
    }

    async isGroupAvailable(group: string) {
        return await this.groupDropdown.locator("option").filter({ hasText: group }).count();
    }

    async clickCreateAccount() {
        await this.createAccountButton.click();
    }
}
