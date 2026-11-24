import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('homepage loads with one h1 and the main landmark', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveCount(1);
});

test('mobile menu opens, closes with Escape and returns focus', async ({
  page,
  isMobile
}) => {
  test.skip(!isMobile, 'The menu toggle is only shown on small screens.');
  await page.goto('/');
  const toggle = page.getByRole('button', { name: /menu/i });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});

test('homepage has no serious or critical axe violations', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  const blocking = results.violations.filter(
    (v) => v.impact === 'serious' || v.impact === 'critical'
  );
  expect(blocking.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
});
