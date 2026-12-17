import { test, expect } from '@playwright/test';
import { openPortfolio } from './helpers.js';

test('visitors can go straight to selected work', { tag: '@layout' }, async ({ page }, testInfo) => {
    await openPortfolio(page, testInfo, { animated: true });
    await expect(page.getByRole('dialog')).not.toBeVisible();
    for (const story of await page.locator('.stories > a').all()) {
        await expect(story).toHaveCSS('opacity', '1');
        await expect(story.locator('.preview')).toHaveCSS('opacity', '1');
    }
    await page.locator('.hero-actions a[href="#work"]').click();
    await expect(page.locator('#work-heading')).toBeInViewport();
    await page.locator('.stories a[href="#personal-projects"]').click();
    await expect(page.locator('#personal-projects')).toBeInViewport();
});

test('contact is available on first visit', async ({ page }, testInfo) => {
    await openPortfolio(page, testInfo);
    await page.locator('.hero-actions a[href="#contact"]').click();
    await expect(page.locator('#contact')).toBeInViewport();
});
