import { test, expect } from '../fixtures/multiSelectDropdownFixture';

test('TC05: Select Apple and Banana in a sample dropdown', async ({ multiSelectDropdownPage }) => {
  // Step 1: Load a sample dropdown because JS Bin blocks the browser
  await multiSelectDropdownPage.loadSampleDropdown();
  // Step 2: Select Apple and Banana together
  await multiSelectDropdownPage.dropdown.selectOption(['apple', 'banana']);

  // Verify only Apple and Banana are selected
  await expect(multiSelectDropdownPage.selectedOptions).toHaveText(['Apple', 'Banana']);
});
