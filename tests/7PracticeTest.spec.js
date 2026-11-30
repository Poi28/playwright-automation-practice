const {test, expect} = require("@playwright/test")

test.beforeEach("Go to Practice Site", async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page).toHaveURL(/AutomationPractice/);
    await expect(page.getByRole('heading', { name: 'Practice Page' })).toBeVisible();



})

test('TC01 - Validating Radio Button is clickable', async({page})=>
{
    const radio1 = page.locator("input[value='radio1']");
    const radio2 = page.locator("input[value='radio2']");
    const radio3 = page.locator("input[value='radio3']");
    await radio1.check();
    await expect(radio1).toBeChecked(); //Assertion for radio button 1 is checked
    await expect(page).toHaveURL(/AutomationPractice/); //Assertion if we are still in the same page
    console.log("Radio button1 is checked?: ", await radio1.isChecked());
    console.log('');
    console.log("next is for radio button 2");
    await radio2.check();
    await expect(radio1).not.toBeChecked();
    await expect(radio2).toBeChecked();
    await expect(page).toHaveURL(/AutomationPractice/);
    console.log("Radio button1 is checked?: ", await radio1.isChecked());
    console.log("Radio button2 is checked?: ", await radio2.isChecked());
    console.log('');
    console.log("next is for radio button 3");
    await radio3.check();
    await expect(radio1).not.toBeChecked();
    await expect(radio2).not.toBeChecked();
    await expect(radio3).toBeChecked();
    await expect(page).toHaveURL(/AutomationPractice/);
    console.log("Radio button1 is checked?: ", await radio1.isChecked());
    console.log("Radio button2 is checked?: ", await radio2.isChecked());
    console.log("Radio button3 is checked?: ", await radio3.isChecked());
}) 

test('TC02 - Validating Suggestion Textbox is clickable and Can put a value in textbox', async({page, browserName})=>
{
    test.skip(browserName === 'webkit', 'Known issue: suggestion list does not appear on WebKit');
    const suggTextbox = page.getByPlaceholder('Type to Select Countries');
    const suggValue = page.locator('.ui-menu-item div').getByText('Philippines', {exact: true});

    await suggTextbox.pressSequentially("Phil",{delay: 100}); //will type Phil in the Textbox
    await expect(suggValue).toBeVisible();
    await suggValue.click();
    await expect(suggTextbox).toHaveValue('Philippines'); //assertion for "Philippines" value is inside the textbox
})

test('TC03 - Vaidate dropdown is working', async({page})=>
{
    const dropExample = page.getByRole('combobox');
    await dropExample.selectOption('option1');
    await expect(dropExample).toHaveValue('option1');
    await expect(page).toHaveURL(/AutomationPractice/);
    console.log('Dropdown Example Value is:', await dropExample.inputValue());

    await dropExample.selectOption('option2');
    await expect(dropExample).toHaveValue('option2');
    await expect(page).toHaveURL(/AutomationPractice/);
    console.log('Dropdown Example Value is:', await dropExample.inputValue());

    await dropExample.selectOption('option3');
    await expect(dropExample).toHaveValue('option3');
    await expect(page).toHaveURL(/AutomationPractice/);
    console.log('Dropdown Example Value is:', await dropExample.inputValue());
    
    await dropExample.selectOption('option3');
    await expect(dropExample).toHaveValue('option3');
    await expect(page).toHaveURL(/AutomationPractice/);
    console.log('Dropdown Example Value is:', await dropExample.inputValue());
})

test('TC04 - Validation of Checkbox Example', async({page})=>
{
    const checkbox1 = page.locator('input[name="checkBoxOption1"]');
    const checkbox2 = page.locator('input[name="checkBoxOption2"]');
    const checkbox3 = page.locator('input[name="checkBoxOption3"]');

    await checkbox1.check();
    await expect(checkbox1).toBeChecked();
    await expect(page).toHaveURL(/AutomationPractice/);
    console.log("Checkbox Option 1 is checked?: ", await checkbox1.isChecked());
    //to test if textbox can be unchecked
    await checkbox1.uncheck(); 
    //assertion for unchecked textbox
    await expect(checkbox1).not.toBeChecked();
    console.log("Checkbox Option 1 is checked?: ", await checkbox1.isChecked()); //false
    console.log('');

    await checkbox2.check();
    await expect(checkbox2).toBeChecked();
    await expect(page).toHaveURL(/AutomationPractice/);
    console.log("Checkbox Option 2 is checked?: ", await checkbox2.isChecked());
    //to test if textbox can be unchecked
    await checkbox2.uncheck(); 
    //assertion for unchecked textbox
    await expect(checkbox2).not.toBeChecked();
    console.log("Checkbox Option 2 is checked?: ", await checkbox2.isChecked()); //false
    console.log('');

    await checkbox3.check();
    await expect(checkbox3).toBeChecked();
    await expect(page).toHaveURL(/AutomationPractice/);
    console.log("Checkbox Option 3 is checked?: ", await checkbox3.isChecked());
    //to test if textbox can be unchecked
    await checkbox3.uncheck(); 
    //assertion for unchecked textbox
    await expect(checkbox3).not.toBeChecked();
    console.log("Checkbox Option 3 is checked?: ", await checkbox3.isChecked()); //false
    console.log('');
})

