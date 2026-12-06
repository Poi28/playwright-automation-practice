const {test, expect} = require("@playwright/test")


test.beforeEach('Login Client Dashboard', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder('email@example.com').fill('rag.ja28@gmail.com');
    await page.getByPlaceholder('enter your passsword').fill('@Test1234');
    await page.getByRole('button',{name: 'Login'}).click();
    await expect(page).toHaveURL(/dashboard/)
})

test('Add to cart to checkout (w/ looping practices)', async({page})=>
{
    test.setTimeout(60000); //this whole flow is long

    const product = page.locator('.card-body');
    await expect(product.first()).toBeVisible(); //assertion for products are loaded
    const productName = 'ZARA COAT 3';
    const titles = await page.locator('.card-body b').allTextContents();
    console.log(titles);
    
    const count = await product.count();
    for(let i=0; i < count; ++i)
    {
    if(await product.nth(i).locator('b').textContent() === productName)
    {
        await product.nth(i).locator("text= Add to Cart").click();
        break;
    }
    }

    await expect(page.getByRole('button',{name: 'Cart 1'})).toBeVisible();
    await expect(page).toHaveURL(/dashboard/);
    await page.getByRole('button',{name: 'Cart 1'}).click();
    await expect(page).toHaveURL(/cart/);
    await expect(page.locator('.cartSection h3')).toHaveText(productName);

    //checkout
    await page.getByRole('button',{name: 'Checkout'}).click();
    await expect(page.locator('.item__title')).toContainText(productName);
    await expect(page).toHaveURL(/order\?prop/);
    await page.getByRole('combobox').first().selectOption('02');
    await page.getByRole('combobox').last().selectOption('28');
    await page.locator('input.input.txt').nth(1).pressSequentially('123');
    await page.locator('input.input.txt').nth(2).pressSequentially('Rag Ja');
    await page.locator('input.input.txt').nth(3).pressSequentially('rahulshettyacademy');
    await page.getByRole('button',{name:'Apply Coupon'}).click();
    await expect(page.getByText('Coupon Applied')).toBeVisible();// wait for Coupon Applied to appear
    const suggTextbox = page.getByPlaceholder('Select Country')
    const suggValue = page.locator('span.ng-star-inserted').getByText('Philippines', {exact: true});
    await suggTextbox.pressSequentially('Phil');
    await expect(suggValue).toBeVisible();
    await suggValue.click();
    await expect(suggTextbox).toHaveValue('Philippines');
    await expect(page).toHaveURL(/order\?prop/);
    await page.getByText('Place Order').click(); //Place Order is an <a> element not a button
    await expect(page).toHaveURL(/thanks\?prop/);
    await expect(page.locator(".box.box-ext.order-summary-box")).toContainText(productName);
    await page.getByRole('button',{name:'HOME'}).click();
    await expect(page).toHaveURL(/dashboard/);
    await page.getByRole('button',{name:' ORDERS'}).click();
    await expect(page).toHaveURL(/myorders/);
    await expect(page.getByRole('table')).toContainText(productName);
})

test('2 Products in Cart to checkout (w/ looping practices and assertion)', async({page})=>
{
    test.setTimeout(60000); //this whole flow is long
    //product1
    const product = page.locator('.card-body');
    await expect(product.first()).toBeVisible();
    const productName = 'ZARA COAT 3';
    const titles = await page.locator('.card-body b').allTextContents();
    console.log(titles);
    
    const count = await product.count();
    for(let i=0; i < count; ++i)
    {
    if(await product.nth(i).locator('b').textContent() === productName)
    {
        await product.nth(i).locator("text= Add to Cart").click();
        break;
    }
    }

    await expect(page.getByRole('button',{name: 'Cart 1'})).toBeVisible();
    await expect(page).toHaveURL(/dashboard/);
    await page.getByRole('button',{name: 'Cart 1'}).click();
    await expect(page).toHaveURL(/cart/);

    const cartItems = await page.locator('.cartSection h3').allTextContents();
    console.log(cartItems);

    await expect(page.locator('.cartSection h3')).toHaveText(productName);
    


    //product 2
    await page.getByRole('button',{name:'HOME'}).click();
    const productName2 = 'ADIDAS ORIGINAL';
    const count1 = await product.count();
    for(let i=0;i < count1; ++i)
    {
    if(await product.nth(i).locator('b').textContent() === productName2)
    {
        await product.nth(i).locator("text= Add to Cart").click();
        break;
    }
    }

    await expect(page.getByRole('button',{name: 'Cart 2'})).toBeVisible();
    await expect(page).toHaveURL(/dashboard/);
    await page.getByRole('button',{name: 'Cart 2'}).click();
    await expect(page).toHaveURL(/cart/);
    const cartItems2 = await page.locator('.cartSection h3').allTextContents();
    console.log(cartItems2);
    await expect(page.locator('.cartSection h3')).toHaveText([productName,productName2]);
    
    //checkout
    await page.getByRole('button',{name: 'Checkout'}).click();
    await expect(page.locator('.item__title').filter({ hasText: productName })).toBeVisible();
    await expect(page.locator('.item__title').filter({ hasText: productName2 })).toBeVisible();
    await expect(page).toHaveURL(/order\?prop/);
    await page.getByRole('combobox').first().selectOption('02');
    await page.getByRole('combobox').last().selectOption('28');
    await page.locator('input.input.txt').nth(1).pressSequentially('123');
    await page.locator('input.input.txt').nth(2).pressSequentially('Rag Ja');
    await page.locator('input.input.txt').nth(3).pressSequentially('rahulshettyacademy');
    await page.getByRole('button',{name:'Apply Coupon'}).click();
    await expect(page.getByText('Coupon Applied')).toBeVisible();// wait for Coupon Applied to appear
    const suggTextbox = page.getByPlaceholder('Select Country')
    const suggValue = page.locator('span.ng-star-inserted').getByText('Philippines', {exact: true});
    await suggTextbox.pressSequentially('Phil');
    await expect(suggValue).toBeVisible();
    await suggValue.click();
    await expect(suggTextbox).toHaveValue('Philippines');
    await expect(page).toHaveURL(/order\?prop/);
    await page.getByText('Place Order').click(); //Place Order is an <a> element not a button
    await expect(page).toHaveURL(/thanks\?prop/);
    await expect(page.locator(".box.box-ext.order-summary-box")).toContainText(productName);
    await expect(page.locator(".box.box-ext.order-summary-box")).toContainText(productName2);
    await page.getByRole('button',{name:'HOME'}).click();
    await expect(page).toHaveURL(/dashboard/);
    await page.getByRole('button',{name:' ORDERS'}).click();
    await expect(page).toHaveURL(/myorders/);
    const table1 = page.getByRole('table');
    await expect(table1).toContainText(productName);
    await expect(table1).toContainText(productName2);
    console.log(await table1.innerText());

})