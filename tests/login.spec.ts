import { test, expect } from '../fixtures/loginFixture';

test('TC01: Login succeeds with the correct username and password', async ({ loginPage, page }) => {
  // Step 1: Open the login page
  await loginPage.goto();
  // Step 2: Log in with the correct username and password
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  // Verify the secure page opens
  await expect(page).toHaveURL('/secure');
  // Verify the success message is visible
  await expect(loginPage.flashMessage).toBeVisible();
  // Check the login confirmation text
  await expect(loginPage.flashMessage).toContainText('You logged into a secure area!');
});

test('TC02: Login fails with a wrong username', async ({ loginPage, page }) => {
  // Step 1: Open the login page
  await loginPage.goto();
  // Step 2: Use the wrong username with the correct password
  await loginPage.login('toms', 'SuperSecretPassword!');

  // Verify we stay on the login page
  await expect(page).toHaveURL('/login');
  // Verify the error message is visible
  await expect(loginPage.flashMessage).toBeVisible();
  // Check that the error mentions the invalid username
  await expect(loginPage.flashMessage).toHaveText('Your username is invalid! ×');
});
