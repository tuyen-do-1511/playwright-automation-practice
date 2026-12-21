import { test as base } from '@playwright/test';
import { StatusCodePage } from '../pages/StatusCodePage';

export const test = base.extend<{ statusCodePage: StatusCodePage }>({
  statusCodePage: async ({ page }, use) => {
    await use(new StatusCodePage(page));
  },
});

export { expect } from '@playwright/test';
