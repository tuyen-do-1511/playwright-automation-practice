import { test, expect } from '../fixtures/fileUploadFixture';

test('TC07: Upload bb.txt', async ({ fileUploadPage }) => {
  await fileUploadPage.goto();
  await fileUploadPage.fileInput.setInputFiles('data/bb.txt');
  await fileUploadPage.uploadButton.click();

  await expect(fileUploadPage.uploadedFiles).toHaveText('bb.txt');
});
