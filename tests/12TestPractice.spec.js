//practice page: https://rahulshettyacademy.com/angularpractice/

const {test, expect} = require("@playwright/test")

test('TC_001 - Verify functions are working on Home Page', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.locator('.form-group').filter({ has: page.getByText('Name')}).getByRole('textbox').fill('James Alico');
    await page.locator('.form-group').filter({ has: page.getByText('Email')}).getByRole('textbox').fill('rag.ja28@gmai.com');
    await page.getByPlaceholder('Password').fill('@Test1234');
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByRole('combobox',{name: 'Gender'}).selectOption('Male');
    await page.getByLabel('Employed').check();
    await expect(page.getByLabel('Employed')).toBeChecked();
    await page.locator('input[name="bday"]').fill('1991-02-28');
    await expect(page.locator('input[name="bday"]')).toHaveValue('1991-02-28');
    await page.getByRole('button',{name:'Submit'}).click();
    await expect(page.getByText('The Form has been submitted successfully!.')).toBeVisible();
    await expect(page).toHaveURL(/angularpractice/);
});


test('TC_002 - Verify clicking "Shop" button if accessible', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await expect(page).toHaveURL(/angularpractice/);
    await page.getByText('Shop').click();
    await expect(page).toHaveURL(/shop/);
    await expect(page.locator('app-card').first()).toBeVisible();

});

test('TC_003 - Verify clicking "Shop" button then "Home" button if will go back to Home Screen', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await expect(page).toHaveURL(/angularpractice/);
    await page.getByText('Shop').click();
    await expect(page).toHaveURL(/shop/);
    await expect(page.locator('app-card').first()).toBeVisible();
    await page.getByRole('link', { name: 'Home', exact: true }).click();
    await expect(page.getByRole('heading', {name:'Protractor Tutorial'})).toBeVisible();
    await expect(page).toHaveURL(/angularpractice/);

});

test('TC_004 - Verify clicking add to cart to a product', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await expect(page).toHaveURL(/angularpractice/);
    await page.getByText('Shop').click();
    await expect(page).toHaveURL(/shop/);
    await expect(page.locator('app-card').first()).toBeVisible();
    const productName = 'Nokia Edge';
    await page.locator('app-card').filter({ hasText: productName}).getByRole('button',{name:'Add '}).click();
    await expect(page.getByText('Checkout')).toContainText('1');
});

test('TC_005 - Verify product is inside checkout after add to cart', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await expect(page).toHaveURL(/angularpractice/);
    await page.getByText('Shop').click();
    await expect(page).toHaveURL(/shop/);
    await expect(page.locator('app-card').first()).toBeVisible();
    const productName = 'Blackberry';
    await page.locator('app-card').filter({ hasText: productName}).getByRole('button',{name:'Add '}).click();
    await expect(page.getByText('Checkout')).toContainText('1');
    await page.getByText('Checkout').click();
    await expect(page.getByText('Product')).toBeVisible();
    await expect(page.locator('tbody tr').filter({hasText:productName})).toBeVisible();

});

test('TC_006 - Verify Remove button is working inside checkout', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await expect(page).toHaveURL(/angularpractice/);
    await page.getByText('Shop').click();
    await expect(page).toHaveURL(/shop/);
    await expect(page.locator('app-card').first()).toBeVisible();
    const productName = 'iphone X';
    await page.locator('app-card').filter({ hasText: productName}).getByRole('button',{name:'Add '}).click();
    await expect(page.getByText('Checkout')).toContainText('1');
    await page.getByText('Checkout').click();
    await expect(page.getByText('Product')).toBeVisible();

    const productRow = page.locator('tbody tr').filter({ hasText: productName });
    await expect(productRow).toBeVisible();
    await productRow.getByRole('button', { name: 'Remove' }).click();
    await expect(page.locator('tbody tr').filter({ hasNotText: productName }));
});

test('TC_007 - Verify complete checkout of product', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await expect(page).toHaveURL(/angularpractice/);
    await page.getByText('Shop').click();
    await expect(page).toHaveURL(/shop/);
    await expect(page.locator('app-card').first()).toBeVisible();
    const productName = 'Samsung Note 8';
    await page.locator('app-card').filter({ hasText: productName}).getByRole('button',{name:'Add '}).click();
    await expect(page.getByText('Checkout')).toContainText('1');
    await page.getByText('Checkout').click();
    await expect(page.getByText('Product')).toBeVisible();
    await expect(page.locator('tbody tr').filter({hasText:productName})).toBeVisible();
    await page.getByRole('button', {name: ' Checkout '}).click();

    await expect(page.getByLabel('Please choose your delivery location.')).toBeVisible();
    const loc = "Malate, Manila, Philippines"
    const checkbox = page.getByRole('checkbox', { name: 'I agree with the term & Conditions' })
    await page.getByRole('textbox').pressSequentially(loc);
    await checkbox.check({force:true});
    await expect(page.getByRole('textbox')).toHaveValue(loc);
    await expect(checkbox).toBeChecked();
    await page.getByRole('button',{name: 'Purchase'}).click();
    await expect(page.getByText('Thank you! Your order will be delivered in next few weeks :-).')).toBeVisible({timeout: 8000});

});