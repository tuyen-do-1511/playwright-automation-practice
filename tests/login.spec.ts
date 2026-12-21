import { test, expect } from '../fixtures/loginFixture';

test('TC01: Login succeeds with the correct username and password', async ({ loginPage, page }) => {
  await loginPage.goto();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  await expect(page).toHaveURL('/secure');
  await expect(loginPage.flashMessage).toBeVisible();
  await expect(loginPage.flashMessage).toContainText('You logged into a secure area!');
});

test('TC02: Login fails with a wrong username', async ({ loginPage, page }) => {
  await loginPage.goto();
  await loginPage.login('toms', 'SuperSecretPassword!');

  await expect(page).toHaveURL('/login');
  await expect(loginPage.flashMessage).toBeVisible();
  await expect(loginPage.flashMessage).toHaveText('Your username is invalid! ×');
});
