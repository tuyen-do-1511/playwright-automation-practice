import { test, expect } from '../fixtures/multiSelectDropdownFixture';

test('TC05: Select Apple and Banana in a sample dropdown', async ({ multiSelectDropdownPage }) => {
  await multiSelectDropdownPage.loadSampleDropdown();
  await multiSelectDropdownPage.dropdown.selectOption(['apple', 'banana']);

  await expect(multiSelectDropdownPage.selectedOptions).toHaveText(['Apple', 'Banana']);
});
