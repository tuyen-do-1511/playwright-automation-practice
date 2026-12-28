import type {Locator, Page} from '@playwright/test';

export class ContextMenuPage {
    readonly hotSpot: Locator;

    constructor(private readonly page: Page) {
        this.hotSpot = page.locator('#hot-spot');
    }

    async goto() {
        await this.page.goto('/context_menu');
    }

    async rightClickHotSpot() {
        let mesage = '';
        this.page.on('dialog', async (dialog) => {
            mesage = dialog.message();
            await dialog.dismiss();
        });
        await this.hotSpot.click({ button: 'right' });
        return mesage;
    }
}