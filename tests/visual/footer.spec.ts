import { expect, test } from '@playwright/test';

const scenarios = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
] as const;

for (const scenario of scenarios) {
  test(`footer ${scenario.name} presentation`, async ({ page }) => {
    await page.setViewportSize({
      width: scenario.width,
      height: scenario.height,
    });
    await page.clock.install({ time: new Date('2026-06-01T12:00:00Z') });
    await page.goto(
      '/iframe.html?id=shared-robelandfooter--default&viewMode=story',
    );

    const footer = page.getByRole('contentinfo', {
      name: 'Robe Land site footer',
    });
    await expect(footer).toBeVisible();
    await expect(footer.getByText('Robe Land', { exact: true })).toBeVisible();
    await expect(footer.getByText('© 2026 Robe Land')).toBeVisible();

    const links = footer.getByRole('navigation', {
      name: 'Footer navigation',
    }).getByRole('link');
    await expect(links).toHaveText(['About', 'Contact', 'Privacy', 'Terms']);
    await expect(page.getByRole('navigation', { name: 'Social media' })).toHaveCount(0);
    expect(await links.evaluateAll((elements) => (
      elements.map((element) => element.getAttribute('href'))
    ))).toEqual([
      '#storybook-about',
      '#storybook-contact',
      '#storybook-privacy',
      '#storybook-terms',
    ]);
    for (const target of [
      'storybook-about',
      'storybook-contact',
      'storybook-privacy',
      'storybook-terms',
    ]) {
      await expect(page.locator(`#${target}`)).toHaveCount(1);
    }

    const bounds = await footer.boundingBox();
    expect(bounds).not.toBeNull();
    if (!bounds) {
      throw new Error('The footer was visible but has no layout bounds.');
    }
    expect(bounds.x).toBeGreaterThanOrEqual(0);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(scenario.width);
    expect(bounds.y).toBeGreaterThanOrEqual(0);
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(scenario.height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(scenario.width);

    await page.keyboard.press('Tab');
    await expect(links.first()).toBeFocused();
    await expect(footer).toHaveScreenshot(`footer-${scenario.name}.png`, {
      animations: 'disabled',
      caret: 'hide',
    });
    await footer.getByRole('navigation', { name: 'Footer navigation' })
      .getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/#storybook-about$/);
    await expect(page.locator('#storybook-about')).toBeInViewport();
  });
}

