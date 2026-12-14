
import { test, expect } from '@playwright/test';
import { readExcel } from '../utils/excelReader.js';
import { LoginURL } from '../pages/LoginURL.js';
import { LoginCredentials } from '../pages/LoginCredentials.js';
import { ExitPage } from '../pages/ExitPage.js';

// Read Excel test data
const testData = readExcel('./Data/LoginData.xlsx', 'Sheet1');

//console.log('Excel data:', testData);
console.log('Is Array:', Array.isArray(testData[0]));

test.describe('Login Tests', () => {

    for (const data of testData) {
        // Execute only test cases marked as yes
        if (data.run?.toLowerCase() !== 'yes') continue;
        test(`Login test for - ${data.username}`, async ({ page }) => {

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
                await exit.logout.click();    

            }

        });

    }

});
