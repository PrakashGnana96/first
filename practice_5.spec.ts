import { test , expect } from '@playwright/test';

test ("demo testing site" , async ({ page }) => {

    const url = "https://demoqa.com/automation-practice-form";
    const email = "demopractice@omail.com";
    const firstName =  "Tiny";
    const lastName =  "Spark";
    
    await page.goto(url);
    await expect(page).toHaveURL(url);
    await page.getByPlaceholder("First Name").fill(firstName);
    await page.locator("#lastName").fill(lastName);
    await page.locator('.mr-sm-2.form-control[placeholder="name@example.com"]').fill(email);
    await page.getByText( 'Male' , { exact : true}).click();
    await page.getByPlaceholder("Mobile Number").fill("9988776625");

    const dobInput = page.locator("input#dateOfBirthInput");
    await dobInput.click();
    await dobInput.press("Control+A"); // Use "Meta+A" if on macOS
    await dobInput.fill("21 Dec 2026");
    await dobInput.press("Enter");

    await page.locator('#uploadPicture').setInputFiles('C:/Users/Prakash/Desktop/Capture.PNG');
    await page.getByPlaceholder('Current Address').fill('123 Main Street, Visakhapatnam');
    await page.locator('#state').click();
    await page.getByText('NCR', { exact: true }).click();

    await page.locator('#city').click();
    await page.getByText('Delhi', { exact: true }).click();

    await page.locator('#submit').click();
    const modalTitle = page.locator('#example-modal-sizes-title-lg');
    await expect(modalTitle).toBeVisible();
    await expect(modalTitle).toHaveText('Thanks for submitting the form');

    const resultsTable = page.locator('.table-responsive');
    await expect(resultsTable).toContainText(`${firstName} ${lastName}`);
    await expect(resultsTable).toContainText(email);
    await expect(resultsTable).toContainText('9988776625');
    await expect(resultsTable).toContainText('Capture.PNG');
    await expect(resultsTable).toContainText('NCR Delhi');


    await page.pause();
});//Sucessfully Done!!
