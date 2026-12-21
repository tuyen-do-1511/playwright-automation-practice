import { test as base } from '@playwright/test';
import { SingleSelectDropdownPage } from '../pages/SingleSelectDropdownPage';

export const test = base.extend<{ singleSelectDropdownPage: SingleSelectDropdownPage }>({
  singleSelectDropdownPage: async ({ page }, use) => {
    await use(new SingleSelectDropdownPage(page));
  },
});

export { expect } from '@playwright/test';
