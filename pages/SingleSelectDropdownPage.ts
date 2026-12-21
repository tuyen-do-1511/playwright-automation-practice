import type { Locator, Page } from '@playwright/test';

export class SingleSelectDropdownPage {
  readonly dropdown: Locator;
  readonly selectedOption: Locator;

  constructor(private readonly page: Page) {
    this.dropdown = page.getByRole('combobox');
    this.selectedOption = this.dropdown.locator('option:checked');
  }

  async goto() {
    await this.page.goto('/dropdown');
  }
}
