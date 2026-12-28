import { test, expect } from '../fixtures/singleSelectDropdownFixture';

test('TC04: Select Option 1', async ({ singleSelectDropdownPage }) => {
  // Step 1: Open the dropdown page
  await singleSelectDropdownPage.goto();
  // Step 2: Choose Option 1
  await singleSelectDropdownPage.dropdown.selectOption({ label: 'Option 1' });

  // Verify Option 1 is selected
  await expect(singleSelectDropdownPage.selectedOption).toHaveText('Option 1');
});
