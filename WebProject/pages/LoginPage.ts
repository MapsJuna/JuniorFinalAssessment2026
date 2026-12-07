
import { Page, Locator } from "playwright";

export class LoginPage {

    async clickOpenLogin() {
        await this.openLoginButton.click();
    }

    async enterEmail(email: string) {
        await this.emailField.fill(email);
    }

    async enterPassword(password: string) {
        await this.passwordField.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
        await this.page.waitForLoadState("domcontentloaded");
    }

    async clickSignUpHere() {

        console.log("Checking Sign Up Here locator");

        console.log("Matching elements:", await this.signUpLink.count());

        await this.signUpLink.click({ timeout: 5000 });

        console.log("Sign Up Here clicked successfully");

    }


    private page: Page;

    openLoginButton: Locator;
    emailField: Locator;
    passwordField: Locator;
    loginButton: Locator;
    signUpLink: Locator;

    constructor(page: Page) {

        this.page = page;

        this.openLoginButton = this.page.getByRole("button", { name: "Login" });

        this.emailField = this.page.getByPlaceholder("Email");

        this.passwordField = this.page.locator("#login-password");

        this.loginButton = this.page.locator("#login-submit");

        this.signUpLink = this.page.getByText("Sign Up Here", { exact: true });
    }
}
