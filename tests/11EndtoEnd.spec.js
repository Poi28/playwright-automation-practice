const { test, expect } = require('@playwright/test');
 
test('1 Product end to end with click view in my orders', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "rag.ja28@gmail.com";
   const productName = 'ZARA COAT 3';
   // A locator for ALL product cards (a locator is a "recipe" for finding elements, not the elements yet)
   const products = page.locator(".card-body");

   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("@Test1234");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   // Safety wait: pause until at least the first product title is visible
   await page.locator(".card-body b").first().waitFor();
   // Get the text of ALL product titles as an array
   const titles = await page.locator(".card-body b").allTextContents();
   // Print the titles in the terminal to check what loaded
   console.log(titles); 
   // Count how many product cards are on the page
   const count = await products.count();

   // Loop through the cards one by one, from index 0 up to count - 1
   for (let i = 0; i < count; ++i) {
      // Read the title of card number i and compare it to the product I want
      if (await products.nth(i).locator("b").textContent() === productName) {
         //add to cart
         await products.nth(i).locator("text= Add To Cart").click();
         break;
      }
   }
 
   await page.locator("[routerlink*='cart']").click();
 
   // Wait for the first cart item to appear before checking anything
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   // Assert it is true; if not, the test fails here
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();
   // pressSequentially "phil" for the country suggestions dropdown appears
   await page.locator("[placeholder*='Country']").pressSequentially("phil", { delay: 150 });
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   
   // Count how many suggestion buttons are in the dropdown
   const optionsCount = await dropdown.locator("button").count();
   // Loop through each suggestion
   for (let i = 0; i < optionsCount; ++i) {
      // Read the text of suggestion number i
      const text = await dropdown.locator("button").nth(i).textContent();
      // The site's text has a leading space, so match " Philippines" exactly
      if (text === " Philippines") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }
 
   // Assert the email shown on the checkout page matches my login email
   // (toHaveText retries until it matches or times out, which is why it needs "await")
   await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.locator(".action__submit").click();
   // Assert the confirmation message is shown (note the spaces: the site's text has them)
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   // Read the order ID shown on the confirmation page (it comes with | symbols around it)
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);

   // Click the "Orders" button to open the My Orders page
   await page.locator("button[routerlink*='myorders']").click();
   // Wait for the orders table body to appear
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");

   // Loop through each row of the orders table
   for (let i = 0; i < await rows.count(); ++i) {
      // Read the order ID in this row (it's in the row's header cell, "th")
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      // The confirmation text has extra | symbols, so use "includes" instead of "==="
      if (orderId.includes(rowOrderId)) {
        // Found my order: click its first button (the "View" button)
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   // Read the order ID shown on the order details page
   const orderIdDetails = await page.locator(".col-text").textContent();
   // Assert the details page ID matches the one from the confirmation page
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});