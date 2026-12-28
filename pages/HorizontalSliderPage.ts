import type { Locator, Page } from '@playwright/test';

export class HorizontalSliderPage {
    readonly slider: Locator;
    readonly value: Locator;

    constructor(private readonly page: Page) {  
        this.slider = page.getByRole('slider');
        this.value = page.locator('#range');
    }

    async goto() {
        await this.page.goto('/horizontal_slider');
    }
    async getValue() {
        return Number(await this.value.innerText());
    }

    async increaseTo(target: number) {
        while ((await this.getValue()) < target) {
            await this.slider.press('ArrowRight');
        }
    }
}