// @ts-check
const { test, expect } = require('@playwright/test');


test('Invalid login', async ({ page }) => {


  const username = page.locator('#username');
  const password = page.locator('#password');
  const loginBtn = page.locator('	#signInBtn');
  const loginErrorPopup = page.locator('.alert');
  const dropdownUser = page.locator('select.form-control');
  const radioBtnUser = page.locator('.radiotextsty');
  const userPopupBtn = page.locator('#okayBtn');
  const agreeTermsCheckbox = page.locator('#terms');
  const blinkText = page.locator('.blinkingText');


  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  console.log(await page.title());

  //Process
  //login
  await username.fill('rahulshettyacademy');
  await password.fill('Learning@830$3mK2');
  await dropdownUser.selectOption('consult') //will get the value attribute of the option
  await radioBtnUser.last().click();
  await userPopupBtn.click();
  await agreeTermsCheckbox.click();
  await loginBtn.click();

  //Print value in the console
  console.log(await loginErrorPopup.textContent());

  //assertion
  expect(await loginErrorPopup.textContent());
  await expect(radioBtnUser.last()).toBeChecked(); //check it the radiobutton is really clicked
  await expect(agreeTermsCheckbox).toBeChecked();
  expect(await agreeTermsCheckbox.isChecked()).toBeTruthy();
  await expect(blinkText.nth(0)).toHaveAttribute('class','blinkingText')

});

test('@Child windows hadl', async ({browser})=>
{
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");

    const [newPage]=await Promise.all(
  [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),

  ])//new page is opened
  
  const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
});