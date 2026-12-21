import { test, expect } from '../fixtures/singleSelectDropdownFixture';

test('TC04: Select Option 1', async ({ singleSelectDropdownPage }) => {
  await singleSelectDropdownPage.goto();
  await singleSelectDropdownPage.dropdown.selectOption({ label: 'Option 1' });

  await expect(singleSelectDropdownPage.selectedOption).toHaveText('Option 1');
});
