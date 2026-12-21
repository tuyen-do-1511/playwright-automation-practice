import { test as base } from '@playwright/test';
import { MultiSelectDropdownPage } from '../pages/MultiSelectDropdownPage';

export const test = base.extend<{ multiSelectDropdownPage: MultiSelectDropdownPage }>({
  multiSelectDropdownPage: async ({ page }, use) => {
    await use(new MultiSelectDropdownPage(page));
  },
});

export { expect } from '@playwright/test';
