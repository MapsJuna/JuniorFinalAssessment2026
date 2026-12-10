import { Page, Locator } from "playwright";

export class AdminUsersPage {

    private page: Page;

    searchUsersField: Locator;
    userRow!: Locator;
    menuButton: Locator;
    adminPanelButton: Locator;
    usersButton: Locator;


    constructor(page: Page) {

        this.page = page;

        this.searchUsersField = this.page.getByPlaceholder("Search Users");


        this.menuButton = this.page.getByRole("button", {name: "Menu"});

        this.adminPanelButton = this.page.getByRole("button", {name: /Admin Panel/});

        this.usersButton = this.page.getByRole("button", {name: "👥 Users", exact: true});

    }

    async clickMenu() {
        console.log("Current URL:", this.page.url());

        console.log(
            "Menu button count:",
            await this.menuButton.count()
        );

        if (await this.menuButton.count() > 0) {
            console.log(
                "Menu button visible:",
                await this.menuButton.isVisible()
            );

            console.log(
                "Menu button enabled:",
                await this.menuButton.isEnabled()
            );
        }

        await this.menuButton.click();

        console.log("Menu button clicked successfully.");
    }

    async clickAdminPanel() {
        await this.adminPanelButton.click();
    }

    async clickUsers() {
        await this.usersButton.click();
    }

    async searchUser(email: string) {

        await this.searchUsersField.fill(email);

    }

    async findUserRow(email: string) {

        this.userRow = this.page.locator("tr").filter({hasText: email});

    }

    async verifyUserExists() {

        const count = await this.userRow.count();


        if (count !== 1) {
            throw new Error("User was not found or multiple users were matched");
        }

    }
    async activateUser(email: string) {

        await this.findUserRow(email);

        const inactiveStatus = this.userRow.getByRole("button", { name: /Inactive/ });

        this.page.once("dialog", async dialog => {
            await this.page.waitForTimeout(3000);
            await dialog.accept();
        });

        await inactiveStatus.click({ timeout: 5000 });


    }

    async verifyUserIsActive() {

        const activeStatus = this.userRow.getByRole("button", { name: /Active/ });

        await activeStatus.waitFor({ state: "visible" });

        console.log("User row text:", await this.userRow.innerText());

        console.log("User row HTML:", await this.userRow.innerHTML());


    }

    async promoteUserToAdmin(email: string) {
        await this.findUserRow(email);

        const roleDropdown = this.userRow.locator("select").nth(1);

        this.page.once("dialog", async dialog => {
            console.log("Dialog message:", dialog.message());
            await dialog.accept();
        });

        await roleDropdown.selectOption("admin");

        await this.page.waitForTimeout(2000);

        console.log("Role after promotion:", await roleDropdown.inputValue());
    }

    async clickLogout() {
        await this.page.getByRole("button", { name: /Back to Website/i }).click();

        console.log("Back to Website clicked.");

        await this.menuButton.click();

        console.log("Menu opened.");

        this.page.once("dialog", async dialog => {
            console.log("Logout confirmation:", dialog.message());
            await dialog.accept();
        });

        await this.page.getByRole("button", { name: "🚪 Logout" }).click();

        console.log("Logout confirmed.");
    }

    async verifyUserIsAdmin(email: string) {
        await this.findUserRow(email);

        const roleDropdown = this.userRow.locator("select").nth(1);
        const selectedRole = await roleDropdown.inputValue();

        if (selectedRole !== "admin") {
            throw new Error("User was not promoted to Admin");
        }
    }


}
