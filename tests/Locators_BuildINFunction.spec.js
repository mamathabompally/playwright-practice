const{test , expect}=require('@playwright/test')
test('Bultin-Locators' ,async({page})=>{
   await page.goto("https://devpy.vipani.ai/auth/login")
// page.getByRole() to locate by explicit and implicit accessibility attributes.
// page.getByText() to locate by text content.
// page.getByLabel() to locate a form control by associated label's text.
// page.getByPlaceholder() to locate an input by placeholder.
// page.getByAltText() to locate an element, usually image, by its text alternative.
// page.getByTitle() to locate an element by its title attribute.
// page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

//getByAltText() used for images 
await page.waitForSelector("//i[@alt='show']")
const ShowLogo=await page.getByAltText("show")
await expect(ShowLogo).toBeVisible();

//getByPlaceholder if we have place ho;lder attribute we can use this
await page.getByPlaceholder("Enter Email Id or Mobile Number").fill("bompallymamatha@gmail.com");
await page.getByPlaceholder("Enter Password").fill("Test@123");

//page.getByRole()---used for buttons to click

await page.getByRole('button', { name: 'Log In', exact: true }).click();

//page.getByText()--

const name=await page.locator("//span[@class='fw-600 text-dark font-13 curserType']").textContent()

await expect(page.getByText(name)).toBeVisible();


})
