// @ts-check
import { test, expect } from '@playwright/test';

test('Verify Homepage Loads Successfully', async ({ page }) => {
  
  await page.goto("/",{waitUntil: "load"});
  await expect(page).toHaveTitle("Automation Exercise");
  await expect(page.locator("//img[@alt='Website for automation practice']")).toBeVisible();
  
});

test('TC-UI_002:Verify Navigation Menu', async ({page})=>{
  
const navBar = ['Home','Products','Cart','Contact us','Signup / Login']
await page.goto("/",{waitUntil: "load"});
for(let i= 0; i < navBar.length; i++){
    await expect(
    page.getByRole('link', { name: navBar[i] })
  ).toBeVisible();
  }
});

test('TC-UI_003:Verify Product Navigation', async ({page})=>{
  
await page.goto("/",{waitUntil: "load"});
await page.getByRole('link', { 
  name: 'Products' 
}).click();
await expect(page.getByRole('heading', { 
  name: 'All Products' 
})).toBeVisible();
});

test('TC-UI_004:Verify Product Details Blue Top', async ({page})=>{
const productName = 'Blue Top';

await page.goto("/",{waitUntil: "load"});
const product = page
    .locator('.features_items .product-image-wrapper')
    .filter({ hasText: productName });
    await expect(product).toHaveCount(1);

await product.locator('a').filter({ 
  hasText: "View Product"
}).click();
await expect(page).toHaveURL(/\/product_details\/1$/);
await expect(page.getByRole('heading', { 
  name: productName 
})).toBeVisible();
});


  

  




