import { test, expect } from '@playwright/test';


test.beforeEach(async ({ page }) => {
    await page.goto('https://www.playwrightautomation.com/practice.html?');
});

test('Verify inputtext fields and submit', async ({ page }) => {

    const nameInput = page.getByTestId('input-name');
    const emailInput = page.getByTestId('input-email');
    const addressInput = page.getByTestId('input-address');
    const submitButton = page.getByTestId('btn-submit-text-inputs');
    const statusMessage = page.getByTestId('text-inputs-status');

    //verify all input fields are empty
    await expect(nameInput).toHaveValue('');
    await expect(emailInput).toHaveValue('');
    await expect(addressInput).toHaveValue('');

    //Enter values into input fields
    await nameInput.fill('John Doe');
    await emailInput.fill('john.doe@example.com');
    await addressInput.fill('123 Main St');

    //click submit button
    await submitButton.click();
    await expect(statusMessage).toHaveText('submitted');

    //fetch the values from input fields and verify
    const nameValue = await nameInput.inputValue();
    const emailValue = await emailInput.inputValue();
    const addressValue = await addressInput.inputValue();

    console.log('Name:', nameValue);
    console.log('Email:', emailValue);
    console.log('Address:', addressValue);

    //validate the fetched values with the expected values
    await expect(nameValue).toBe('John Doe');
    await expect(emailValue).toBe('john.doe@example.com');
    await expect(addressValue).toBe('123 Main St');

});

test('Verify validation meesage when email is empty', async ({ page }) => {

    const nameInput = page.getByTestId('input-name');
    const emailInput = page.getByTestId('input-email');
    const addressInput = page.getByTestId('input-address');
    const submitButton = page.getByTestId('btn-submit-text-inputs');
    const emailerror = page.getByTestId('error-email');

    await nameInput.fill('John Doe');
    await emailInput.fill('');
    await addressInput.fill('123 Main St');

    await submitButton.click();
    await expect(emailerror).toHaveText('Email is required.');

    const emailerrorValue = await emailerror.textContent();
    console.log('Email error message is:', emailerrorValue);

});

test('Verify radio button selections', async ({ page }) => {

    const maleRadio = page.getByTestId('radio-male');
    const femaleRadio = page.getByTestId('radio-female');
    const nonbinaryRadio = page.getByTestId('radio-nonbinary');

    //verify all radio button are unchecked by default
    await expect(maleRadio).not.toBeChecked();
    await expect(femaleRadio).not.toBeChecked();
    await expect(nonbinaryRadio).not.toBeChecked();

    //check male radio button and verify
    await maleRadio.check();
    await expect(maleRadio).toBeChecked();
    await expect(femaleRadio).not.toBeChecked();
    await expect(nonbinaryRadio).not.toBeChecked();

    console.log('Male radio button is selected:', await maleRadio.isChecked());
});


test('Verify checkbox selections', async ({ page }) => {

    const selectAllCheckbox = page.getByTestId('checkbox-select-all');
    const days = [
        page.getByTestId('checkbox-sunday'),
        page.getByTestId('checkbox-monday'),
        page.getByTestId('checkbox-tuesday'),
        page.getByTestId('checkbox-wednesday'),
        page.getByTestId('checkbox-thursday'),
        page.getByTestId('checkbox-friday'),
        page.getByTestId('checkbox-saturday')
    ]

    //verify all checkboxes are unchecked by default
    await expect(selectAllCheckbox).not.toBeChecked();
    for (const day of days) {
        await expect(day).not.toBeChecked()
    };

    //verify select all checkbox functionality
    await selectAllCheckbox.check();
    await expect(selectAllCheckbox).toBeChecked();
    for (const day of days) {
        await expect(day).toBeChecked()
    };
    console.log('SelectAll checkboxes status is:', await selectAllCheckbox.isChecked());

    //unckeck first checkbox
    await days[0].uncheck();
    console.log('First checkbox status is:', await days[0].isChecked());

    //verify selct all is in indeterminate state
    await expect(selectAllCheckbox).toHaveJSProperty('indeterminate', true);
    const indeterminateState = await selectAllCheckbox.evaluate((checkbox) => checkbox.indeterminate);
    console.log('SelectAll checkbox indeterminate state is:', indeterminateState);

    //verify individual checkboxes are still checked
    for (let i = 1; i < days.length; i++) {
        await expect(days[i]).toBeChecked()
    }
    console.log('All other checkboxes status are:', await Promise.all(days.slice(1).map(day => day.isChecked())));

    //verify uncheck all other checkboxes and verify select all is unchecked
    for (let i = 1; i < days.length; i++) {
        await days[i].uncheck();
    }
    await expect(selectAllCheckbox).not.toBeChecked();
    console.log('SelectAll checkbox status is:', await selectAllCheckbox.isChecked());
});

test('Verify dropdown selections', async ({ page }) => {
    const countryDropdown = page.getByTestId('dropdown-country');

    //navigate to the page and verify the dropdown is visible
    await countryDropdown.selectOption({ label: 'Canada' });
    //await page.waitForTimeout(7000); //wait for 7 second to ensure the dropdown is fully loaded

    //wait until the dropdown value is not empty
    //await page.waitForFunction((dropdown) => dropdown.value !== '', countryDropdown);

    //select a country from the dropdown
    await expect(countryDropdown).toHaveValue('canada');
    const selectedValue = await countryDropdown.inputValue();

    //wait until the selected value is updated
    //await page.waitForFunction((dropdown, value) => dropdown.value === value, countryDropdown, selectedValue);

    //wait until the selected value is updated
    console.log('Selected country is:', selectedValue);


});