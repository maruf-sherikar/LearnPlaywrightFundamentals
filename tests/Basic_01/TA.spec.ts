import {test, expect} from '@playwright/test';

test("Navoigating to the website", async ({ page }) => {
    await page.goto("https://www.google.com/");

});

test("BCP: in app.vwo.com two roles", async ({ browser }) => {
    
    let adminContext = await browser.newContext();
    let userContext = await browser.newContext();
    let guestContext = await browser.newContext();



    let adminPage = await adminContext.newPage();
    await adminPage.goto("https://chatgpt.com/");

    let userPage = await userContext.newPage();
    await userPage.goto("https://www.google.com/");

    let guestPage = await guestContext.newPage();
    await guestPage.goto("https://chatgpt.com/");



    await guestPage.close();
    await userPage.close();
    await adminPage.close();
});


