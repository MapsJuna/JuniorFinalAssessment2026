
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


});

When("the admin logs in", async function (this: CustomWorld) {

    const loginPage = new LoginPage(this.page);

    const admin = getAdminCredentials();

    await loginPage.enterEmail(admin.email);

    console.log(
        "Email length immediately after entering email:",
        (await loginPage.emailField.inputValue()).length
    );

    await loginPage.enterPassword(admin.password);

    console.log(
        "Email length after entering password:",
        (await loginPage.emailField.inputValue()).length
    );

    const enteredEmail = await loginPage.emailField.inputValue();
    const enteredPassword = await loginPage.passwordField.inputValue();

    console.log("Email locator count:", await loginPage.emailField.count());
    console.log("Email field ID:", await loginPage.emailField.getAttribute("id"));
    console.log("Email field name:", await loginPage.emailField.getAttribute("name"));
    console.log("Email field type:", await loginPage.emailField.getAttribute("type"));

    console.log("Email exact match:", enteredEmail === admin.email);

    console.log(
        "Email match after trimming:",
        enteredEmail.trim() === admin.email.trim()
    );

    console.log(
        "Email match ignoring case:",
        enteredEmail.trim().toLowerCase() === admin.email.trim().toLowerCase()
    );

    console.log("Password exact match:", enteredPassword === admin.password);

    console.log("Configured email length:", admin.email.length);
    console.log("Entered email length:", enteredEmail.length);

    await loginPage.clickLogin();

    console.log(
        "Message displayed after login:",
        await this.page.locator("body").innerText()
    );

    console.log(
        "Login form still visible:",
        await loginPage.emailField.isVisible()
    );

    console.log(
        "Password field still visible:",
        await loginPage.passwordField.isVisible()
    );

    console.log("URL after admin login:", this.page.url());

    const welcomeMessage = this.page.getByText(/Welcomeback,/i);

    console.log(
        "Welcome message count:",
        await welcomeMessage.count()


    );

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
});