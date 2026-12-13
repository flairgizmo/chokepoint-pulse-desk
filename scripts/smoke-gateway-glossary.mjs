/** Smoke checks for the 13 Dec homepage + glossary changes.
 * Usage: node scripts/smoke-gateway-glossary.mjs [baseUrl] */
import puppeteer from 'puppeteer';

const base = process.argv[2] ?? 'http://localhost:8080';
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
};

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1280,900'],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  page.on('pageerror', (e) => check(`no page error (${e.message.slice(0, 80)})`, false));

  // --- Glossary: search matches the term name only ---
  await page.goto(`${base}/glossary`, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.waitForSelector('#gloss-search', { timeout: 10000 });
  await page.type('#gloss-search', 'KYC', { delay: 20 });
  await new Promise((r) => setTimeout(r, 600));
  const kycCount = await page.$eval('#gloss-count', (el) => el.textContent.trim());
  check('glossary "KYC" returns 1 term', kycCount === '1 terms', kycCount);
  const kycHeads = await page.$$eval('#gloss-groups .term h2', (els) => els.map((e) => e.textContent));
  check('glossary "KYC" shows only the KYC term', JSON.stringify(kycHeads) === '["KYC"]', kycHeads.join(', '));
  await page.evaluate(() => {
    const input = document.querySelector('#gloss-search');
    input.value = '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.type('#gloss-search', 'deposit', { delay: 20 });
  await new Promise((r) => setTimeout(r, 600));
  const depCount = await page.$eval('#gloss-count', (el) => el.textContent.trim());
  check('glossary "deposit" returns 1 term', depCount === '1 terms', depCount);
  const depHeads = await page.$$eval('#gloss-groups .term h2', (els) => els.map((e) => e.textContent));
  check('glossary "deposit" shows only Tokenised deposit', JSON.stringify(depHeads) === '["Tokenised deposit"]', depHeads.join(', '));

  // --- Homepage gateway: canvas renders, tabs switch the panel ---
  await page.goto(`${base}/`, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.waitForSelector('#gateway', { timeout: 10000 });
  await new Promise((r) => setTimeout(r, 1200));
  const canvasOk = await page.$eval('#gateway', (c) => c.width > 0 && c.height > 0);
  check('gateway canvas has size', canvasOk);
  const tabCount = await page.$$eval('[data-gateway-tab]', (els) => els.length);
  check('three layer tabs present', tabCount === 3, `${tabCount} tabs`);
  const defaultTitle = await page.$eval('[data-gateway-title]', (el) => el.textContent);
  check('default panel is Commercial deposits', defaultTitle === 'Commercial deposits', defaultTitle);

  await page.click('[data-gateway-tab="0"]');
  await new Promise((r) => setTimeout(r, 500));
  const t0 = await page.$eval('[data-gateway-title]', (el) => el.textContent);
  const l0 = await page.$eval('[data-gateway-link]', (el) => el.getAttribute('href'));
  const a0 = await page.$eval('[data-gateway-tab="0"]', (el) => el.classList.contains('is-active'));
  check('tab 0 switches panel to Wholesale · RTGS', t0 === 'Wholesale · RTGS' && a0, t0);
  check('tab 0 link points at /cbdc', l0 === '/cbdc', l0 ?? '');

  await page.click('[data-gateway-tab="2"]');
  await new Promise((r) => setTimeout(r, 500));
  const t2 = await page.$eval('[data-gateway-title]', (el) => el.textContent);
  const l2 = await page.$eval('[data-gateway-link]', (el) => el.getAttribute('href'));
  check('tab 2 switches panel to Tokens · agents', t2 === 'Tokens · agents', t2);
  check('tab 2 link points at /technology', l2 === '/technology', l2 ?? '');

  // Keyboard: focus the canvas, ArrowLeft steps back a layer.
  await page.click('[data-gateway-tab="1"]');
  await new Promise((r) => setTimeout(r, 400));
  await page.focus('#gateway');
  await page.keyboard.press('ArrowLeft');
  await new Promise((r) => setTimeout(r, 500));
  const tk = await page.$eval('[data-gateway-title]', (el) => el.textContent);
  check('ArrowLeft on canvas selects previous layer', tk === 'Wholesale · RTGS', tk);

  // Canvas is actually drawing (non-uniform pixels).
  const drawn = await page.$eval('#gateway', (c) => {
    const x = c.getContext('2d');
    const d = x.getImageData(0, 0, c.width, c.height).data;
    let seen = new Set();
    for (let i = 0; i < d.length; i += 400) seen.add(`${d[i]},${d[i + 1]},${d[i + 2]}`);
    return seen.size > 8;
  });
  check('gateway canvas is drawing', drawn);
} finally {
  await browser.close();
}
const failed = results.filter((r) => !r.ok).length;
console.log(failed ? `${failed} check(s) FAILED` : 'ALL CHECKS PASSED');
process.exit(failed ? 1 : 0);
