import { test, expect } from '@playwright/test';
import { generateUserData } from '../Data/userRegistrationdData.js';

    test('Verify user registration with dynamic data', async ({ page }) => {
    test.setTimeout(60_000);

    // Generate dynamic user data
    const userData = generateUserData();

    await page.goto('https://automationexercise.com/login');

    await page.getByRole('textbox', { name: 'name' }).fill(userData.firstName + ' ' + userData.lastName);
    await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill(userData.email);
    await page.getByRole('button', { name: 'Signup' }).click();
    await page.getByRole('radio', { name: 'Mr.' }).check();
    await page.getByRole('textbox', { name: 'Name *', exact: true }).fill(userData.firstName);
    await page.getByRole('textbox', { name: 'Password *' }).fill(userData.password);
    await page.locator('#days').selectOption(userData.Day);
    await page.locator('#months').selectOption(userData.Month);
    await page.locator('#years').selectOption(userData.Year);
    await page.getByRole('checkbox', { name: 'Sign up for our newsletter!' }).check();
    await page.getByRole('checkbox', { name: 'Receive special offers from' }).check();
    await page.getByRole('textbox', { name: 'First name *' }).fill(userData.firstName);
    await page.getByRole('textbox', { name: 'Last name *' }).fill(userData.lastName);
    await page.getByRole('textbox', { name: 'Company', exact: true }).fill(userData.company);
    await page.getByRole('textbox', { name: 'Address * (Street address, P.' }).fill(userData.address);
    await page.getByRole('textbox', { name: 'Address 2' }).fill(userData.address2);
    await page.getByLabel('Country *').selectOption('Australia');
    await page.getByRole('textbox', { name: 'State *' }).fill(userData.state);
    await page.getByRole('textbox', { name: 'City * Zipcode *' }).fill(userData.city);
    await page.locator('#zipcode').fill(userData.zipCode);
    await page.getByRole('textbox', { name: 'Mobile Number *' }).fill(userData.mobileNumber);

    await page.getByRole('button', { name: 'Create Account' }).click();
    await expect(page.getByRole('heading', { name: 'Account Created!' })).toBeVisible();
    await page.getByRole('link', { name: 'Continue' }).click();

});