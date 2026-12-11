import { describe, expect, it } from 'vitest';
import { CALENDAR, THIS_MONTH } from '../src/data/timeline';
import { chapters, chaptersFor, papers } from '../src/data/catalog';
import { loadMiniState } from '../src/ui/miniplayer';
import {
  renderHome,
  renderNews,
  renderPatents,
  renderProgrammes,
  renderResearch,
  renderStandards,
  renderTechnology,
} from '../src/ui/views';

describe('News page without the broken river', () => {
  it('has no feed block, degraded state or headline count', () => {
    const html = renderNews();
    expect(html).not.toContain('Official Quant feed');
    expect(html).not.toContain('degraded');
    expect(html).not.toContain('matching headlines');
    expect(html).not.toContain('News feed blocked or empty');
    expect(html).not.toContain('data-news-list');
    expect(html).not.toContain('news-filter');
  });

  it('keeps this month’s sourced items on the page', () => {
    const html = renderNews();
    for (const n of THIS_MONTH) expect(html).toContain(n.title);
    expect(html).toContain('Sourced news');
  });
});

describe('Patents visibility', () => {
  it('lists all nine verified grants on the dedicated page', () => {
    const html = renderPatents();
    for (const no of [
      'JP7273053B2',
      'US11842335B2',
      'EP3493141B1',
      'JP7657255B2',
      'US12614167B2',
      'CN111433803B',
      'EP4002180B1',
      'JP7798875B2',
      'US12695634B2',
    ]) {
      expect(html).toContain(no);
    }
    expect(html).toContain('Family 1');
    expect(html).toContain('Family 2');
    expect(html).toContain('Family 3');
    expect(html).toContain('TrustTag');
    expect(html).toContain('is unverified and is not used here');
  });

  it('is linked from the homepage, Research and Standards', () => {
    expect(renderHome()).toContain('href="/patents"');
    expect(renderResearch()).toContain('href="/patents"');
    expect(renderStandards()).toContain('href="/patents"');
    expect(renderStandards()).toContain('id="patents"');
  });
});

describe('Stack accordion', () => {
  it('renders every rung as a clickable, expandable section', () => {
    const html = renderTechnology();
    for (const rung of ['apps', 'script', 'fusion', 'gate', 'ledgers']) {
      expect(html).toContain(`data-rung="${rung}"`);
    }
    expect(html).toContain('Click a product to open it');
    expect(html).toContain('Layer 2.5');
    expect(html).toContain('PayScript');
  });
});

describe('Programmes', () => {
  it('adds the Clearing House deal and keeps the partnerships index first', () => {
    const html = renderProgrammes();
    expect(html).toContain('id="clearing-house"');
    expect(html).toContain('On-Chain Money Initiative');
    expect(html).toContain('24 September 2026');
    expect(html).toContain('H1 2027');
    expect(html.indexOf('id="partnerships"')).toBeLessThan(html.indexOf('id="clearing-house"'));
    expect(html).toContain('neither announcement says participating banks will hold, buy or use QNT');
  });

  it('lists the latest and upcoming dates in the calendar', () => {
    const ids = CALENDAR.map((e) => e.id);
    expect(ids).toContain('tch-onchain-h1-2027');
    expect(ids).toContain('dtcc-proxy-h1-2027');
    expect(ids).toContain('fca-boe-central-bank-settlement-2028');
    expect(ids).toContain('clearstream-euroclear-2028');
    expect(CALENDAR.find((e) => e.id === 'tch-onchain-h1-2027')?.when).toBe('2027-H1');
  });
});

describe('Learning order', () => {
  it('opens the standards page with the academic map, and patents after ISO 20022', () => {
    const ids = chaptersFor('standards').map((c) => c.id);
    expect(ids[0]).toBe('acm');
    expect(ids.indexOf('patents')).toBeGreaterThan(ids.indexOf('iso20022'));
  });

  it('orders the technology page from what Overledger is not to the cloud plane', () => {
    const ids = chaptersFor('technology').map((c) => c.id);
    expect(ids[0]).toBe('not-l1');
    expect(ids.indexOf('dlt-platforms')).toBeLessThan(ids.indexOf('fusion'));
    expect(ids[ids.length - 1]).toBe('oracle');
  });

  it('keeps the library in learning order with the patents together', () => {
    expect(papers).toHaveLength(114);
    const ids = papers.map((p) => p.id);
    expect(ids[0]).toBe('mondelli-thesis-2017');
    expect(ids[1]).toBe('overledger-2018');
    const patentIds = ['hargreaves-vocalink', 'patent-app', 'patent-us', 'patent-ep', 'patent-jp', 'patent-us-multi', 'patent-ep-multi', 'patent-jp-multi'];
    const positions = patentIds.map((id) => ids.indexOf(id));
    expect(Math.max(...positions) - Math.min(...positions)).toBe(7);
    expect(ids.indexOf('tch-quant')).toBeGreaterThan(ids.indexOf('capgemini-quant'));
  });

  it('keeps the Clearing House chapter in the programmes data', () => {
    expect(chapters.some((c) => c.id === 'clearing-house')).toBe(true);
  });
});

describe('Mini player state', () => {
  it('returns null with no stored state (node has no localStorage)', () => {
    expect(loadMiniState()).toBeNull();
  });
});
