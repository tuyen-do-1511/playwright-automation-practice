import type { Locator, Page } from '@playwright/test';

export class FileUploadPage {
  readonly fileInput: Locator;
  readonly uploadButton: Locator;
  readonly uploadedFiles: Locator;

  constructor(private readonly page: Page) {
    this.fileInput = page.locator('#file-upload');
    this.uploadButton = page.getByRole('button', { name: 'Upload', exact: true });
    this.uploadedFiles = page.locator('#uploaded-files');
  }

  async goto() {
    await this.page.goto('/upload');
  }
}
