import type { Locator, Page } from '@playwright/test';

export class TablesPage {
    readonly rows: Locator;

    constructor(private readonly page: Page) {
        this.rows = page.locator('#table1 tbody tr');
    }

    async goto() {
        await this.page.goto('/tables');
    }

    async getPeople(){
        const people = [];
        for(const row of await this.rows.all()) {
            const cels = await row.locator('td');
            const dueText = await cels.nth(3).innerText();
            people.push({
                firstName: await cels.nth(1).innerText(),
                lastName: await cels.nth(0).innerText(),
                due: Number(dueText.replace(/[$,]/g, '')),
            });
        }
        return people;
    }
}