test('TC05 - Validate Open Window button is working', async({page})=>
{
    const popupURL = page.waitForEvent('popup');
    await page.getByRole('button',{name:'open window'}).click();
    const newWindow = await popupURL;
    await expect(newWindow).toHaveURL(/qaclickacademy\.com/); //Assert new windows URL
    await expect(page).toHaveURL(/AutomationPractice/);
    console.log('New window URL:', newWindow.url());
    await newWindow.close();
    await expect(page).toHaveURL(/AutomationPractice/); //Assert were still in our practice page
})

test('TC06 - Validate Open Tab Example button is working', async({page})=>
{
    const popupTAB = page.waitForEvent('popup');
    await page.getByRole('link',{name:'Open Tab'}).click();
    const newTAB = await popupTAB;
    await expect(newTAB).toHaveURL(/qaclickacademy\.com/); //Assert new tab URL
    console.log('New Tab URL:', newTAB.url());
    await newTAB.close();
    await expect(page).toHaveURL(/AutomationPractice/); //Assert were still in our practice page
})

test('TC07 - Validate Switch To Alert Example funtion is working(textbox, buttons, prompt',async({page})=>
{
    const SwTextbox = page.getByRole('textbox',{name:'Enter Your Name'});
    const AlertButton = page.locator('#alertbtn');
    const ConfirmButton = page.locator('#confirmbtn');

    // Alert: click OK
    await SwTextbox.fill('James');
    await expect(SwTextbox).toHaveValue('James');

    let alertMessage = '';
    page.once('dialog', async dialog => {
        alertMessage = dialog.message();
        await dialog.accept(); // OK
    });
    await AlertButton.click();
    expect(alertMessage).toContain('James');
    console.log('Alert message:', alertMessage);

    // Confirm: click Cancel
    await SwTextbox.fill('James');
    let cancelMessage = '';
    page.once('dialog', async dialog => {
        cancelMessage = dialog.message();
        await dialog.dismiss(); // Cancel
    });
    await ConfirmButton.click(); // this was missing
    expect(cancelMessage).toContain('James');
    console.log('Confirm (Cancel) message:', cancelMessage);

    // Confirm: click OK
    await SwTextbox.fill('James');
    let okMessage = '';
    page.once('dialog', async dialog => {
        okMessage = dialog.message(); // save the message
        expect(dialog.type()).toBe('confirm');
        await dialog.accept(); // OK
    });
    await ConfirmButton.click();
    expect(okMessage).toContain('James');
    console.log('Confirm (OK) message:', okMessage);

    await expect(page).toHaveURL(/AutomationPractice/);

})

test('TC08 - Validate if Hide and Show button in Element Displayed Example is working', async ({ page }) =>
{
   const showbtn = page.locator('#show-textbox');
   const hidebtn = page.locator('#hide-textbox');
   const hstextbox = page.getByRole('textbox', { name: 'Hide/Show Example' });

   await showbtn.click();
   await expect(hstextbox).toBeVisible(); //Assert that textbox appeared
   await expect(page).toHaveURL(/AutomationPractice/); //Assert that were still in the practice page
   await hstextbox.pressSequentially('James');
   await hidebtn.click();
   await expect(hstextbox).not.toBeVisible(); //Assert that textbox disappeared after clicking hide button
   await expect(page).toHaveURL(/AutomationPractice/); //Assert that were still in the practice page
   await showbtn.click();
   await expect(hstextbox).toBeVisible(); //Assert that textbox appeared
   await expect(hstextbox).toHaveValue('James'); //Assert that textbox's value is still 'James'
   console.log("Textbox has Value: ", await hstextbox.inputValue())
   await expect(page).toHaveURL(/AutomationPractice/); //Assert that were still in the practice page
});

test('TC09 - Validate Mouse Hover Example is working', async({page})=>
{
    const hvrbutton = page.locator('#mousehover');
    const menu = page.locator('.mouse-hover-content');
    const topbtn =  menu.getByText('Top');
    const reloadbtn = menu.getByText('Reload');

    await hvrbutton.hover(); //hover to Mouse Hover button
    await expect(topbtn).toBeVisible(); //Assert "Top" button is visible after hovering
    await expect(reloadbtn).toBeVisible(); //Assert "Reload" button is visible after hovering
    await expect(page).toHaveURL(/AutomationPractice/); //Assert that were still in the practice page
    await topbtn.click()
    await expect(topbtn).toBeHidden(); //Assert "Top" button is hidden after clicking "Top" button
    await expect(reloadbtn).toBeHidden(); //Assert "Reload" button is hidden after clicking "Top" button
    await expect(page).toHaveURL(/#top/) //Assert URL has #top after clicking "Top" button
    await expect(page).toHaveURL(/AutomationPractice/); //Assert that were still in the practice page
    await hvrbutton.hover();
    await expect(topbtn).toBeVisible();
    await expect(reloadbtn).toBeVisible();
    await expect(page).toHaveURL(/#top/)
    await reloadbtn.click()
    await expect(topbtn).toBeHidden(); //Assert "Top" button is hidden after clicking "Reload" button
    await expect(reloadbtn).toBeHidden(); //Assert "Reload" button is hidden after clicking "Reload" button
    await expect(page).not.toHaveURL(/#top/) //Assert has no #top in URL after clicking "Reload" button
    await expect(page).toHaveURL(/AutomationPractice/); //Assert that were still in the practice page

})