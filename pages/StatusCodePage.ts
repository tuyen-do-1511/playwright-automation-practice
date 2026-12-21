import type { Locator, Page } from '@playwright/test';

export class StatusCodePage {
  readonly message: Locator;
  readonly backLink: Locator;

  constructor(private readonly page: Page) {
    this.message = page.locator('#content p');
    this.backLink = page.getByRole('link', { name: 'here' });
  }

  async goto() {
    await this.page.goto('/status_codes');
  }

  async openCode(code: string) {
    await this.page.getByRole('link', { name: code, exact: true }).click();
  }
}
