const {test, expect} = require("@playwright/test")


test.beforeEach('Login Client Dashboard', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder('email@example.com').fill('rag.ja28@gmail.com');
    await page.getByPlaceholder('enter your passsword').fill('@Test1234');
    await page.getByRole('button',{name: 'Login'}).click();
    await expect(page).toHaveURL(/dashboard/)
})

test('Add to cart (w/ looping practices)', async({page})=>
{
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
    await expect(page.locator('.cartSection h3')).toHaveText(productName);
})

test('2 Products in Cart (w/ looping practices and assertion', async({page})=>
{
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
    


})