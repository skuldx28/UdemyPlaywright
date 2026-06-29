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

test('Child window handling', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  const blinkingLink = page.locator("[href*='documents-request']");

  const [nPage] = await Promise.all
  ([
  context.waitForEvent('page'), //waiting if the new page is available, no await so it will run at the same time 
  blinkingLink.click(), // will open new link
  ])
  
  const text = await nPage.locator('.red').textContent();
  console.log(text)

});


test('Goto Child window', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  const docuLink = page.locator(".blinkingText").first();

  const [nPage] = await Promise.all
  ([
  context.waitForEvent('page'), //waiting if the new page is available, no await so it will run at the same time 
  docuLink.click(), // will open new link
  ])
  
  const text = await nPage.locator('.red').textContent();
  console.log(text)

});