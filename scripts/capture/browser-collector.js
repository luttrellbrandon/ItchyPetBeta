// Archive collector for itchypetvet.com (ticket T-030).
//
// The site returns 403 to automated browsers and scripts, so this runs inside an
// ordinary browser tab on https://itchypetvet.com (paste into the devtools console,
// or run through the Claude built-in browser). It reads the list pages, fetches each
// news/FAQ/video page about every 5 seconds, keeps only the main content, then
// downloads two files:
//   itchypet-archive-pages.json   [{ kind, path, category, mainHtml }]
//   itchypet-archive-images.json  { [absoluteUrl]: { type, base64 } }
// Import them with: node scripts/capture/import-bundle.ts <pages.json> <images.json>
// It does not try to get past any challenge; failed pages are listed in the pages file.

(async () => {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  // The site answers rate-limited or challenged requests with an empty 202, which
  // fetch treats as success. Treat any non-200 or empty body as blocked, and stop
  // after three blocks in a row instead of continuing to send requests.
  let blockedInARow = 0;
  const get = async (path) => {
    if (blockedInARow >= 3)
      throw new Error('stopped: site is blocking requests; retry later');
    const response = await fetch(path, { credentials: 'include' });
    const text = await response.text();
    if (response.status !== 200 || !text) {
      blockedInARow++;
      throw new Error(`blocked: HTTP ${response.status}, ${text.length} bytes`);
    }
    blockedInARow = 0;
    return text;
  };
  const parse = (html) => new DOMParser().parseFromString(html, 'text/html');

  const lists = [];
  for (let i = 1; i <= 12; i++)
    lists.push([
      'news',
      `/pet-health-resources/news-2/page/${i}/`,
      /^\/news\/[^/]+\/?$/,
      null
    ]);
  for (let i = 1; i <= 2; i++)
    lists.push([
      'faq',
      `/faq-category/hospitalfaq/page/${i}/`,
      /^\/faqs\/[^/]+\/?$/,
      'hospital'
    ]);
  for (let i = 1; i <= 5; i++)
    lists.push([
      'faq',
      `/faq-category/veterinary-health-care/page/${i}/`,
      /^\/faqs\/[^/]+\/?$/,
      'health-care'
    ]);
  lists.push([
    'video',
    '/video-category/helpful-tips-for-cats/',
    /^\/videos\/[^/]+\/?$/,
    null
  ]);
  lists.push([
    'video',
    '/video-category/helpful-tips-for-dogs/',
    /^\/videos\/[^/]+\/?$/,
    null
  ]);

  const targets = new Map();
  const failures = [];
  for (const [kind, listPath, pattern, category] of lists) {
    try {
      parse(await get(listPath))
        .querySelectorAll('a[href]')
        .forEach((anchor) => {
          const url = new URL(anchor.getAttribute('href'), location.origin);
          if (url.host !== location.host || !pattern.test(url.pathname)) return;
          const path = url.pathname.replace(/\/$/, '');
          if (!targets.has(path)) targets.set(path, { kind, path, category });
        });
    } catch (error) {
      failures.push({ path: listPath, error: String(error) });
    }
    await wait(1500);
  }

  const pages = [];
  for (const target of targets.values()) {
    try {
      const main = parse(await get(`${target.path}/`)).querySelector(
        '[role="main"]'
      );
      if (!main?.querySelector('h1')) throw new Error('no headline');
      pages.push({ ...target, mainHtml: main.outerHTML });
    } catch (error) {
      failures.push({ path: target.path, error: String(error) });
    }
    await wait(5000);
  }

  const images = {};
  const sources = new Set();
  for (const page of pages) {
    const main = parse(page.mainHtml);
    main
      .querySelectorAll('.post-content img[src]')
      .forEach((img) =>
        sources.add(new URL(img.getAttribute('src'), location.origin).href)
      );
    main
      .querySelectorAll('.post-content video[poster]')
      .forEach((video) =>
        sources.add(new URL(video.getAttribute('poster'), location.origin).href)
      );
  }
  for (const src of sources) {
    try {
      const response = await fetch(src, { credentials: 'include' });
      const blob = await response.blob();
      if (response.status !== 200 || !blob.size)
        throw new Error(`blocked: HTTP ${response.status}`);
      const base64 = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(',')[1]);
        reader.readAsDataURL(blob);
      });
      images[src] = { type: blob.type, base64 };
    } catch (error) {
      failures.push({ path: src, error: String(error) });
    }
    await wait(500);
  }

  const download = (name, data) => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify(data)], { type: 'application/json' })
    );
    link.download = name;
    link.click();
  };
  download('itchypet-archive-pages.json', {
    collectedAt: new Date().toISOString(),
    pages,
    failures
  });
  download('itchypet-archive-images.json', images);
})();
