import { test as base } from '@playwright/test';
import { TablesPage } from '../pages/TablesPage';

export const test = base.extend<{ tablesPage: TablesPage }>({
    tablesPage: async ({ page }, use) => {
        await use(new TablesPage(page));
    },
});

export { expect } from '@playwright/test';