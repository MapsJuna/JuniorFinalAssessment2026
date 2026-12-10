
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../utils/world";
import { LoginPage } from "../pages/LoginPage";
import { RegistrationPage } from "../pages/RegistrationPage";
import { generateUserData } from "../testData/userData";
import { AdminUsersPage } from "../pages/AdminUsersPage";


function getAdminCredentials() {

    let config = "";

    // Only read config.properties if environment variables are missing
    if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {

        const configPath = resolve(
            process.cwd(),
            "../APIProject/config.properties"
        );

        config = readFileSync(configPath, "utf-8");
    }

    const getValue = (key: string) => {
        const line = config.split(/\r?\n/)
            .find(line => line.trim().startsWith(`${key}=`));

        return line?.split("=").slice(1).join("=").trim() || "";
    };

    const email = process.env.ADMIN_EMAIL || getValue("admin.email");
    const password = process.env.ADMIN_PASSWORD || getValue("admin.password");

    if (!email || !password) {
        throw new Error("Admin credentials are missing.");
    }

    return { email, password };
}


Given("the user opens the website and navigates to registration", async function (this: CustomWorld) {

    await this.page.goto("https://ndosisimplifiedautomation.vercel.app/");

    const loginPage = new LoginPage(this.page);

    await loginPage.clickOpenLogin();

    await loginPage.clickSignUpHere();

});


When("the user enters unique registration details", async function (this: CustomWorld) {

    this.userData = generateUserData();

    const registrationPage = new RegistrationPage(this.page);

    console.log("Current URL:", this.page.url());

    console.log("First name field count:", await registrationPage.firstNameField.count());

    console.log("First name field visible:", await registrationPage.firstNameField.isVisible());

    console.log("Entering first name...");
    await registrationPage.enterFirstName(this.userData.firstName);

    console.log("Entering last name...");
    await registrationPage.enterLastName(this.userData.lastName);

    console.log("Entering email...");
    await registrationPage.enterEmail(this.userData.email);

    console.log("Entering password...");
    await registrationPage.enterPassword(this.userData.password);

    console.log("Confirming password...");
    await registrationPage.enterConfirmPassword(this.userData.password);

    console.log("Registration details entered successfully.");

});


When("the user selects the Do Not Use group", async function (this: CustomWorld) {

    const registrationPage = new RegistrationPage(this.page);

    console.log(
        "Do Not Use group:",
        await registrationPage.isGroupAvailable("Do Not Use (2026)")
    );

    await registrationPage.selectGroup("Do Not Use (2026)");

});


When("the user clicks the create account button", async function (this: CustomWorld) {

    const registrationPage = new RegistrationPage(this.page);

    await registrationPage.clickCreateAccount();

});


Then("the user should be redirected to the login screen", async function (this: CustomWorld) {

    const loginPage = new LoginPage(this.page);

    const loginScreenDisplayed = await loginPage.emailField.isVisible();

    if (!loginScreenDisplayed) {
        throw new Error("Registration did not redirect to the login screen");

    }

    await this.page.screenshot({
        path: "screenshots/01-registration-complete.png",
        fullPage: true
    });

});




When("the admin logs in", async function (this: CustomWorld) {

    const loginPage = new LoginPage(this.page);
    const admin = getAdminCredentials();

    await loginPage.enterPassword(admin.password);

    await loginPage.enterEmail(admin.email);

    console.log(
        "ADMIN EMAIL MATCH:",
        (await loginPage.emailField.inputValue()) === admin.email
    );
    await loginPage.clickLogin();

    const welcomeMessage = this.page.getByText(/Welcomeback,/i);

    await welcomeMessage.waitFor({
        state: "visible",
        timeout: 10000
    });

});


When("the admin opens the Menu", async function (this: CustomWorld) {

    const adminUsersPage = new AdminUsersPage(this.page);

    await adminUsersPage.clickMenu();

});


When("the admin opens Admin Panel", async function (this: CustomWorld) {

    const adminUsersPage = new AdminUsersPage(this.page);

    await adminUsersPage.clickAdminPanel();

});


When("the admin opens Users", async function (this: CustomWorld) {

    const adminUsersPage = new AdminUsersPage(this.page);

    await adminUsersPage.clickUsers();

});


When("the admin searches for the newly registered user", async function (this: CustomWorld) {

    const adminUsersPage = new AdminUsersPage(this.page);

    await adminUsersPage.searchUser(this.userData.email);

});


Then("the newly registered user should appear in the table", async function (this: CustomWorld) {

    const adminUsersPage = new AdminUsersPage(this.page);

    await adminUsersPage.findUserRow(this.userData.email);

    await adminUsersPage.verifyUserExists();

});


When("the admin activates the newly registered user", async function (this: CustomWorld) {

    const adminUsersPage = new AdminUsersPage(this.page);

    await adminUsersPage.activateUser(this.userData.email);

});


Then("the newly registered user should be active", async function (this: CustomWorld) {

    const adminUsersPage = new AdminUsersPage(this.page);

    await adminUsersPage.findUserRow(this.userData.email);

    await adminUsersPage.verifyUserIsActive();

});


When("the admin promotes the newly registered user to Admin", async function (this: CustomWorld) {

    const adminUsersPage = new AdminUsersPage(this.page);

    await adminUsersPage.promoteUserToAdmin(this.userData.email);

});


Then("the newly registered user should have the Admin role", async function (this: CustomWorld) {

    const adminUsersPage = new AdminUsersPage(this.page);

    await adminUsersPage.verifyUserIsAdmin(this.userData.email);

    await this.page.screenshot({
        path: "screenshots/02-admin-role-assigned.png",
        fullPage: true
    });

});

When("the admin logs out", async function (this: CustomWorld) {
    const adminUsersPage = new AdminUsersPage(this.page);
    await adminUsersPage.clickLogout();
});

When("the newly registered user logs in", async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);

    console.log("Opening login screen...");
    await loginPage.clickOpenLogin();

    console.log("Waiting for email field...");
    await loginPage.emailField.waitFor({ state: "visible", timeout: 10000 });

    console.log("Entering new user email...");
    await loginPage.enterEmail(this.userData.email);


    console.log("Entering new user password...");
    await loginPage.enterPassword(this.userData.password);

    console.log("Clicking login...");
    await loginPage.clickLogin();

    console.log("New user login button clicked.");
});

Then("the newly registered user should be logged in", async function (this: CustomWorld) {
    const welcomeMessage = this.page.getByText(/Welcome\s*back,?\s*Junior/i);
    await welcomeMessage.waitFor({ state: "visible", timeout: 10000 });
    await this.page.getByRole("button", { name: "Menu" }).waitFor({ state: "visible", timeout: 10000 });
    await this.page.screenshot({
        path: "screenshots/03-new-user-login.png",
        fullPage: true
    });
});

Then("the newly registered user should have access to the Admin Panel", async function (this: CustomWorld) {
    const adminUsersPage = new AdminUsersPage(this.page);

    await adminUsersPage.clickMenu();

    const adminPanelVisible = await adminUsersPage.adminPanelButton.isVisible();

    if (!adminPanelVisible) {
        throw new Error("New user does not have access to the Admin Panel");

    }

    await this.page.screenshot({
        path: "screenshots/04-new-user-admin-access.png",
        fullPage: true
    });
});