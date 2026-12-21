import { test as base } from '@playwright/test';
import { CheckboxPage } from '../pages/CheckboxPage';

export const test = base.extend<{ checkboxPage: CheckboxPage }>({
  checkboxPage: async ({ page }, use) => {
    await use(new CheckboxPage(page));
  },
});

export { expect } from '@playwright/test';
