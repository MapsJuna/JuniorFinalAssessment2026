
import { Page, Locator } from "playwright";

export class HomePage {

    private page: Page;

    welcomeMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.welcomeMessage = this.page.getByText(/Welcomeback,/i);
    }

    async isDashboardDisplayed() {
        try {
            await this.welcomeMessage.waitFor({
                state: "visible",
                timeout: 30000
            });
            return true;
        } catch {
            return false;
        }
    }
}
