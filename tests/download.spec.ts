import {test, expect} from '../fixtures/downloadFixture';
import { existsSync } from 'fs';

test('TC-12: Download a single file', async ({downloadPage}) => {
    // Step 1: Open the download page
    await downloadPage.goto();
    // Step 2: Click on the file link
    const fileName = '1.png';
    const savePath = `download/${fileName}`;
    //Step 3: Save the downloaded file
    await downloadPage.downloadFile(fileName, savePath);
    // Step 4: Verify the file is downloaded
    expect(existsSync(savePath)).toBe(true);
});

test('TC-13: Download multiple files', async ({downloadPage}) => {
    // Step 1: Open the download page
    await downloadPage.goto();
    //step 2: Click on the file links
    for (const fileName of ['1102__________.png', 'some-file.txt']) {
        const savePath = `download/${fileName}`;
        // Step 3: Save the downloaded files
        await downloadPage.downloadFile(fileName, savePath);
        // Step 4: Verify the files are downloaded
        expect(existsSync(savePath)).toBe(true);
    }
});
