import { expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export async function openPortfolio(page, testInfo, { animated = false, hash = '' } = {}) {
    await page.addInitScript(theme => {
        if (!localStorage.getItem('theme')) localStorage.setItem('theme', theme);
    }, testInfo.project.metadata.theme);
    await page.emulateMedia({ reducedMotion: animated ? 'no-preference' : 'reduce' });
    await page.goto(`${testInfo.project.metadata.language === 'nl' ? '/nl/' : '/'}${hash}`, { waitUntil: 'commit' });
    await expectPortfolioReady(page);
}

export async function expectPortfolioReady(page) {
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Phi Tiet');
    await page.waitForFunction(() => window.Alpine?.version);
}

export async function expectAccessible(page, selector) {
    const audit = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']);
    if (selector) audit.include(selector);
    const results = await audit.analyze();
    expect(results.violations).toEqual([]);
}
