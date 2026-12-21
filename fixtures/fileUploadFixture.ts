import { test as base } from '@playwright/test';
import { FileUploadPage } from '../pages/FileUploadPage';

export const test = base.extend<{ fileUploadPage: FileUploadPage }>({
  fileUploadPage: async ({ page }, use) => {
    await use(new FileUploadPage(page));
  },
});

export { expect } from '@playwright/test';
