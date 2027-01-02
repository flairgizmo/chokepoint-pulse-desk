import { QNT_CONTRACT } from '../data/catalog';
import { fetchMarkets, staleCache, type MarketPrint } from '../modules/markets';
import { mountMiniPlayer, resumeMiniPlayerIfPlaying } from './miniplayer';
import { wirePlayer } from './player';
import { mountGateway, GATEWAY_PANELS } from './gateway';
import { esc, fmtCompact, fmtMoney, fmtPct, fmtQty } from './html';
import {
  DISCLAIMER,
  sparklineSvg,
  renderCbdc,
  renderDonate,
  renderGlossary,
  renderGlossaryGroups,
  glossaryFilter,
  renderHome,
  renderMarkets,
  renderEpisode,
  renderNews,
  renderNotFound,
  renderPatents,
  renderPodcast,
  renderPeople,
  renderProgrammes,
  renderRead,
  renderResearch,
  renderResearchGrid,
  researchCountLabel,
  renderStandards,
  renderTechnology,
  renderVision,
} from './views';
import type { PaperRegion, PaperSort } from '../data/catalog';

interface Route {
  name: string;
  id?: string;
}

export class QntDesk {
  private root: HTMLElement;
  private tessDispose: (() => void) | null = null;
  private markets: MarketPrint | null = staleCache();
  private abort: AbortController | null = null;

  constructor(root: HTMLElement) {
    this.root = root;
  }

  start(): void {
    this.bindNav();
    mountMiniPlayer();
    this.render();
    void this.refreshFeeds();
    window.setInterval(() => void this.refreshFeeds(), 30_000);
  }

