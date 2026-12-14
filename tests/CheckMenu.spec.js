
import { test, expect } from '@playwright/test';
import { readExcel } from '../utils/excelReader.js';
import { LoginURL } from '../pages/LoginURL.js';
import { LoginCredentials } from '../pages/LoginCredentials.js';
import { ExitPage } from '../pages/ExitPage.js';

// Read Excel test data
const testData = readExcel('./Data/LoginData.xlsx', 'Sheet1');

const data = testData[0]; // Access the first object in the array


test.describe('Check Menu Items after Login', () => {


    test(`Login Menu items test for - ${data.username}`, async ({ page }) => {

        // Navigate to Login URL
        const login = new LoginURL(page);
        await login.gotoLoginURL(data.URL);

        // Enter Login Credentials
        const credentials = new LoginCredentials(page);
        await credentials.username.fill(data.username);
        await credentials.password.fill(data.password);
        await credentials.loginbutton.click();

        // Error handling
        const errorMessage = page.locator('[data-test="error"]');

        if (await errorMessage.isVisible()) {

            console.log(
                'Login Error:',
                await errorMessage.textContent()
            );

            await expect(errorMessage).toHaveText(
                'Epic sadface: Sorry, this user has been locked out.'
            );

        } else {

            console.log('No login error displayed. Login successful.');

            // Navigate to Exit page after successful login
            const exit = new ExitPage(page);
            await exit.openmenu.click();
            await expect(exit.bmmenu).toBeVisible();
            await exit.bmmenu
                .screenshot({
                    path: 'screenshots/login.png',
                    //fullPage: true,
                    animations: 'disabled',
                    type: 'png'
                });

            await expect(exit.allitems).toHaveText("All Items");
            await expect(exit.catalog).toHaveText("Dynamic Catalog");
            await expect(exit.about).toHaveText("About");
            await expect(exit.logout).toHaveText("Logout");
            await expect(exit.reset).toHaveText("Reset App State");

//display menu items in console
            const allitemsValue = await exit.allitems.textContent();
            const catalogValue = await exit.catalog.textContent();
            const aboutValue = await exit.about.textContent();
            const logoutValue = await exit.logout.textContent();
            const resetValue = await exit.reset.textContent();

            console.log('Menu items vales are:', allitemsValue, ',',catalogValue, ',',aboutValue, ',',logoutValue, ',',resetValue);
            

        // Logout after verification
            await exit.logout.click();

        }

    });

});
