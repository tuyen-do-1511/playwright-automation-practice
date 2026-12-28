import { test, expect } from '../fixtures/statusCodeFixture';

test('TC06: Open each status code and go back', async ({ statusCodePage, page }) => {
  // Step 1: Open the list of status codes
  await statusCodePage.goto();

  for (const code of ['200', '301', '404', '500']) {
    // Step 2: Click the link for this status code
    await statusCodePage.openCode(code);
    // Verify the message shows the code we clicked
    await expect(statusCodePage.message).toContainText(code + ' status code');

    // Step 3: Click the here link to go back
    await statusCodePage.backLink.click();
    // Verify we are back on the status codes page
    await expect(page).toHaveURL('/status_codes');
  }
});
