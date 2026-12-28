import { test, expect } from '../fixtures/checkboxFixture';

test('TC03: Check both checkboxes', async ({ checkboxPage }) => {
  // Step 1: Open the checkboxes page
  await checkboxPage.goto();

  // Step 2: Select the first checkbox
  await checkboxPage.firstCheckbox.check();
  // Verify the first checkbox is checked
  await expect(checkboxPage.firstCheckbox).toBeChecked();

  // Step 3: Select the second checkbox
  await checkboxPage.secondCheckbox.check();
  // Verify the second checkbox is checked
  await expect(checkboxPage.secondCheckbox).toBeChecked();
});
