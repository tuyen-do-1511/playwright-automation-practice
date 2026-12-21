import { test, expect } from '../fixtures/statusCodeFixture';

test('TC06: Open each status code and go back', async ({ statusCodePage, page }) => {
  await statusCodePage.goto();

  for (const code of ['200', '301', '404', '500']) {
    await statusCodePage.openCode(code);
    await expect(statusCodePage.message).toContainText(code + ' status code');

    await statusCodePage.backLink.click();
    await expect(page).toHaveURL('/status_codes');
  }
});
