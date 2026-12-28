import type { Locator, Page } from '@playwright/test';

export class DragAndDropPage {
  readonly columnA: Locator;
  readonly columnB: Locator;

  constructor(private readonly page: Page) {
    this.columnA = page.locator('#column-a');
    this.columnB = page.locator('#column-b');
  }

  async goto() {
    await this.page.goto('/drag_and_drop');
    }
}