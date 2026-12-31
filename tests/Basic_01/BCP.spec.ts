import {chromium, BrowserContext, Page, Browser} from "playwright";

async function run (){


    // level 1 : Launch Browser
    let browser : Browser = await chromium.launch({ headless: false});
    console.log("Browser launched", browser);

    // Level 2 : Craete Context
    let context : BrowserContext = await browser.newContext();
    console.log("Context Created", context);

    // Level 3 :  Open Page
    let page : Page = await context.newPage();
    console.log("page opened", page);


    // Cleanup - reverse order
    await page.close();
    await context.close();
    await browser.close();

}