import type { Locator, Page } from '@playwright/test';

export class CheckboxPage {
  readonly firstCheckbox: Locator;
  readonly secondCheckbox: Locator;

  constructor(private readonly page: Page) {
    const checkboxes = page.getByRole('checkbox');
    this.firstCheckbox = checkboxes.first();
    this.secondCheckbox = checkboxes.nth(1);
  }

  async goto() {
    await this.page.goto('/checkboxes');
  }
}
