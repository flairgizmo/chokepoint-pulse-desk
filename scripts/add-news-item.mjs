#!/usr/bin/env node
/**
 * add-news-item.mjs — add one sourced news item to QNT Desk and fetch its
 * thumbnail from the actual article. Used by the news autopilot (see
 * ~/workspace/qnt-desk/news-autopilot-cron-spec.md).
 *
 * Usage:
 *   node scripts/add-news-item.mjs \
 *     --id ice-usdc-margin --date 2026-12-07 --source CoinDesk \
 *     --title "NYSE owner ICE turns to Circle's USDC for futures collateral" \
 *     --body "One or two plain sentences, verified against the article." \
 *     --url https://www.coindesk.com/... --href-key iceUsdcCoindesk \
 *     --lane Market
 *
 * What it does:
 *  1. Adds the URL to src/data/sources.json under --href-key (skips if present).
 *  2. Inserts the item into THIS_MONTH in src/data/timeline.ts in date order
 *     (newest first). Refuses duplicates by id.
 *  3. Fetches the article, extracts og:image / twitter:image, downloads it to
 *     public/visuals/news/<id>.jpg (max 720px wide) and adds <id> to the
 *     NEWS_THUMBS set in src/ui/views.ts so the card uses the real image.
 *     If no image can be fetched, the item is still added but keeps its
 *     generated thumbnail, and the failure is printed for the run log.
 *  4. Prints a one-line summary for the autopilot log.
 *
 * It never invents facts: title/body/url come from the caller (the autopilot
 * agent, which verified them against the live article). It never touches
 * donation addresses, social links or anything else.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1 || i + 1 >= process.argv.length) throw new Error(`missing --${name}`);
  return process.argv[i + 1];
}

const id = arg('id');
const date = arg('date');
const source = arg('source');
const title = arg('title');
const body = arg('body');
const url = arg('url');
const hrefKey = arg('href-key');
const lane = arg('lane');

if (!/^[a-z0-9-]+$/.test(id)) throw new Error(`bad id: ${id}`);
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`bad date (need YYYY-MM-DD): ${date}`);
if (!['Official', 'Market', 'Event'].includes(lane)) throw new Error(`bad lane: ${lane}`);
if (!/^https?:\/\//.test(url)) throw new Error(`bad url: ${url}`);

// 1. sources.json
const sourcesPath = join(ROOT, 'src/data/sources.json');
const sources = JSON.parse(readFileSync(sourcesPath, 'utf8'));
if (sources[hrefKey] && sources[hrefKey] !== url) {
  throw new Error(`href key ${hrefKey} already maps to a different URL`);
}
sources[hrefKey] = url;
writeFileSync(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);

// 2. timeline.ts — insert into THIS_MONTH in date order (newest first).
// The list is kept sorted by date, so a new item goes before the first
// existing item older than it (same-date items keep their order).
const timelinePath = join(ROOT, 'src/data/timeline.ts');
let timeline = readFileSync(timelinePath, 'utf8');
if (timeline.includes(`id: '${id}'`)) throw new Error(`duplicate id in timeline: ${id}`);
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
const item = `  {
    id: '${esc(id)}',
    date: '${date}',
    source: '${esc(source)}',
    title: '${esc(title)}',
    body: '${esc(body)}',
    href: '${esc(hrefKey)}',
    lane: '${lane}',
  },
`;
const anchor = 'export const THIS_MONTH: MonthNote[] = [\n';
const at = timeline.indexOf(anchor);
if (at === -1) throw new Error('THIS_MONTH anchor not found in timeline.ts');
const bodyStart = at + anchor.length;
const dateRe = /date: '(\d{4}-\d{2}-\d{2})'/g;
let dm;
let insertAt = -1;
while ((dm = dateRe.exec(timeline)) !== null) {
  if (dm.index < bodyStart) continue;
  if (dm[1] < date) {
    insertAt = timeline.lastIndexOf('  {', dm.index);
    break;
  }
}
if (insertAt === -1) {
  const close = timeline.indexOf('\n];', bodyStart);
  if (close === -1) throw new Error('THIS_MONTH closing bracket not found');
  insertAt = close + 1;
}
timeline = timeline.slice(0, insertAt) + item + timeline.slice(insertAt);
writeFileSync(timelinePath, timeline);

// 3. Thumbnail from the actual article
const newsDir = join(ROOT, 'public/visuals/news');
mkdirSync(newsDir, { recursive: true });
const out = join(newsDir, `${id}.jpg`);
let thumb = 'none';
try {
  const html = execFileSync(
    'curl',
    ['-sL', '--max-time', '25', '-A', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36', url],
    { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 },
  );
  const pick = (re) => {
    const m = re.exec(html);
    return m ? m[1].replace(/&amp;/g, '&') : null;
  };
  const img =
    pick(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
    pick(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) ||
    pick(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i) ||
    pick(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image["']/i);
  if (!img) throw new Error('no og:image / twitter:image on the article page');
  const imgUrl = new URL(img, url).href;
  const tmp = join(newsDir, `.${id}.tmp`);
  execFileSync('curl', ['-sL', '--max-time', '25', '-A', 'Mozilla/5.0', imgUrl, '-o', tmp], { stdio: 'ignore' });
  const size = execFileSync('stat', ['-c', '%s', tmp], { encoding: 'utf8' }).trim();
  if (Number(size) < 3000) throw new Error(`downloaded image too small (${size} bytes)`);
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', tmp, '-vf', 'scale=720:-1', '-q:v', '4', out], { stdio: 'ignore' });
  execFileSync('rm', ['-f', tmp]);
  // 4. Wire it into the NEWS_THUMBS set in views.ts
  const viewsPath = join(ROOT, 'src/ui/views.ts');
  let views = readFileSync(viewsPath, 'utf8');
  if (!views.includes(`'${id}'`)) {
    const anchorViews = 'const NEWS_THUMBS = new Set([\n';
    const vat = views.indexOf(anchorViews);
    if (vat === -1) throw new Error('NEWS_THUMBS anchor not found in views.ts');
    views = views.slice(0, vat + anchorViews.length) + `  '${id}',\n` + views.slice(vat + anchorViews.length);
    writeFileSync(viewsPath, views);
  }
  thumb = imgUrl;
} catch (e) {
  console.error(`thumbnail: FAILED for ${id} — ${e.message}`);
}

console.log(`added ${id} (${date}, ${source}, ${lane}) thumb=${thumb === 'none' ? 'kept generated' : 'from article'}`);
if (thumb !== 'none') console.log(`  image: ${thumb}`);
console.log(`  local: public/visuals/news/${id}.jpg`);
