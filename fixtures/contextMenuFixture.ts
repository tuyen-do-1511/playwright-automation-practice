import { test as base } from '@playwright/test';
import { ContextMenuPage } from '../pages/ContextMenuPage';

export const test = base.extend<{
    contextMenuPage: ContextMenuPage;
}>({
    contextMenuPage: async ({ page }, use) => {
        await use(new ContextMenuPage(page));
    },
});

export { expect } from '@playwright/test';