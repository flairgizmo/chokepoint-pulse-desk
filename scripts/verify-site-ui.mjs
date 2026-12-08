// Headless verification for the 2026-12-08 site UI round (mini player,
// stack accordion, patents, programmes, news page). Run against the dev
// server:  node scripts/verify-site-ui.mjs [baseUrl]
import puppeteer from 'puppeteer';

const base = process.argv[2] ?? 'http://localhost:8080';
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  page.on('pageerror', (e) => console.log('PAGE ERROR:', String(e).slice(0, 300)));
  await page.goto(`${base}/podcast/internet-of-value`, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'networkidle0' });

  // 1. Mini player: hidden with no state, appears and sounds on Play.
  check('mini player hidden before playback', await page.evaluate(() => {
    const el = document.getElementById('mini-player');
    return !!el && el.hidden;
  }));
  await page.click('[data-play]');
  await sleep(2500);
  const playing = await page.evaluate(() => {
    const el = document.getElementById('mini-player');
    const audio = el?.querySelector('audio');
    const main = document.querySelector('[data-player] audio');
    return {
      barVisible: !!el && !el.hidden,
      title: el?.querySelector('[data-mp-title]')?.textContent ?? '',
      miniPaused: audio?.paused,
      mainPaused: main?.paused,
      mainTime: main?.currentTime ?? -1,
      stored: JSON.parse(localStorage.getItem('qntdesk.miniplayer.v1') ?? 'null'),
    };
  });
  check('mini player appears with episode title on Play', playing.barVisible && playing.title.includes('Internet of Value'), playing.title);
  check('main player is sounding after Play', playing.mainPaused === false, `t=${playing.mainTime.toFixed(1)}`);
  check('playback state remembered in localStorage', playing.stored?.episodeId === 'internet-of-value' && playing.stored?.playing === true);

  // 2. Navigate (SPA) — mini player keeps playing across route changes.
  await page.evaluate(() => {
    const a = [...document.querySelectorAll('a')].find((x) => x.getAttribute('href') === '/news');
    a?.click();
  });
  await sleep(2000);
  const afterNav = await page.evaluate(() => {
    const el = document.getElementById('mini-player');
    const audio = el?.querySelector('audio');
    return {
      url: location.pathname,
      barVisible: !!el && !el.hidden,
      paused: audio?.paused,
      time: audio?.currentTime ?? -1,
      title: el?.querySelector('[data-mp-title]')?.textContent ?? '',
    };
  });
  check('SPA navigation reached /news', afterNav.url === '/news', afterNav.url);
  check('mini player keeps playing after navigating to /news', afterNav.barVisible && afterNav.paused === false, `t=${afterNav.time.toFixed(1)}`);
  check('mini player still shows the episode after navigation', afterNav.title.includes('Internet of Value'));

  // 3. News page: no feed block, THIS_MONTH stays.
  const news = await page.evaluate(() => ({
    body: document.body.innerText,
    hasDegraded: document.body.innerText.includes('degraded'),
    hasFeedBlock: document.body.innerText.includes('News feed blocked'),
    hasWire: !!document.querySelector('.wire'),
    hasIce: document.body.innerText.includes('ICE'),
    hasDtcc: document.body.innerText.includes('DTCC and Broadridge'),
  }));
  check('news page has no degraded/feed text', !news.hasDegraded && !news.hasFeedBlock && !news.hasWire);
  check('news page keeps this month’s items', news.hasIce && news.hasDtcc);

  // 4. Second navigation — still playing on /technology; stack accordion.
  await page.evaluate(() => {
    const a = [...document.querySelectorAll('a')].find((x) => x.getAttribute('href') === '/technology');
    a?.click();
  });
  await sleep(1500);
  const stillPlaying = await page.evaluate(() => {
    const audio = document.querySelector('#mini-player audio');
    return { url: location.pathname, paused: audio?.paused, time: audio?.currentTime ?? -1 };
  });
  check('mini player still playing after navigating to /technology', stillPlaying.url === '/technology' && stillPlaying.paused === false, `t=${stillPlaying.time.toFixed(1)}`);
  const stack = await page.evaluate(() => {
    const rungs = [...document.querySelectorAll('.stack-rung')].map((d) => ({ id: d.dataset.rung, open: d.open }));
    return rungs;
  });
  check('stack renders 5 rungs, gate open by default', stack.length === 5 && stack.find((r) => r.id === 'gate')?.open === true, JSON.stringify(stack));
  await page.evaluate(() => {
    document.querySelector('.stack-rung[data-rung="fusion"] summary')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
  await sleep(400);
  const stackAfter = await page.evaluate(() => [...document.querySelectorAll('.stack-rung')].map((d) => ({ id: d.dataset.rung, open: d.open })));
  check('clicking Fusion opens it and closes the gate', stackAfter.find((r) => r.id === 'fusion')?.open === true && stackAfter.find((r) => r.id === 'gate')?.open === false, JSON.stringify(stackAfter));
  check('Fusion expanded text explains the rollup', await page.evaluate(() => document.querySelector('.stack-rung[data-rung="fusion"] .stack-more')?.textContent.includes('Layer 2.5')));

  // 5. Mini player controls while playing (SPA page — no full reload yet):
  // minimise, restore, and confirm playback never stopped.
  await page.evaluate(() => document.querySelector('[data-mp-min]')?.click());
  await sleep(300);
  check('minimise collapses the bar', await page.evaluate(() => document.getElementById('mini-player')?.classList.contains('is-min')));
  await page.evaluate(() => document.querySelector('[data-mp-min]')?.click());
  await sleep(2000);
  const minRestored = await page.evaluate(() => {
    const audio = document.querySelector('#mini-player audio');
    return { paused: audio?.paused, time: audio?.currentTime ?? -1 };
  });
  check('mini player still playing after minimise/restore', minRestored.paused === false, `t=${minRestored.time.toFixed(1)}`);

  // 6. Patents page reachable from the homepage in a few clicks.
  await page.goto(`${base}/`, { waitUntil: 'networkidle0' });
  const homePatents = await page.evaluate(() => {
    const a = [...document.querySelectorAll('a')].find((x) => x.getAttribute('href') === '/patents');
    return !!a;
  });
  check('homepage links to /patents', homePatents);
  await page.goto(`${base}/patents`, { waitUntil: 'networkidle0' });
  const patents = await page.evaluate(() => ({
    url: location.pathname,
    text: document.body.innerText,
    grants: ['JP7273053B2', 'US11842335B2', 'EP3493141B1', 'JP7657255B2', 'US12614167B2', 'CN111433803B', 'US12695634B2'].filter((n) => document.body.innerText.includes(n)).length,
  }));
  check('patents page lists all 7 verified grants', patents.grants === 7, `${patents.grants}/7`);
  check('patents page names all three families', ['Family 1', 'Family 2', 'Family 3'].every((f) => patents.text.includes(f)));

  // 7. Programmes: Clearing House + calendar dates.
  await page.goto(`${base}/programmes`, { waitUntil: 'networkidle0' });
  const prog = await page.evaluate(() => ({
    text: document.body.innerText,
    order: document.body.innerHTML.indexOf('id="partnerships"') < document.body.innerHTML.indexOf('id="clearing-house"'),
  }));
  check('programmes page has the Clearing House deal', prog.text.includes('On-Chain Money Initiative') && prog.text.includes('24 September 2026'));
  check('partnerships index renders before the Clearing House chapter', prog.order);
  check('calendar shows H1 2027 Clearing House date', prog.text.includes('H1') && prog.text.includes('2027'));

  // 8. Full reload cannot auto-resume audio (browser autoplay policy), but
  // the bar must remember the episode, paused. Then close clears it.
  await page.reload({ waitUntil: 'domcontentloaded' });
  await sleep(800);
  const afterReload = await page.evaluate(() => {
    const el = document.getElementById('mini-player');
    return { visible: !!el && !el.hidden, title: el?.querySelector('[data-mp-title]')?.textContent ?? '' };
  });
  check('reload remembers the episode (paused bar)', afterReload.visible && afterReload.title.includes('Internet of Value'), afterReload.title);
  await page.evaluate(() => document.querySelector('[data-mp-close]')?.click());
  await sleep(300);
  check('close hides the bar and clears state', await page.evaluate(() => {
    const el = document.getElementById('mini-player');
    return !!el?.hidden && localStorage.getItem('qntdesk.miniplayer.v1') === null;
  }));

  // 9. Mobile emulation: bar fits, minimise works.
  const mob = await browser.newPage();
  await mob.emulate({
    viewport: { width: 390, height: 844, isMobile: true, hasTouch: true },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  });
  await mob.goto(`${base}/podcast/internet-of-value`, { waitUntil: 'domcontentloaded' });
  await mob.evaluate(() => localStorage.clear());
  await mob.reload({ waitUntil: 'domcontentloaded' });
  await mob.waitForSelector('[data-play]', { timeout: 15000 });
  await mob.tap('[data-play]');
  await sleep(2000);
  const mobState = await mob.evaluate(() => {
    const el = document.getElementById('mini-player');
    const audio = el?.querySelector('audio');
    return {
      visible: !!el && !el.hidden,
      fits: el ? el.getBoundingClientRect().width <= window.innerWidth : false,
      mainPlaying: !document.querySelector('[data-player] audio')?.paused,
    };
  });
  check('mobile: mini player appears and fits the viewport', mobState.visible && mobState.fits, JSON.stringify(mobState));
  await mob.evaluate(() => {
    const a = [...document.querySelectorAll('a')].find((x) => x.getAttribute('href') === '/news');
    a?.click();
  });
  await sleep(1500);
  const mobNav = await mob.evaluate(() => {
    const audio = document.querySelector('#mini-player audio');
    return { url: location.pathname, paused: audio?.paused };
  });
  check('mobile: playback continues across navigation', mobNav.url === '/news' && mobNav.paused === false);
  await mob.close();
} finally {
  await browser.close();
}
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
