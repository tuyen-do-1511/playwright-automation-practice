import { test, expect } from '../fixtures/checkboxFixture';

test('TC03: Check both checkboxes', async ({ checkboxPage }) => {
  await checkboxPage.goto();

  await checkboxPage.firstCheckbox.check();
  await expect(checkboxPage.firstCheckbox).toBeChecked();

  await checkboxPage.secondCheckbox.check();
  await expect(checkboxPage.secondCheckbox).toBeChecked();
});
