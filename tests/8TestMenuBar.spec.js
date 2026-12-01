const {test, expect} = require ("@playwright/test")

test.beforeEach('Login to Saucedemo', async({page})=>
{
    await page.goto("https://www.saucedemo.com/");
    await expect(page.locator('.login_logo')).toHaveText('Swag Labs');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name: 'Login'}).click();
    await expect(page).toHaveURL(/inventory/);

})

test('TC_01 - Validate if Menu Bar and Logout button is working', async({page})=>
{
    await page.getByRole('button',{name:'Open Menu'}).click();
    await expect(page.locator('div.bm-menu')).toBeVisible(); //assert meny bar is visible
    await expect(page).toHaveURL(/inventory/); //assert that were still in the inventory page
    await page.getByRole('button',{name:'Logout'}).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/'); //assert were in saucedemo login page
    await expect(page.locator('.login_logo')).toHaveText('Swag Labs');
})

test('TC_02 - Validate if Dynamic Catalog is working then logout', async({page})=>
{
    await page.getByRole('button',{name:'Open Menu'}).click();
    await expect(page.locator('div.bm-menu')).toBeVisible(); //assert menu bar is visible
    await expect(page).toHaveURL(/inventory/); //assert that were still in the inventory page
    await page.getByRole('button',{name:'Dynamic Catalog'}).click(); 
    await expect(page.locator('div.bm-item')).toBeVisible(); //assert dynamic catalog menu is visible
    await expect(page).toHaveURL(/inventory/); //assert that were still in the inventory page
    await page.getByRole('button',{name:'Logout'}).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/'); //assert were in saucedemo login page
    await expect(page.locator('.login_logo')).toHaveText('Swag Labs');
})

test('TC_03a - Validate Lazy Load', async({page})=>
{
    await page.getByRole('button',{name:'Open Menu'}).click();
    await expect(page.locator('div.bm-menu')).toBeVisible(); //assert menu bar is visible
    await expect(page).toHaveURL(/inventory/); //assert that were still in the inventory page
    await page.getByRole('button',{name:'Dynamic Catalog'}).click(); 
    await expect(page.locator('div.bm-item')).toBeVisible(); //assert dynamic catalog menu is visible
    await expect(page).toHaveURL(/inventory/); //assert that were still in the inventory page
    await page.getByRole('button',{name:'Lazy Load'}).click();
    await expect(page.getByText('Dynamic Catalog - Lazy Load')).toBeVisible();
    await expect(page.locator('.dynamic_catalog_lazy_load_container')).toBeVisible();
    await expect(page.locator('.dynamic_catalog_lazy_load_container').getByRole('img').first()).toBeVisible();
    await expect(page).toHaveURL(/dynamic-catalog-lazy-load/); //assert that were still in the dynamic-catalog-lazy-load page
})

test('TC_03b - Validate Spinner', async ({ page }) => 
{
    await page.getByRole('button',{name:'Open Menu'}).click();
    await expect(page.locator('div.bm-menu')).toBeVisible(); //assert menu bar is visible
    await expect(page).toHaveURL(/inventory/); //assert that were still in the dynamic-catalog-lazy-load page
    await page.getByRole('button',{name:'Dynamic Catalog'}).click(); 
    await expect(page.locator('div.bm-item')).toBeVisible(); //assert dynamic catalog menu is visible
    await page.getByRole('button',{name:'Spinner'}).click();
    await expect(page.getByText('Dynamic Catalog - Spinner')).toBeVisible();
    await expect(page.locator('.dynamic_catalog_spinner_container')).toBeVisible();
    await expect(page.locator('.dynamic_catalog_spinner_container').getByRole('img').first()).toBeVisible();
    await expect(page).toHaveURL(/dynamic-catalog-spinner/); //assert that were in dynamic-catalog-spinner page
})

test('TC_03c - Validate Slider', async ({ page }) => 
{
    await page.getByRole('button',{name:'Open Menu'}).click();
    await expect(page.locator('div.bm-menu')).toBeVisible(); //assert menu bar is visible
    await expect(page).toHaveURL(/inventory/); //assert that were still in the dynamic-catalog-lazy-load page
    await page.getByRole('button',{name:'Dynamic Catalog'}).click(); 
    await expect(page.locator('div.bm-item')).toBeVisible(); //assert dynamic catalog menu is visible
    await page.getByRole('button',{name:'Slider'}).click();
    await expect(page.getByText('Dynamic Catalog - Slider')).toBeVisible();
    await expect(page.locator('.dynamic_catalog_slider_container')).toBeVisible();
    await expect(page.locator('.dynamic_catalog_slider_container').getByRole('img').first()).toBeVisible();
    await expect(page).toHaveURL(/dynamic-catalog-slider/); //assert that were in dynamic-catalog-slider page

}) 

test('TC_04 - Validate About Button in Menu Bar is working', async({page})=>
{
    await page.getByRole('button',{name:'Open Menu'}).click();
    await expect(page.locator('div.bm-menu')).toBeVisible(); //assert meny bar is visible
    await expect(page).toHaveURL(/inventory/); //assert that were still in the inventory page
    await page.getByRole('link',{name:'About'}).click();
    await expect(page).toHaveURL('https://saucelabs.com/');
    await expect(page.locator('h1.hero-heading')).toBeVisible();

})

test('TC_05 - Validate All Items button in Menu Bar is working', async({page})=>
{
    await page.getByRole('button',{name:'Open Menu'}).click();
    await expect(page.locator('div.bm-menu')).toBeVisible(); //assert menu bar is visible
    await expect(page).toHaveURL(/inventory/); //assert that were still in the inventory page
    await page.getByRole('button',{name:'Dynamic Catalog'}).click(); 
    await expect(page.locator('div.bm-item')).toBeVisible(); //assert dynamic catalog menu is visible
    await expect(page).toHaveURL(/inventory/); //assert that were still in the inventory page
    await page.getByRole('button',{name:'Lazy Load'}).click();
    await expect(page.getByText('Dynamic Catalog - Lazy Load')).toBeVisible();
    await expect(page.locator('.dynamic_catalog_lazy_load_container')).toBeVisible();
    await expect(page.locator('.dynamic_catalog_lazy_load_container').getByRole('img').first()).toBeVisible();
    await expect(page).toHaveURL(/dynamic-catalog-lazy-load/); //assert that were still in the dynamic-catalog-lazy-load page

    await page.getByRole('button',{name:'Open Menu'}).click();
    await expect(page.locator('div.bm-menu')).toBeVisible(); //assert menu bar is visible
    await expect(page).toHaveURL(/dynamic-catalog-lazy-load/); //assert that were still in the dynamic-catalog-lazy-load page
    await page.getByRole('button', { name: 'All Items' }).click();
    await expect(page.getByText('Products')).toBeVisible();
    await expect(page.locator('.inventory_container')).toBeVisible();
    await expect(page.locator('.inventory_container').getByRole('img').first()).toBeVisible();
    await expect(page).toHaveURL(/inventory/); //assert that were still in the inventory page
})