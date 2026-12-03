import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// The /style-guide/ sample page uses every body block (T-005).
test.beforeEach(async ({ page }) => {
  await page.goto('/style-guide/');
});

test('page header has one h1 and a breadcrumb trail marking the current page', async ({
  page
}) => {
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText('Page building blocks');
  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
  await expect(breadcrumb.getByRole('link', { name: 'Home' })).toHaveAttribute(
    'href',
    '/'
  );
  await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText(
    'Page building blocks'
  );
});

test('rich text keeps headings, list items and links', async ({ page }) => {
  const body = page.locator('.rich-text');
  await expect(
    body.getByRole('heading', {
      level: 2,
      name: 'Before your first appointment'
    })
  ).toBeVisible();
  await expect(body.locator('ul:not(.cta-group) > li')).toHaveCount(2);
  await expect(
    body.getByRole('link', { name: 'a link to what to expect at your visit' })
  ).toHaveAttribute('href', '/new-patients/what-to-expect/');
});

test('callout is a note with its title and text', async ({ page }) => {
  const note = page.getByRole('note');
  await expect(note).toContainText('Medication changes');
  await expect(note).toContainText('Don’t stop or change a medication');
});

test('images have alt text and lazy images load when scrolled into view', async ({
  page
}) => {
  for (const image of await page.locator('.rich-text img').all()) {
    await expect(image).toHaveAttribute('alt', /\w+/);
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
  await expect(page.locator('figcaption').first()).toHaveText(
    'Our main office in Altamonte Springs.'
  );
});

test('YouTube video loads nothing until the play button is pressed', async ({
  page
}) => {
  const youtubeRequests: string[] = [];
  page.on('request', (request) => {
    if (/youtube/.test(request.url())) youtubeRequests.push(request.url());
  });
  await page.reload();
  const play = page.getByRole('button', {
    name: 'Play video: Allergy immunotherapy explained'
  });
  await play.scrollIntoViewIfNeeded();
  expect(youtubeRequests).toEqual([]);
  await play.click();
  await expect(
    page
      .frameLocator('iframe[title="Allergy immunotherapy explained"]')
      .locator('body')
  ).toBeAttached();
  await expect(page.locator('iframe')).toHaveAttribute(
    'src',
    /youtube-nocookie\.com\/embed\/5O3-H7DUhGI/
  );
});

test('file link names the file type and size', async ({ page }) => {
  await expect(
    page.getByRole('link', { name: 'Why Does My Pet Itch? (PDF, 101 KB)' })
  ).toBeVisible();
});

test('action groups show exactly one solid button', async ({ page }) => {
  const group = page.locator('.rich-text .cta-group');
  await expect(group.locator('.btn-primary')).toHaveCount(1);
  await expect(
    group.getByRole('link', { name: 'Call (407) 986-3376' })
  ).toHaveAttribute('href', 'tel:+14079863376');
});

test('back to top link moves to the main landmark', async ({ page }) => {
  await page.getByRole('link', { name: 'Back to top' }).click();
  await expect(page.locator('main')).toBeFocused();
});

test('sample page is kept out of search results', async ({ page }) => {
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex'
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://itchypetvet.com/style-guide/'
  );
});

test('sample page has no serious or critical axe violations', async ({
  page
}) => {
  const results = await new AxeBuilder({ page }).analyze();
  const blocking = results.violations.filter(
    (v) => v.impact === 'serious' || v.impact === 'critical'
  );
  expect(
    blocking.map(
      (v) =>
        `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`
    )
  ).toEqual([]);
});
