
import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../utils/world";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";


Given("the user opens the website and clicks Login", async function (this: CustomWorld) {

    await this.page.goto("https://ndosisimplifiedautomation.vercel.app/");

    const loginPage = new LoginPage(this.page);

    await loginPage.clickOpenLogin();

});


When("the user enters a valid email and password", async function (this: CustomWorld) {

    const loginPage = new LoginPage(this.page);

    await loginPage.enterEmail("ngwanak@gmail.com");

    await loginPage.enterPassword("Mets@cool");

});


When("the user clicks the login button", async function (this: CustomWorld) {

    const loginPage = new LoginPage(this.page);

    await loginPage.clickLogin();


});

Then("the dashboard should be displayed", async function (this: CustomWorld) {

    const homePage = new HomePage(this.page);

    const dashboardDisplayed = await homePage.isDashboardDisplayed();

    if (!dashboardDisplayed) {
        throw new Error("Dashboard was not displayed after login");
    }

});

