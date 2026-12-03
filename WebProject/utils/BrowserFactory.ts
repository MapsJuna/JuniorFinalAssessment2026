import { chromium, type Browser } from "playwright";



export class BrowserFactory {


    static async startBrowser(browserChoice: string): Promise<Browser> {

        let browser: Browser;

        switch (browserChoice.toLowerCase()) {

            case "chrome":
                browser = await chromium.launch({
                    channel: "chrome",
                    headless: false,
                    slowMo: 1000
                });
                break;

            case "edge":
                browser = await chromium.launch({
                    channel: "msedge",
                    headless: false,
                    slowMo: 1000
                });
                break;

            default:
                throw new Error("Unsupported browser: " + browserChoice);
        }

        return browser;
    }

}
