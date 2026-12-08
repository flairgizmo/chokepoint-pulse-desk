import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  OVERLEDGER_CHANGELOG,
  QUANT_FEED,
  SATP_ATOM,
} from '../src/modules/liveSources';
import { renderHome, renderPeople, renderNews } from '../src/ui/views';

describe('Live source URLs', () => {
  it('keeps the official Quant feed with a trailing slash', () => {
    expect(QUANT_FEED).toBe('https://quant.network/feed/');
    expect(OVERLEDGER_CHANGELOG).toContain('docs.overledger.dev');
    expect(SATP_ATOM).toContain('datatracker.ietf.org/group/satp');
  });
});

// News river removed 2026-12-08: the live headline feed (src/modules/news.ts)
// was deleted with its broken/degraded block on /news. The news page now
// shows sourced filings and this month's record only.

describe('Brand mark', () => {
  it('ships the bright Q mark, icon, motion beds, and lockup', () => {
    const svg = readFileSync('public/brand/qntdesk-mark.svg', 'utf8');
    expect(svg).toContain('#2F5BFF');
    expect(svg).toContain('#00D4AA');
    expect(svg).toContain('#EAF1FF');
    expect(existsSync('public/brand/qntdesk-lockup.jpg')).toBe(true);
    expect(existsSync('public/brand/qntdesk-icon.png')).toBe(true);
    // qntdesk-logo.png was deleted 2026-12-08: it was byte-identical to
    // qntdesk-icon.png and referenced nowhere. The icon is the one raster mark.
    expect(existsSync('public/brand/qntdesk-og.jpg')).toBe(true);
    expect(existsSync('public/visuals/beds/hero.mp4')).toBe(true);
    expect(existsSync('public/visuals/beds/gateway.mp4')).toBe(true);
    expect(existsSync('public/visuals/stills/sterling.jpg')).toBe(true);
    expect(existsSync('public/people/verdian.jpg')).toBe(true);
    expect(existsSync('public/people/hargreaves.jpg')).toBe(true);
    expect(existsSync('public/people/riley.jpg')).toBe(true);
    expect(existsSync('public/people/yates.jpg')).toBe(true);
  });
});

describe('Public desk', () => {
  it('puts the interactive mark and official constellation on the home page', () => {
    const html = renderHome();
    expect(html).toContain('id="gateway"');
    expect(html).toContain('/marks/barclays.svg');
    expect(html).toContain('/visuals/stories/city.jpg');
    expect(html).not.toContain('Nothing invented');
    expect(html).toContain('/visuals/stills/hero.jpg');
    expect(html).toContain('docs.overledger.dev');
    expect(html).toContain('https://www.youtube.com/watch?v=IfXSET1rEOE');
    expect(html).not.toContain('five minutes each');
  });

  it('opens official people stories and sourced news in a new tab', () => {
    const people = renderPeople();
    expect(people).toContain('/people/verdian.jpg');
    expect(people).toContain('https://quant.network/people/gilbert-verdian/');
    expect(people).toContain('people-rail');
    expect(people).toContain('/people/tasca.jpg');
    const news = renderNews();
    expect(news).toContain('Open the source');
    expect(news).not.toContain('Ctrl+K');
  });
});
