import type {Page} from '@playwright/test';

export class DownloadPage {
    constructor(private readonly page: Page) {}

    async goto() {
        await this.page.goto('/download');
    }

    fileLink(fileName: string) {
        return this.page.getByRole('link', { name: fileName, exact: true });
    }

    async downloadFile(fileName: string, savePath: string) {
        const downloadPromise = this.page.waitForEvent('download');
        await this.fileLink(fileName).click();
        const download = await downloadPromise;
        await download.saveAs(savePath);
    }
}