  private bindNav(): void {
    window.addEventListener('popstate', () => this.render());
    window.addEventListener('hashchange', () => {
      if (location.hash.startsWith('#mission/')) this.go('/', true);
      // A hash-only change (back/forward, or a pasted anchor on a loaded
      // page) does not re-render, so scroll to the anchor here.
      else this.scrollToHash();
    });
    document.addEventListener('click', (ev) => {
      const target = ev.target as HTMLElement;
      const more = this.root.querySelector('details.more');
      if (more instanceof HTMLDetailsElement && more.open && !target.closest('details.more')) {
        more.open = false;
      }
      const a = target.closest('a');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('mailto:') || a.target === '_blank') return;
      ev.preventDefault();
      this.go(href);
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') this.closeMenu();
    });
    document.addEventListener('click', (ev) => {
      const btn = (ev.target as HTMLElement).closest?.('[data-copy]') as HTMLButtonElement | null;
      if (!btn || !this.root.contains(btn)) return;
      const value = btn.dataset.copy ?? '';
      const done = (): void => {
        btn.textContent = 'Copied';
        const toast = this.root.querySelector<HTMLElement>('#toast');
        if (toast) {
          toast.textContent = 'Copied';
          toast.classList.add('show');
          window.setTimeout(() => toast.classList.remove('show'), 1600);
        }
        window.setTimeout(() => {
          btn.textContent = 'Copy';
        }, 1600);
      };
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard
          .writeText(value)
          .then(done)
          .catch(() => this.copyFallback(value, done));
      } else {
        this.copyFallback(value, done);
      }
    });
    this.syncLegacyHash();
  }

  private syncLegacyHash(): void {
    const raw = location.hash.replace(/^#/, '');
    if (raw.startsWith('mission/')) this.go('/', true);
  }

  private go(path: string, replace = false): void {
    const apply = (): void => {
      const url = path.startsWith('/') ? path : `/${path}`;
      if (replace) history.replaceState({}, '', url);
      else history.pushState({}, '', url);
      this.closeMenu();
      window.scrollTo(0, 0);
      this.render();
      const heading = this.root.querySelector<HTMLElement>('main h1');
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    };
    apply();
  }

  private parse(): Route {
    const path = location.pathname.replace(/\/$/, '') || '/';
    const parts = path.split('/').filter(Boolean);
    if (parts.length === 0) return { name: 'home' };
    const head = parts[0];
    if (head === 'desk' || head === 'ops' || head === 'how' || head === 'notes' || head === 'note') return { name: 'news' };
    if (head === 'read' && parts[1]) return { name: 'read', id: parts[1] };
    if (head === 'podcast' && parts[1]) return { name: 'episode', id: parts[1] };
    if (head === 'people' && parts[1]) return { name: 'people', id: parts[1] };
    return { name: head };
  }

  private render(): void {
    this.tessDispose?.();
    this.tessDispose = null;
    const route = this.parse();
    const body = this.body(route);
    this.root.innerHTML = this.shell(body, route);
    this.wire(route);
    // The mini player lives outside #root; if something was playing when the
    // last page unmounted, it resumes here from the saved position.
    resumeMiniPlayerIfPlaying();
  }

  private body(route: Route): string {
    switch (route.name) {
      case 'home':
        return renderHome();
      case 'vision':
        return renderVision();
      case 'technology':
        return renderTechnology();
      case 'programmes':
      case 'institutional':
        return renderProgrammes();
      case 'cbdc':
        return renderCbdc();
      case 'standards':
        return renderStandards();
      case 'patents':
        return renderPatents();
      case 'team':
      case 'people':
        return renderPeople();
      case 'research':
      case 'library':
        return renderResearch();
      case 'read':
        return route.id ? renderRead(route.id) : renderNotFound();
      case 'podcast':
        return renderPodcast();
      case 'episode':
        return route.id ? renderEpisode(route.id) : renderNotFound();
      case 'glossary':
        return renderGlossary();
      case 'markets':
        return renderMarkets(this.markets ?? undefined);
      case 'news':
        return renderNews();
      case 'donate':
        return renderDonate();
      default:
        return renderNotFound();
    }
  }

  private shell(body: string, route: Route): string {
    const price = this.markets?.priceUsd != null ? fmtMoney(this.markets.priceUsd) : '—';
    const chg = this.markets?.change24h;
    const live = this.markets?.status === 'live';
    const vol =
      this.markets?.volume24h != null ? `Vol ${fmtCompact(this.markets.volume24h)}` : '';
    const cap =
      this.markets?.marketCap != null ? `Mcap ${fmtCompact(this.markets.marketCap)}` : '';
    return `
      <div class="app">
        <header class="top">
          <div class="top-bar">
          <a class="brand" href="/" aria-label="QntDesk home">
            <img class="logo" src="/brand/qntdesk-icon.png" width="36" height="36" alt="" />
            <span class="word">Qnt<span>Desk</span></span>
          </a>
          <nav class="nav" aria-label="Primary">
            <a href="/news" ${route.name === 'news' ? 'aria-current="page"' : ''}>News</a>
            <a href="/podcast" ${route.name === 'podcast' || route.name === 'episode' ? 'aria-current="page"' : ''}>Podcast</a>
            <a href="/vision" ${route.name === 'vision' ? 'aria-current="page"' : ''}>Vision</a>
            <a href="/programmes" ${route.name === 'programmes' || route.name === 'institutional' ? 'aria-current="page"' : ''}>Programmes</a>
            <a href="/research" ${route.name === 'research' || route.name === 'library' || route.name === 'read' ? 'aria-current="page"' : ''}>Research</a>
            <details class="more">
              <summary>More</summary>
              <div class="more-menu">
                <a href="/people">People</a>
                <a href="/technology">The stack</a>
                <a href="/news">News</a>
                <a href="/markets">Markets</a>
                <a href="/cbdc">CBDC</a>
                <a href="/standards">Standards</a>
                <a href="/patents">Patents</a>
                <a href="/glossary">Glossary</a>
                <a href="/donate">Donate</a>
              </div>
            </details>
          </nav>
          <div class="top-tools">
            <a class="donate-top" href="/donate" target="_blank" rel="noopener" aria-label="Donate to QNT Desk, opens in a new tab">Donate</a>
            <span class="social-links">
              <a href="https://www.youtube.com/@qntdesk" rel="noopener noreferrer" target="_blank">YouTube</a>
              <a href="https://www.instagram.com/qntdesk/" rel="noopener noreferrer" target="_blank">Instagram</a>
            </span>
            <a class="qnt-chip" href="/markets"><i class="${live ? 'live' : ''}"></i> QNT <strong>${esc(price)}</strong> ${chg != null ? `<em class="${chg >= 0 ? 'up' : 'down'}">${esc(fmtPct(chg))}</em>` : ''}</a>
            <a class="btn btn-primary cta-nav" href="/podcast"><span class="btn-swap"><span>Start the series</span><span>Open Podcast</span></span><span class="btn-arrow" aria-hidden="true">↗</span></a>
            <button type="button" class="icon-btn menu-btn" data-open-menu aria-label="Open menu" aria-expanded="false">☰</button>
          </div>
          </div>
          <div class="mobile-nav" id="mobile-nav">
            <a href="/news">News</a>
            <a href="/podcast">Podcast</a>
            <a href="https://www.youtube.com/@qntdesk" rel="noopener noreferrer" target="_blank">QNTDesk YouTube</a>
            <a href="https://www.instagram.com/qntdesk/" rel="noopener noreferrer" target="_blank">QNTDesk Instagram</a>
            <a href="/markets">Markets</a>
            <a href="/vision">Vision</a>
            <a href="/technology">Stack</a>
            <a href="/programmes">Programmes</a>
            <a href="/cbdc">CBDC</a>
            <a href="/people">People</a>
            <a href="/research">Research</a>
            <a href="/standards">Standards</a>
            <a href="/patents">Patents</a>
            <a href="/glossary">Glossary</a>
            <a href="/donate">Donate</a>
          </div>
        </header>
        <div class="market-bar">
          <a href="/markets">Markets</a>
          <div class="market-ticker" aria-label="Live QNT market print">
            <div class="market-track">
              <span data-bar-print>${esc(price)} ${chg != null ? fmtPct(chg) : ''} 24h</span>
              <span data-bar-vol>${esc(vol)}</span>
              <span data-bar-cap>${esc(cap)}</span>
              <span class="chip live" data-bar-status${live ? '' : ' hidden'}>Live</span>
              <span data-bar-venue>${esc(this.markets?.venue ? `${this.markets.venue} QNT-USD` : '')}</span>
            </div>
            <div class="market-track" aria-hidden="true">
              <span data-bar-print>${esc(price)} ${chg != null ? fmtPct(chg) : ''} 24h</span>
              <span data-bar-vol>${esc(vol)}</span>
              <span data-bar-cap>${esc(cap)}</span>
              <span class="chip live" data-bar-status${live ? '' : ' hidden'}>Live</span>
              <span data-bar-venue>${esc(this.markets?.venue ? `${this.markets.venue} QNT-USD` : '')}</span>
            </div>
          </div>
          <a href="/news" class="push">News →</a>
        </div>
        <main>${body}</main>
        <section class="follow-band" aria-label="Follow QNT Desk">
          <div class="follow-band-inner">
            <div class="follow-band-copy">
              <h2>Follow QNT Desk</h2>
              <p>Daily posts and videos on Quant, interoperability, tokenisation and programmable money.</p>
            </div>
            <div class="follow-band-actions">
              <a class="btn follow-btn follow-btn-instagram" href="https://www.instagram.com/qntdesk/" rel="noopener noreferrer" target="_blank">Follow on Instagram</a>
              <a class="btn follow-btn follow-btn-youtube" href="https://www.youtube.com/@qntdesk" rel="noopener noreferrer" target="_blank">Subscribe on YouTube</a>
            </div>
          </div>
        </section>
        <footer class="foot">
          <div class="foot-grid">
            <div class="foot-col">
              <span class="word">Qnt<span>Desk</span></span>
              <p>The Internet of Value. Overledger, programmable money, and the people building it.</p>
            </div>
            <nav class="foot-col" aria-label="Live">
              <p class="kicker"><i class="section-dot" aria-hidden="true"></i>Live</p>
              <a href="/news">News</a>
              <a href="/markets">Markets</a>
              <a href="/podcast">Podcast</a>
              <a href="/donate">Donate</a>
            </nav>
            <nav class="foot-col" aria-label="Encyclopedia">
              <p class="kicker"><i class="section-dot" aria-hidden="true"></i>Encyclopedia</p>
              <a href="/vision">Vision</a>
              <a href="/technology">The stack</a>
              <a href="/programmes">Programmes</a>
              <a href="/cbdc">CBDC</a>
            </nav>
            <nav class="foot-col" aria-label="Research">
              <p class="kicker"><i class="section-dot" aria-hidden="true"></i>Research</p>
              <a href="/research">Library</a>
              <a href="/people">People</a>
              <a href="/standards">Standards</a>
              <a href="/patents">Patents</a>
              <a href="/glossary">Glossary</a>
            </nav>
          </div>
          <div class="foot-legal">
            <p>${esc(DISCLAIMER)}</p>
            <p class="voices-inline">
              <a href="https://www.youtube.com/@qntdesk" rel="noopener noreferrer" target="_blank">QNTDesk YouTube</a>
              <a href="https://www.instagram.com/qntdesk/" rel="noopener noreferrer" target="_blank">QNTDesk Instagram</a>
              <a href="https://x.com/quantnetwork" rel="noopener noreferrer" target="_blank">@quantnetwork</a>
              <a href="https://x.com/OverledgerDev" rel="noopener noreferrer" target="_blank">@OverledgerDev</a>
              <a href="https://x.com/gverdian" rel="noopener noreferrer" target="_blank">@gverdian</a>
              <span class="mono">QNT ${esc(QNT_CONTRACT)}</span>
            </p>
          </div>
        </footer>
        <div class="toast" id="toast" role="status" aria-live="polite"></div>
      </div>`;
  }

  private wire(route: Route): void {
    this.root.querySelector('[data-open-menu]')?.addEventListener('click', () => {
      const nav = this.root.querySelector('#mobile-nav');
      const btn = this.root.querySelector('[data-open-menu]');
      if (!nav || !btn) return;
      const open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    this.wireGateway();
    this.wireMotionBeds();
    if (route.name === 'podcast' || route.name === 'episode') wirePlayer(this.root);
    if (route.name === 'markets') this.hydrateMarkets();
    if (route.name === 'home') this.hydrateHomeLive();
    if (route.name === 'research' || route.name === 'library') {
      // Live filter: update only the grid, the count and the featured block.
      // Re-rendering the whole <main> here used to destroy the search input
      // after the first keystroke (focus lost, typing went nowhere).
      const input = this.root.querySelector<HTMLInputElement>('#lib-search');
      const select = this.root.querySelector<HTMLSelectElement>('#lib-sort');
      const apply = () => {
        const on = this.root.querySelector<HTMLButtonElement>('#research-regions .chip.is-on');
        const region = (on?.dataset.region ?? 'ALL') as PaperRegion | 'ALL';
        const q = input?.value ?? '';
        const sort = (select?.value ?? 'newest') as PaperSort;
        const grid = this.root.querySelector('#research-grid');
        if (grid) grid.innerHTML = renderResearchGrid(q, region, sort);
        const count = this.root.querySelector('#lib-count');
        if (count) count.textContent = researchCountLabel(q, region);
        const featured = this.root.querySelector<HTMLElement>('#research-featured');
        if (featured) featured.hidden = q.trim() !== '' || region !== 'ALL' || sort !== 'newest';
      };
      input?.addEventListener('input', apply);
      select?.addEventListener('change', apply);
      this.root.querySelectorAll<HTMLButtonElement>('#research-regions [data-region]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.root.querySelectorAll('#research-regions .chip').forEach((c) => c.classList.remove('is-on'));
          btn.classList.add('is-on');
          apply();
        });
      });
    }
    if (route.name === 'programmes' || route.name === 'institutional') {
      const input = this.root.querySelector<HTMLInputElement>('#prog-search');
      input?.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        this.root.querySelectorAll('#prog-grid .chapter, #prog-grid .reveal').forEach((el) => {
          const hit = !q || (el.textContent ?? '').toLowerCase().includes(q);
          (el as HTMLElement).hidden = !hit;
        });
      });
    }
    if (route.name === 'glossary') {
      // Update only the groups and the count — re-rendering the whole
      // <main> here destroyed the search input after the first keystroke
      // (focus lost, typing went nowhere), which is why search felt broken.
      const input = this.root.querySelector<HTMLInputElement>('#gloss-search');
      const apply = () => {
        const q = input?.value ?? '';
        const groups = this.root.querySelector('#gloss-groups');
        if (groups) {
          groups.innerHTML = renderGlossaryGroups(q);
          // The empty state carries its own clear button; re-attach it on
          // every render since innerHTML replaces the node.
          groups.querySelector('#gloss-clear')?.addEventListener('click', () => {
            if (input) input.value = '';
            apply();
            input?.focus();
          });
        }
        const count = this.root.querySelector('#gloss-count');
        if (count) {
          const n = glossaryFilter(q).length;
          count.textContent = `${n} term${n === 1 ? '' : 's'}`;
        }
      };
      input?.addEventListener('input', apply);
      this.root.querySelector('#gloss-go')?.addEventListener('click', () => {
        apply();
        input?.focus();
      });
    }
    if (route.name === 'technology') {
      // Stack accordion: clicking a rung opens it and closes the others.
      this.root.querySelectorAll<HTMLDetailsElement>('.stack-rung').forEach((rung) => {
        rung.addEventListener('toggle', () => {
          if (!rung.open) return;
          this.root.querySelectorAll<HTMLDetailsElement>('.stack-rung').forEach((other) => {
            if (other !== rung) other.open = false;
          });
        });
      });
    }
    if (route.name === 'standards') {
      this.root.querySelectorAll('.stage-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          btn.parentElement?.classList.toggle('open');
        });
      });
      this.root.querySelector('.stage')?.classList.add('open');
    }
    if (route.name === 'people') {
      const id = route.id || location.hash.replace(/^#/, '');
      if (id) document.getElementById(id)?.scrollIntoView({ block: 'start' });
    }
    // Deep links: a URL hash (#fca-boe-roadmap, #family-1, #grants, a chapter
    // id) must land on that exact item once the SPA has rendered. Open any
    // closed <details> ancestors first so the item is visible, then scroll.
    // This covers #donate too (the support strip carries id="donate").
    this.scrollToHash();
  }

  private scrollToHash(): void {
    try {
      const hashId = decodeURIComponent(location.hash.replace(/^#/, ''));
      if (hashId && !hashId.startsWith('mission/')) {
        const target = document.getElementById(hashId);
        if (target) {
          if (target instanceof HTMLDetailsElement) target.open = true;
          let anc = target.parentElement;
          while (anc) {
            if (anc instanceof HTMLDetailsElement) anc.open = true;
            anc = anc.parentElement;
          }
          // Instant, not smooth: the page sets scroll-behavior: smooth, and
          // a smooth scroll's destination goes stale while lazy images above
          // the target load and push it down. An instant jump lets the
          // browser's scroll anchoring keep the target in place instead.
          target.scrollIntoView({ block: 'start', behavior: 'instant' });
          // Re-assert once the layout above has settled, unless the reader
          // has scrolled away meanwhile (scrollY moved) or the anchor
          // changed. A stale smooth scroll is what stranded readers before.
          const y = window.scrollY;
          window.setTimeout(() => {
            if (window.scrollY === y && document.getElementById(hashId) === target) {
              target.scrollIntoView({ block: 'start', behavior: 'instant' });
            }
          }, 900);
        }
      }
    } catch {
      // A malformed hash is not a reason to break the page.
    }
  }

  private copyFallback(value: string, done: () => void): void {
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      /* clipboard unavailable */
    }
    ta.remove();
    done();
  }

  private wireGateway(): void {
    const canvas = this.root.querySelector('#gateway');
    // A glossary term once shared this id and crashed wire() here, killing
    // every handler below it (glossary search included). Only mount on a
    // real canvas.
    if (!canvas || !(canvas instanceof HTMLCanvasElement)) return;
    const gw = mountGateway(canvas, { onSelect: (id) => this.updateGatewayPanel(id) });
    this.tessDispose = gw.dispose;
    this.root.querySelectorAll<HTMLElement>('[data-gateway-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.gatewayTab);
        if (id === 0 || id === 1 || id === 2) gw.select(id);
      });
    });
  }

  /** Swap the layer panel under the homepage lattice, with a short fade. */
  private updateGatewayPanel(id: 0 | 1 | 2): void {
    const panel = this.root.querySelector<HTMLElement>('[data-gateway-panel]');
    if (!panel) return;
    const meta = GATEWAY_PANELS[id];
    const title = panel.querySelector('[data-gateway-title]');
    const note = panel.querySelector('[data-gateway-note]');
    const link = panel.querySelector<HTMLAnchorElement>('[data-gateway-link]');
    if (title) title.textContent = meta.name;
    if (note) note.textContent = meta.note;
    if (link) {
      link.textContent = meta.link;
      link.href = meta.href;
    }
    panel.style.setProperty('--layer', meta.color);
    this.root.querySelectorAll('[data-gateway-tab]').forEach((b) => {
      b.classList.toggle('is-active', Number((b as HTMLElement).dataset.gatewayTab) === id);
    });
    panel.animate(
      [
        { opacity: 0, transform: 'translateY(6px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 240, easing: 'ease-out' },
    );
  }

  private wireMotionBeds(): void {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.root.querySelectorAll<HTMLVideoElement>('video.hero-bed, video.era-bed, video.visual-bed, video.page-bed, video.story-bed').forEach((vid) => {
      if (reduced) {
        vid.removeAttribute('autoplay');
        vid.pause();
      }
    });
  }

  private hydrateMarkets(): void {
    const tape = this.root.querySelector('[data-mk]');
    if (!this.markets) return;
    if (!tape) {
      const main = this.root.querySelector('main');
      if (main) main.innerHTML = renderMarkets(this.markets);
      return;
    }
    const p = this.markets;
    const set = (sel: string, text: string): void => {
      this.root.querySelectorAll(sel).forEach((el) => {
        el.textContent = text;
      });
    };
    const circ = p.circulating;
    const total = p.totalSupply;
    const pct = circ && total ? Math.min(100, (circ / total) * 100) : 0;
    const outside = circ != null && total != null ? Math.max(0, total - circ) : null;
    set('[data-mk-price]', p.priceUsd != null ? fmtMoney(p.priceUsd) : '—');
    const chg = this.root.querySelector('[data-mk-change]');
    if (chg) {
      chg.textContent = `${p.change24h != null ? fmtPct(p.change24h) : '—'} 24h`;
      chg.className = (p.change24h ?? 0) >= 0 ? 'up' : 'down';
    }
    set('[data-mk-vol]', p.volume24h != null ? fmtMoney(p.volume24h, 0) : '—');
    set('[data-mk-cap]', p.marketCap != null ? fmtMoney(p.marketCap, 0) : '—');
    set(
      '[data-mk-range]',
      `${p.high24h != null ? fmtMoney(p.high24h) : '—'} / ${p.low24h != null ? fmtMoney(p.low24h) : '—'}`,
    );
    set('[data-mk-circ]', circ != null ? fmtQty(circ) : '—');
    set('[data-mk-circ2]', circ != null ? fmtQty(circ) : '—');
    set('[data-mk-total]', total != null ? fmtQty(total) : '—');
    set('[data-mk-total2]', total != null ? fmtQty(total) : '—');
    set('[data-mk-outside]', outside != null ? fmtQty(outside) : '—');
    set('[data-mk-meta]', `Updated ${p.updated ?? '—'} · ${p.venue ?? ''}`);
    set(
      '[data-mk-ath]',
      `${pct ? `${pct.toFixed(1)}% circulating` : 'Supply figures will appear when CoinGecko answers.'} · ATH ${p.ath != null ? fmtMoney(p.ath) : '—'} · ATL ${p.atl != null ? fmtMoney(p.atl) : '—'}`,
    );
    const status = this.root.querySelector('[data-mk-status]');
    if (status) {
      status.textContent = p.status;
      status.className = `chip ${p.status.toLowerCase()}`;
    }
    const bar = this.root.querySelector<HTMLElement>('[data-mk-bar]');
    if (bar) bar.style.width = `${pct}%`;
    const spark = this.root.querySelector('[data-mk-spark]');
    if (spark) spark.innerHTML = sparklineSvg(p.sparkline ?? []);
    const ring = this.root.querySelector('.token-visual');
    if (ring && circ && total) {
      const arc = ring.querySelector('.supply-ring-arc');
      if (arc) {
        const r = 46;
        const c = 2 * Math.PI * r;
        const dash = (pct / 100) * c;
        arc.setAttribute('stroke-dasharray', `${dash.toFixed(2)} ${c.toFixed(2)}`);
      }
      const label = ring.querySelector('text');
      if (label) label.textContent = `${pct.toFixed(1)}%`;
    }
    const err = this.root.querySelector<HTMLElement>('[data-mk-error]');
    if (err) {
      err.hidden = !p.error;
      err.textContent = p.error ?? '';
    }
  }

  private hydrateHomeLive(): void {
    const price = this.root.querySelector('[data-home-price]');
    const meta = this.root.querySelector('[data-home-meta]');
    if (price && this.markets?.priceUsd != null) {
      price.textContent = fmtMoney(this.markets.priceUsd);
    }
    if (meta && this.markets) {
      const liveNow = this.markets.status === 'live';
      meta.textContent = `${this.markets.venue} · ${liveNow ? 'Live' : 'Updating'} · ${this.markets.change24h != null ? fmtPct(this.markets.change24h) : ''}`;
    }
  }

  private async refreshFeeds(): Promise<void> {
    this.abort?.abort();
    this.abort = new AbortController();
    const { signal } = this.abort;
    try {
      const m = await fetchMarkets(signal);
      this.markets = m;
      // The header chip shows price AND the 24h change: update both, plus
      // the live dot. Updating only <strong> left a stale percentage next
      // to a fresh price (seen live: pill −2.67% against a −3.85% bar).
      const chip = this.root.querySelector('.qnt-chip');
      if (chip) {
        const strong = chip.querySelector('strong');
        if (strong && m.priceUsd != null) strong.textContent = fmtMoney(m.priceUsd);
        const em = chip.querySelector('em');
        if (em && m.change24h != null) {
          em.textContent = fmtPct(m.change24h);
          em.className = m.change24h >= 0 ? 'up' : 'down';
        }
        const dot = chip.querySelector('i');
        if (dot) dot.className = m.status === 'live' ? 'live' : '';
      }
      // The market bar loops: every data-bar field appears twice (two
      // identical tracks), so update all copies, not just the first.
      this.root.querySelectorAll('[data-bar-print]').forEach((el) => {
        if (m.priceUsd != null) {
          el.textContent = `${fmtMoney(m.priceUsd)} ${m.change24h != null ? fmtPct(m.change24h) : ''} 24h`;
        }
      });
      this.root.querySelectorAll('[data-bar-vol]').forEach((el) => {
        if (m.volume24h != null) el.textContent = `Vol ${fmtCompact(m.volume24h)}`;
      });
      this.root.querySelectorAll('[data-bar-cap]').forEach((el) => {
        if (m.marketCap != null) el.textContent = `Mcap ${fmtCompact(m.marketCap)}`;
      });
      this.root.querySelectorAll('[data-bar-status]').forEach((el) => {
        const liveNow = m.status === 'live';
        el.textContent = liveNow ? 'Live' : '';
        el.className = 'chip live';
        (el as HTMLElement).hidden = !liveNow;
      });
      this.root.querySelectorAll('[data-bar-venue]').forEach((el) => {
        el.textContent = m.venue ? `${m.venue} QNT-USD` : '';
      });
      const route = this.parse();
      if (route.name === 'markets') this.hydrateMarkets();
      if (route.name === 'home') this.hydrateHomeLive();
    } catch {
      /* last-good already applied inside fetchers */
    }
  }

  private closeMenu(): void {
    this.root.querySelector('#mobile-nav')?.classList.remove('is-open');
    this.root.querySelector('[data-open-menu]')?.setAttribute('aria-expanded', 'false');
    this.root.querySelectorAll('details.more').forEach((el) => {
      (el as HTMLDetailsElement).open = false;
    });
  }
}
