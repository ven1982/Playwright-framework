import { test, expect } from '@playwright/test';

test(`Verify File Upload Functionality`, async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/upload");

    await page.getByRole('button', { name: 'Choose File' })
        .setInputFiles("./UploadTestFiles/PDF_Test_file.pdf");

    await page.getByRole('button', { name: 'Upload' }).click();

    await expect(page.locator('//h3')).toHaveText('File Uploaded!');
    const message = await page.locator('//h3').textContent();

    await expect(page.locator('//div[@id="uploaded-files"]')).toHaveText('PDF_Test_file.pdf');
    
    await page.locator('//div[@id="uploaded-files"]')
        .screenshot({ path: 'screenshots/fileupload.png', animations: 'disabled', type: 'png' });

    await page.locator('[class="no-js"]')
        .screenshot({ path: 'screenshots/fileuploadfull.png', fullPage: true, animations: 'disabled', type: 'png' });

    console.log(message);
})

