import type { Locator, Page } from '@playwright/test';

export class MultiSelectDropdownPage {
  readonly dropdown: Locator;
  readonly selectedOptions: Locator;

  constructor(private readonly page: Page) {
    this.dropdown = page.locator('#fruits');
    this.selectedOptions = this.dropdown.locator('option:checked');
  }

  async goto() {
    await this.page.goto('https://output.jsbin.com/osebed/2');
  }

  async loadSampleDropdown() {
    await this.page.setContent(`
      <select id="fruits" multiple>
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
      </select>
    `);
  }
}
