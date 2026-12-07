
import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { BrowserFactory } from "./BrowserFactory";
import { CustomWorld } from "./world";

setDefaultTimeout(30000);

Before(async function (this: CustomWorld) {

    this.browser = await BrowserFactory.startBrowser("chrome");

    this.context = await this.browser.newContext();

    this.page = await this.context.newPage();

    this.page.on("requestfailed", request => {
        console.log(
            "FAILED REQUEST:",
            request.method(),
            request.url(),
            request.failure()?.errorText
        );
    });

    this.page.on("response", response => {
        if (response.status() >= 400) {
            console.log(
                "FAILED RESPONSE:",
                response.status(),
                response.url()
            );
        }
    });

});

After(async function (this: CustomWorld) {

    await this.browser.close();

});
