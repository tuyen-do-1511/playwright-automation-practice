import { test, expect } from '../fixtures/fileUploadFixture';

test('TC07: Upload bb.txt', async ({ fileUploadPage }) => {
  // Step 1: Open the file upload page
  await fileUploadPage.goto();
  // Step 2: Choose bb.txt from the data folder
  await fileUploadPage.fileInput.setInputFiles('data/bb.txt');
  // Step 3: Click Upload
  await fileUploadPage.uploadButton.click();

  // Verify bb.txt appears in the uploaded files list
  await expect(fileUploadPage.uploadedFiles).toHaveText('bb.txt');
});
