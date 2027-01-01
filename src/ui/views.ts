import {
  chaptersFor,
  chaptersNewestFirst,
  didYouKnow,
  featuredPapers,
  filterPapers,
  paperById,
  paperRegions,
  papers,
  papersSorted,
  type PaperRegion,
  type PaperSort,
  quotesFor,
  quotesForPerson,
  sourceUrl,
  sources,
  QNT_CONTRACT,
  QNT_BURN_TX,
  type Chapter,
  type Paper,
  type Quote,
} from '../data/catalog';
import { GROUP_LABEL, PEOPLE, type Person, type PersonGroup } from '../data/people';
import { GLOSSARY } from '../data/glossary';
import { featuredNote, notesForEra, notesFromDesk, noteById, type NoteEra, type NotePost } from '../data/notes';
import { episodesInOrder, episodeById, episodeByN } from '../data/podcast';
import { CALENDAR, GBTD_BANKS, GBTD_BANKS_LIVE, MONEY_LAYERS, OFFICIAL_VOICES, SATP_STAGES, THIS_MONTH, TIMELINE } from '../data/timeline';
import type { MarketPrint } from '../modules/markets';
import { esc, extLink, fmtMoney, fmtPct, fmtQty } from './html';
import { markFor } from '../data/marks';
import { playerMarkup, relatedEpisodeCard } from './player';
import { GATEWAY_PANELS } from './gateway';

export const DISCLAIMER =
  'Educational research. Names, marks and documents belong to their owners. Nothing here is financial advice. Crypto is volatile.';

export function kicker(text: string): string {
  return `<p class="kicker"><i class="section-dot" aria-hidden="true"></i>${esc(text)}</p>`;
}

function displayTitle(title: string, mute = ''): string {
  if (!mute) return esc(title);
  return `${esc(title)} <span class="display-mute">${esc(mute)}</span>`;
}

type VisualId = 'hero' | 'history' | 'gateway' | 'sterling' | 'future' | 'london';

export function pageHero(k: string, title: string, lede: string, mute = '', bed?: VisualId): string {
  return `<header class="page-hero">
    ${bed ? `<div class="page-stage">${visualBed(bed, 'page-bed')}</div>` : ''}
    ${kicker(k)}
    <div class="hero-split">
      <h1 class="display">${displayTitle(title, mute)}</h1>
      ${lede ? `<p class="lede">${esc(lede)}</p>` : ''}
    </div>
  </header>`;
}

function pill(href: string, label: string, hover: string, kind: 'primary' | 'ghost' = 'primary'): string {
  return `<a class="btn btn-${kind}" href="${esc(href)}"><span class="btn-swap"><span>${esc(label)}</span><span>${esc(hover)}</span></span><span class="btn-arrow" aria-hidden="true">↗</span></a>`;
}

function visualBed(id: VisualId, cls = 'visual-bed', eager = false): string {
  const src = `/visuals/stills/${id}.jpg`;
  // Responsive variants (480w / 960w) so phones never download the 1920px bed.
  const srcset = `/visuals/stills/${id}-480.jpg 480w, /visuals/stills/${id}-960.jpg 960w, ${src} 1920w`;
  const sizes = '(max-width: 640px) 480px, (max-width: 1100px) 960px, 1920px';
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<img class="${esc(cls)}" src="${esc(src)}" srcset="${esc(srcset)}" sizes="${sizes}" alt="" width="1920" height="1080" decoding="async" ${loading} />`;
}

function constellation(): string {
  const nodes: Array<[string, string, string]> = [
    ['Overledger', sources.overledger, 'Gateway OS'],
    ['PayScript', sources.payscript, 'Programmability'],
    ['GBTD', sources.gbtdUkFinance, 'UK Finance'],
    ['SATP', sources.satpCore, 'IETF draft'],
    ['2018 paper', sources.whitepaperUcl, 'UCL Discovery'],
    ['Fusion', sources.fusionMainnet, 'Layer 2.5'],
    ['x402', sources.x402Org, 'Linux Foundation'],
    ['Quant', sources.about, 'quant.network'],
    ['Docs', 'https://docs.overledger.dev/', 'Developer hub'],
    ['@quantnetwork', 'https://x.com/quantnetwork', 'Official'],
    ['@OverledgerDev', 'https://x.com/OverledgerDev', 'Builders'],
    ['@gverdian', 'https://x.com/gverdian', 'Founder'],
  ];
  return `<section class="constellation">
    ${kicker('Open the sources')}
    <div class="section-head">
      <h2 class="display">The network, as links.</h2>
      <p class="lede-sm">Official pages, the 2018 paper, and the rooms this story actually sits in.</p>
    </div>
    <ul class="constellation-grid">${nodes
      .map(
        ([label, href, sub]) =>
          `<li><a href="${esc(href)}" target="_blank" rel="noopener noreferrer"><strong>${esc(label)}</strong><span>${esc(sub)}</span></a></li>`,
      )
      .join('')}</ul>
  </section>`;
}

function qntDeskFilms(): string {
  const videos: Array<{ title: string; href: string; meta: string; thumb: string; vertical?: boolean }> = [
    {
      title: 'The UK Just Put Dates on Tokenisation — 18 Initiatives, One Roadmap',
      href: 'https://youtu.be/nyoC-PAmrSE',
      meta: 'Video 1 · 3:38 · Follow-up to the FCA / Bank of England roadmap',
      thumb: '/visuals/yt-video1.jpg',
    },
    {
      title: 'Lloyds Just Put Tokenised Deposits in a Wallet — A UK First',
      href: 'https://youtu.be/xZBk-VPkm8Y',
      meta: 'Video 2 · 4:21 · The first private digital asset wallet from a UK bank',
      thumb: '/visuals/yt-video2.jpg',
    },
    {
      title: 'AI Agents Are Starting to Pay — Chainalysis, BlackRock and the Machine-Native Economy',
      href: 'https://youtu.be/IIIE0XoO6PU',
      meta: 'Video 3 · 11:17 · x402 and machine-to-machine payments',
      thumb: '/visuals/yt-video3.jpg',
    },
    {
      title: 'Bank Money Just Went Retail — HSBC RedCoin and Stripe’s Stablecoin Cards',
      href: 'https://youtu.be/VViQFk6V-es',
      meta: 'Video 4 · 9:07 · Tokenised deposits reach the high street',
      thumb: '/visuals/yt-video4.jpg',
    },
    {
      title: 'The Market’s Plumbing Is Going Onchain — DTCC, Broadridge and the Tokenised Share’s Vote',
      href: 'https://youtu.be/zDhnT9XdTKg',
      meta: 'Video 5 · 11:40 · Proxy voting for DTC-tokenised equities',
      thumb: '/visuals/yt-video5.jpg',
    },
    {
      title: 'The Quantum Upgrade Is Being Built — Bitcoin’s Post-Quantum Blueprint',
      href: 'https://youtu.be/mkzmM-XjVsw',
      meta: 'Video 6 · 15:32 · The 7 December design, Binance’s move, the BN254 warning',
      thumb: '/visuals/yt-video6.jpg',
    },
    {
      title: 'Stablecoins Become Collateral — ICE, USDC and the 21 December Rule Change',
      href: 'https://youtu.be/1ljJ8koxyps',
      meta: 'Video 7 · 10:04 · USDC accepted as margin at ICE Futures U.S.',
      thumb: '/visuals/yt-video7.jpg',
    },
  ];
  return `<section class="film-rail">
    ${kicker('QNT Desk on YouTube')}
    <div class="section-head">
      <h2 class="display">QNT Desk’s own videos.</h2>
      <p class="lede-sm">Each video follows an Instagram post in detail. Thumbnails are real frames from the videos themselves.</p>
    </div>
    <ul class="film-grid">${videos
      .map(
        (v) => `<li>
          <a class="film-card has-thumb${v.vertical ? ' is-vertical' : ''}" href="${esc(v.href)}" target="_blank" rel="noopener noreferrer">
            <img src="${esc(v.thumb)}" alt="" width="${v.vertical ? 270 : 480}" height="${v.vertical ? 480 : 270}" loading="lazy" decoding="async" />
            <div>
              <p class="kicker">${esc(v.vertical ? 'Short' : 'YouTube')}</p>
              <strong>${esc(v.title)}</strong>
              <span>${esc(v.meta)}</span>
            </div>
          </a>
        </li>`,
      )
      .join('')}</ul>
  </section>`;
}

function filmRail(): string {
  const films: Array<{ title: string; href: string; who: string; kind: string; thumb?: string }> = [
    {
      title: 'Hyperledger in Depth',
      href: sources.hyperledgerRileyYt,
      who: 'Dr Luke Riley · LF Decentralized Trust',
      kind: 'YouTube',
      thumb: '/visuals/thumbs/film-hyperledger-depth.jpg',
    },
    {
      title: 'Joining Forces for Standardisation',
      href: sources.belchiorInatbaYt,
      who: 'INATBA interoperability session, 2024',
      kind: 'YouTube',
      thumb: '/visuals/thumbs/film-inatba-standardisation.jpg',
    },
    {
      title: 'Hyperledger Cacti workshop',
      href: sources.cactiWorkshopYt,
      who: 'LF Decentralized Trust · blockchain interoperability',
      kind: 'YouTube',
      thumb: '/visuals/thumbs/film-cacti-workshop.jpg',
    },
    {
      title: 'Formalizing interoperability',
      href: sources.formalizingInteropYt,
      who: 'Rafael Belchior and Dhinakaran Vinayagamurthy',
      kind: 'YouTube',
      thumb: '/visuals/thumbs/film-formalizing-interop.jpg',
    },
    {
      title: 'An hour with Quant Network',
      href: sources.hyperledgerRileyTalk,
      who: 'LF Decentralized Trust webinar page',
      kind: 'Talk',
      thumb: '/visuals/thumbs/film-hour-with-quant.jpg',
    },
    {
      title: 'Overledger platform',
      href: sources.overledger,
      who: 'Official product page',
      kind: 'quant.network',
      thumb: '/visuals/thumbs/film-overledger-platform.jpg',
    },
    {
      title: 'GBTD — UK Finance',
      href: sources.gbtdUkFinance,
      who: 'Live tokenised sterling deposits',
      kind: 'Press',
      thumb: '/visuals/thumbs/film-gbtd-uk-finance.jpg',
    },
    {
      title: '2018 whitepaper',
      href: sources.whitepaperUcl,
      who: 'Verdian, Tasca, Paterson, Mondelli',
      kind: 'UCL',
      thumb: '/visuals/thumbs/film-whitepaper-2018.jpg',
    },
    {
      title: 'SATP Core',
      href: sources.satpCore,
      who: 'IETF draft — not a Quant SKU',
      kind: 'Standards',
      thumb: '/visuals/thumbs/film-satp-core.jpg',
    },
    {
      title: 'IFGS 2026 panel',
      href: sources.ifgs2026,
      who: 'UK multi-money ecosystem — Quant’s note',
      kind: 'Event',
      thumb: '/visuals/thumbs/film-ifgs-2026.jpg',
    },
    {
      title: 'Sibos 2026',
      href: sources.sibos2026,
      who: 'Miami Beach — Quant at stand DISL51',
      kind: 'Event',
      thumb: '/visuals/thumbs/film-sibos-2026.jpg',
    },
    {
      title: 'Three-layer digital money',
      href: sources.threeLayer,
      who: 'Gilbert Verdian · 23 April 2026',
      kind: 'Essay',
      thumb: '/visuals/thumbs/film-three-layer-money.jpg',
    },
  ];
  return `<section class="film-rail">
    ${kicker('Watch and read')}
    <div class="section-head">
      <h2 class="display">Interviews, conferences, the original pages.</h2>
      <p class="lede-sm">One picture per film, made for QNT Desk. Official rooms. Click through and you leave for the source.</p>
    </div>
    <ul class="film-grid">${films
      .map(
        (f) => `<li>
          <a class="film-card${f.thumb ? ' has-thumb' : ''}" href="${esc(f.href)}" target="_blank" rel="noopener noreferrer">
            <img src="${esc(f.thumb ?? '/visuals/stills/gateway.jpg')}" alt="" width="480" height="270" loading="lazy" decoding="async" />
            <div>
              <p class="kicker">${esc(f.kind)}</p>
              <strong>${esc(f.title)}</strong>
              <span>${esc(f.who)}</span>
            </div>
          </a>
        </li>`,
      )
      .join('')}</ul>
  </section>`;
}

function chapterCard(c: Chapter): string {
  return chapterReveal(c, false);
}

function chapterReveal(c: Chapter, open = false): string {
  return `<details class="reveal chapter" id="${esc(c.id)}"${open ? ' open' : ''}>
    <summary>
      ${kicker(c.kicker)}
      <h2>${esc(c.title)}</h2>
    </summary>
    <div class="reveal-body"><p>${esc(c.body)}</p></div>
  </details>`;
}

function quoteCard(q: Quote): string {
  return `<blockquote class="quote-card">
    <span class="qmark" aria-hidden="true">“</span>
    <p>${esc(q.text)}</p>
    <footer>
      <strong>${esc(q.who)}</strong>
      <span>${esc(q.role)}</span>
      ${extLink(sourceUrl(q.href), 'Read the source')}
      ${q.note ? `<p class="note">${esc(q.note)}</p>` : ''}
    </footer>
  </blockquote>`;
}

function quoteRail(page?: string, limit = 6): string {
  const list = quotesFor(page).slice(0, limit);
  if (!list.length) return '';
  const [first, ...rest] = list;
  return `<section class="quote-rail">
    ${kicker('In their words')}
    <h2 class="display">The people building the Internet of Value.</h2>
    ${quoteCard(first).replace('class="quote-card"', 'class="quote-card quote-feature"')}
    ${rest.length ? `<div class="quote-scroll">${rest.map(quoteCard).join('')}</div>` : ''}
  </section>`;
}

function stackVisual(): string {
  // Accordion: click a rung to highlight it and open its fuller explanation;
  // the app shell closes the other rungs. Copy is from the site's own
  // chapters (fusion, payscript-flow, oracle, not-l1, connectors, dlt-platforms).
  const rungs: Array<[string, string, string, string]> = [
    [
      'apps',
      'Flow Applications',
      'MCP-callable workflows. Agents and humans run the same steps.',
      'Flow Applications package Overledger connectivity as reusable workflows. Every Flow Application auto-exposes MCP tool definitions — natural-language hints, risk classifications, idempotency flags — so the same steps a human runs in Quant Connect can be run by Claude Desktop, Cursor, or a headless agent. MCP itself is an open protocol, not a Quant product.',
    ],
    [
      'script',
      'PayScript',
      'Programmability at the account. Named in the GBTD stack.',
      'PayScript is Quant’s published programming layer for programmable money, named in the GBTD stack. At the UK Finance Digital Innovation Summit (30 June 2026) Quant demonstrated it live: a parent account mints tokenised deposits into a subsidiary when its balance falls below a threshold — milliseconds, no phone call, no reconciliation queue. That is programmable commercial-bank money, not a Bank of England product.',
    ],
    [
      'fusion',
      'Fusion',
      'Layer 2.5 multi-ledger rollup. Trusted Node is who processes it.',
      'Fusion is Quant’s multi-ledger rollup — a “Layer 2.5” — connecting dozens of networks in one execution environment, live on mainnet since June 2026. Fusion apps are the shippable unit. A 2026 Japanese patent, Quant says, protects the multi-DLT token method behind it. The Trusted Node Program is Quant’s own account of who is allowed to process a transaction on that network: KYC-verified operators in chosen jurisdictions.',
    ],
    [
      'gate',
      'Overledger · QuantNet',
      'Gateway OS. The bank-facing name for the same architecture.',
      'Overledger is the gateway operating system: it sits above ledgers and core systems the way TCP/IP sat above physical networks — a gateway, not a twelfth chain. QuantNet is the bank-facing product name for the same architecture, built on the architecture that underpins GBTD. Quant describes it as patented and ISO 20022-native, with governance, KYC, AML and audit trails claimed as embedded. Quant’s own 2018 announcement put the integration at three lines of code and eight minutes, against the eight months and £3 million an enterprise would otherwise spend getting started with blockchain — with no forced migration off existing legacy systems, and an API Quant describes as fully regulatory compliant.',
    ],
    [
      'ledgers',
      'Ledgers & rails',
      'Fabric, Ethereum, Corda, RTGS, SWIFT, Faster Payments. The gateway maps; it does not replace.',
      'Banks typically run two or three platforms at once for different jobs: Ethereum for open smart contracts, Hyperledger Fabric for permissioned channels, Corda where data is shared only with the parties to a transaction, Besu for private Ethereum tooling — and RTGS, SWIFT and Faster Payments underneath. Overledger’s claim is to sit above all of them: map the instruction once, settle it on whichever ledger the job needs.',
    ],
  ];
  return `<section class="stack-visual">
    ${kicker('The stack')}
    <h2 class="display">How the products sit. <span class="display-mute">One gate, many ledgers.</span></h2>
    <p class="lede-sm">Click a product to open it — what it is, what it is for, and where it is used.</p>
    <ol class="stack-rungs">${rungs
      .map(
        ([id, title, short, full]) =>
          `<li><details class="stack-rung" data-rung="${esc(id)}">
            <summary><strong>${esc(title)}</strong><span>${esc(short)}</span></summary>
            <div class="stack-more"><p>${esc(full)}</p></div>
          </details></li>`,
      )
      .join('')}</ol>
  </section>`;
}

function layerBands(): string {
  return `<ol class="layer-bands">${MONEY_LAYERS.map(
    (l) =>
      `<li data-band="${esc(l.n)}"><span class="n">${esc(l.n)}</span><div><h3>${esc(l.title)}</h3><p>${esc(l.body)}</p></div></li>`,
  ).join('')}</ol>`;
}

function dateStamp(iso: string): { day: string; rest: string } {
  const day = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (day) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return { day: String(Number(day[3])), rest: `${months[Number(day[2]) - 1]} ${day[1]}` };
  }
  const quarter = /^(\d{4})-Q(\d)$/.exec(iso);
  if (quarter) return { day: `Q${quarter[2]}`, rest: quarter[1] };
  const half = /^(\d{4})-H([12])$/.exec(iso);
  if (half) return { day: `H${half[2]}`, rest: half[1] };
  return { day: iso, rest: '' };
}

function wordmarkLi(label: string, href: string): string {
  const external = href.startsWith('http');
  const mark = markFor(label);
  const tile = mark
    ? `<img class="wm-logo" src="${esc(mark)}" alt="" width="56" height="56" />`
    : `<span class="wm" aria-hidden="true">${esc(label[0] ?? '?')}</span>`;
  return `<li class="wordmark">${tile}<a href="${esc(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)}</a></li>`;
}

// News thumbnails taken from the actual linked articles (see
// public/visuals/news/MAPPING.md). Items without a real article image keep
// their generated note thumbnail.
const NEWS_THUMBS = new Set([
  'dfsa-token-definitions-in-force-2027',
  'nydfs-post-quantum-alert-2026-12-31',
  'blackrock-buidl-december-growth-rwa-monitor',
  'huntington-post-quantum-target-2027',
  'citic-bank-ecny-operator-launch',
  'pharos-post-quantum-devnet-zan-advisor',
  'tokenised-deposits-boardroom-57-percent-banks-quant',
  'anthropic-openai-banks-post-quantum-encryption-clock',
  'sofi-paxos-five-others-genius-act-licences',
  'korea-fsc-blockchain-network-separation-sandbox',
  'vietnam-scex-first-licensed-crypto-exchange',
  'ethena-usat-usde-backing-cap',
  'finance-websites-post-quantum-key-exchange-scan',
  'india-rbi-cross-border-digital-rupee-talks',
  'kazakhstan-digital-assets-committee-q1-2027',
  'ark-bank-occ-stablecoin-approval',
  'china-banks-post-quantum-cybersecurity-spending-2027',
  'bnb-chain-cas20-stablecoin-tokenised-asset-standard',
  'x402-autonomous-agent-claude-alpha',
  'korea-fsc-post-quantum-financial-sector',
  'algorand-post-quantum-enterprise-multichain',
  'sbi-jym-tokenised-yen-mmf',
  'cubs-x402-agent-computer',
  'stake-tokenised-us-healthcare-property',
  'x402-base-payments-registered-agents',
  'stellar-passes-solana-tokenised-rwa',
  'payai-x402-bnb-smart-chain',
  'dtcc-tokenization-100-securities',
  'sbi-jpysc-ethereum-circulation-january-2027',
  'us-treasury-genius-state-stablecoin-rule',
  'india-meity-ai-agent-payment-liability',
  'korea-brokerages-tokenized-securities-consortium',
  'quant-quantmas-clearing-house-onchain-money',
  'brale-nx-post-quantum-stablecoin-clearing',
  'ondo-asset-management-one-japanese-etfs',
  'xrp-ledger-post-quantum-vote-q1-2027',
  'okx-x-layer-post-quantum-mainnet',
  'bank-of-japan-blockchain-settlement-paper',
  'coinbase-bitcoin-quantum-92-percent-january-2027',
  'robinhood-post-quantum-q1-2027',
  'us-house-post-quantum-letter-banks',
  'quant-quantmas-network-of-networks-uk-finance',
  'ecb-tokenised-deposits-evolution-paper',
  'france-tokenisation-group-eu-dlt-pilot-permanent',
  'stripe-bridge-national-trust-bank',
  'digit-bloomberg-tradeweb-trading',
  'quant-quantmas-tokenised-deposits-network-era',
  'kakao-pay-coinbase-won-stablecoin',
  'jpmorgan-blockchain-deposit-accounts-japan-banks',
  'hazel-network-open-tokenised-deposits',
  'quant-quantmas-sibos-takeaways',
  'ice-usdc-margin-live-98-cents',
  'hkma-quantum-finance-expert-group',
  'raiffeisen-usdc-cross-border-pilot-infobip',
  'microsoft-post-quantum-target-end-2027',
  'quant-quantmas-programmable-settlement-murex',
  'hsbc-stablecoin-payments-482bn-outlook',
  'tokenised-money-market-funds-3bn-sec',
  'canton-post-quantum-signing-live-mainnet',
  'canton-post-quantum-roadmap-july-2027',
  'edx-sofi-tokenised-deposit-settlement',
  'bis-central-banks-tokenised-wholesale-money',
  'sui-agent-payments-public-beta',
  'quant-quantmas-agentic-ai-payments',
  'paystand-operating-account-usdb',
  'korea-hangang-deposit-token-phase-two',
  'quant-quantmas-fusion-mainnet',
  'moneygram-crossmint-post-quantum-stellar',
  'claireline-tokenised-deposits-six-banks',
  'circle-post-quantum-readiness-target',
  'microsoft-dtcc-magnetar-private-verification',
  'quant-quantmas-synchronisation-lab',
  'quant-quantmas-murex-collaboration',
  'swissquote-taurus-post-quantum-bank-transactions',
  'dcp-openassets-dcjpy-cross-border',
  'boe-final-systemic-stablecoin-rules',
  'stripe-vault-for-agents',
  'sec-broker-dealer-tokenised-custody',
  'uk-treasury-committee-digital-assets-inquiry',
  'quant-quantmas-japanese-patent',
  'allunity-agentic-payments',
  'ecb-pontes-34-participants',
  'uae-post-quantum-finance',
  'blackrock-buidl-adi-chain',
  'efg-first-live-tokenised-trades',
  'franco-german-tokenisation-report',
  'project-athena',
  'kfw-dlt-bonds-2027',
  'ice-clear-street-nyse-ats',
  'citi-stablecoin-deposits-base',
  'amina-tokenised-mmfs',
  'uk-stablecoins-emoney-exit',
  'seoul-deposit-token-pilot',
  'eu-digital-euro-deal',
  'sec-adviser-blockchain-records',
  'lch-tokenised-collateral',
  'dbs-physical-gold-token',
  'neal-banks-more-important',
  'nasdaq-latitude-ats',
  'nyse-clear-street-avalanche',
  'grayscale-2027-outlook',
  'stablecoin-executives-2027-outlook',
  'quant-unified-assets',
  'stripe-stablecoin-payouts-51',
  'boj-tokenised-deposits',
  'tch-nyse-tokenised-deposits',
  'fdic-genius-final-rules',
  'sec-selway-tokenisation-priorities',
  'nyse-tokenised-securities-platform',
  'broadridge-tokenised-shares',
  'cboe-ondo-tokenised-stocks',
  'qivalis-eurqi',
  'openzeppelin-bitmine-tokenisation',
  'circle-usdc-eurc-sandbox',
  'bitcoin-post-quantum',
  'dtcc-broadridge-vote',
  'clearstream-euroclear-network',
  'lloyds-wallet',
  'fca-boe-roadmap',
  'hmt-digit',
  'sibos-miami-note',
  'patent-order',
  'tasca-risk',
  'rosalind-concluded',
  // Recovered 2026-12-08 (see public/visuals/news/MAPPING.md): real article
  // images via Wayback Machine snapshots, plus ukf-roadmap via the
  // article page itself. Four images could not be recovered from the
  // article and use new AI-generated stand-ins instead (see MAPPING.md):
  // ice-usdc-margin, chainalysis-gen-labs (CoinDesk, 429-blocked),
  // nyse-tokenised-securities-platform (ICE press release is text-only),
  // broadridge-tokenised-shares (CoinDesk, no Wayback snapshot),
  // quant-unified-assets (Quant article has no og:image; Kling stand-in).
  'ice-usdc-margin',
  'chainalysis-gen-labs',
  'trusted-node',
  'ukf-roadmap',
  'ukf-report',
  'http-402',
  'mcp-flows',
  'three-layer',
  'boe-lab-not-live',
  'rln-to-gbtd',
  'iso-decade',
  'oracle-fabric',
  'mondelli-thesis',
]);

function storyArt(id: string, _era: NoteEra): string {
  if (NEWS_THUMBS.has(id)) return `/visuals/news/${id}.jpg`;
  return `/visuals/thumbs/note-${id}.jpg`;
}

function filterBox(id: string, placeholder: string, value: string, extra = ''): string {
  return `<div class="toolbar filter-bar">
    <input type="search" id="${esc(id)}" placeholder="${esc(placeholder)}" value="${esc(value)}" />
    ${extra}
  </div>`;
}

export function sparklineSvg(values: number[]): string {
  if (values.length < 2) return '';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const w = 560;
  const h = 120;
  const pts = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - ((v - min) / span) * (h - 8) - 4;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const up = values[values.length - 1] >= values[0];
  const stroke = up ? '#0f7a4a' : '#c62828';
  const fill = up ? 'rgba(15,122,74,0.14)' : 'rgba(198,40,40,0.12)';
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" role="img" aria-label="Seven-day CoinGecko sparkline"><polygon fill="${fill}" points="${pts} ${w},${h} 0,${h}"/><polyline fill="none" stroke="${stroke}" stroke-width="3" points="${pts}"/></svg>`;
}

/** Did-you-know: every page shows its own questions, never the same four
 * everywhere. Pass the page's category to draw from it; otherwise the block
 * rotates through the full list from a hash of the page key, so two pages
 * never open on the same set. */
function dykBlock(key = 'general', count = 4): string {
  const pool = didYouKnow.filter((d) => d.category === key);
  const source = pool.length >= count ? pool : didYouKnow;
  let start = 0;
  if (pool.length < count) {
    let h = 0;
    for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    start = h % source.length;
  }
  const items = Array.from(
    { length: Math.min(count, source.length) },
    (_, i) => source[(start + i) % source.length],
  );
  const list = items
    .map(
      (d) => `<li class="dyk-card">
        <p class="kicker">${esc(d.category)}</p>
        <details>
          <summary class="dyk-q">${esc(d.q)}</summary>
          <p>${esc(d.a)}</p>
        </details>
        <a class="text-link" href="${esc(d.to || '/')}">${esc(d.cta || 'Open')} →</a>
      </li>`,
    )
    .join('');
  return `<section class="dyk">
    ${kicker('Did you know')}
    <h2 class="display">The future of money, <span class="display-mute">as a question.</span></h2>
    <ul class="dyk-list">${list}</ul>
    <p><a class="text-link" href="/news">Sourced news →</a></p>
  </section>`;
}

function noteCard(n: NotePost, featured = false): string {
  const href = n.href?.startsWith('http') ? n.href : n.related || '/news';
  const external = href.startsWith('http');
  const teaser = n.body.length > 140 ? `${n.body.slice(0, 140).trim()}…` : n.body;
  return `<a class="note-card news-card${featured ? ' is-feature' : ''}" data-era="${esc(n.era)}" href="${esc(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>
    <img class="note-art" src="${esc(storyArt(n.id, n.era))}" alt="" width="720" height="420" loading="lazy" decoding="async" />
    <p class="kicker">${esc(n.kicker)} · ${esc(n.era)}</p>
    <h3>${esc(n.title)}</h3>
    <p>${esc(teaser)}</p>
    <span class="text-link">${external ? 'Open the source' : 'Open the chapter'} →</span>
  </a>`;
}

function eraStrip(): string {
  return `<section class="era-strip" id="eras">
    ${kicker('History · Present · Future')}
    <h2 class="display">Three chapters. <span class="display-mute">One network of networks.</span></h2>
    <ol class="era-grid">
      <li data-era="history">
        ${visualBed('history', 'era-bed')}
        <div class="era-copy">
        <p class="kicker">History</p>
        <h3>2015–2023</h3>
        <p>Verdian proposes ISO/TC 307. The 2018 whitepaper files Overledger as a gateway operating system. Unsold QNT is burned. IDB Lab launches LACChain in 2018; Quant joins it in 2021. Rosalind, a BIS Innovation Hub London and Bank of England API experiment, concludes in 2023.</p>
        <a class="text-link" href="/news">The wire →</a>
        </div>
      </li>
      <li data-era="present">
        ${visualBed('sterling', 'era-bed')}
        <div class="era-copy">
        <p class="kicker">Present</p>
        <h3>2024–2026</h3>
        <p>UK Finance’s RLN phase, then GBTD on 26 September 2025: Quant as technology partner with ${GBTD_BANKS.join(', ')}. 2026 adds Dentsu Soken, the Synchronisation Lab, Murex MX.3, ISO/TS 23516, and Sibos Miami stand DISL51.</p>
        <a class="text-link" href="/programmes">Programmes →</a>
        </div>
      </li>
      <li data-era="future">
        ${visualBed('future', 'era-bed')}
        <div class="era-copy">
        <p class="kicker">Future</p>
        <h3>Still ahead</h3>
        <p>The Economic Secretary’s 8 September 2026 speech at UK Finance names a DIGIT gilt in Q1 2027. Quant’s published claim is that programmable bank money is how deposits and agent payments settle.</p>
        <a class="text-link" href="/vision">The thesis →</a>
        </div>
      </li>
    </ol>
  </section>`;
}

function featuredStory(): string {
  const n = featuredNote();
  return `<section class="featured-note">
    ${kicker('Featured news')}
    <img class="visual-bed" src="/visuals/stories/city.jpg" srcset="/visuals/stories/city-480.jpg 480w, /visuals/stories/city-960.jpg 960w, /visuals/stories/city.jpg 1920w" sizes="(max-width: 640px) 480px, (max-width: 1100px) 960px, 1920px" alt="" width="1920" height="1080" decoding="async" loading="lazy" />
    <div class="featured-grid">
      ${noteCard(n, true)}
      <div class="featured-aside">
        <p class="kicker">Why QNT Desk exists</p>
        <h2 class="display">A correspondent’s map of Quant.</h2>
        <p>The Internet of Value is already a banking story: seven UK banks programming sterling deposits on Overledger. Read it as a magazine would — latest first, names and titles on every quote.</p>
        <div class="cta-row">
          ${pill('/news', 'Open the news', 'Official wire')}
          ${pill('/podcast', 'Start the series', 'From the beginning', 'ghost')}
        </div>
      </div>
    </div>
  </section>`;
}

function latestStrip(): string {
  const month = [...THIS_MONTH].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title)).slice(0, 3)
    .map((n) => {
      const stamp = dateStamp(n.date);
      return `<li class="month-card" id="${esc(n.id)}">
        <time datetime="${esc(n.date)}"><span class="day">${esc(stamp.day)}</span><span class="rest">${esc(stamp.rest)}</span></time>
        <p class="mono">${esc(n.source)}</p>
        <h3>${esc(n.title)}</h3>
        ${extLink(sourceUrl(n.href), 'Open the source')}
      </li>`;
    })
    .join('');
  const first = episodeByN(1);
  return `<section class="latest-strip">
    ${kicker('Latest')}
    <div class="section-head">
      <h2 class="display">On the record this month.</h2>
      <a class="text-link" href="/news">The wire →</a>
    </div>
    <ul class="month-cards">${month}</ul>
    ${first ? relatedEpisodeCard(first.id) : ''}
  </section>`;
}

function podcastTease(): string {
  const cards = episodesInOrder()
    .slice(0, 4)
    .map((e) => relatedEpisodeCard(e.id))
    .join('');
  return `<section class="pod-home">
    ${kicker('Podcast')}
    <div class="section-head">
      <h2 class="display">Thirty conversations. The Quant story, from the beginning.</h2>
      <a class="text-link" href="/podcast">Start the series →</a>
    </div>
    <div class="pod-tease-grid">${cards}</div>
  </section>`;
}

function notesReel(): string {
  const featuredId = featuredNote().id;
  const cards = notesFromDesk()
    .filter((n) => n.id !== featuredId)
    .slice(0, 10)
    .map((n) => noteCard(n))
    .join('');
  return `<section class="notes-strip">
    ${kicker('News')}
    <div class="section-head">
      <h2 class="display">Scroll the record. <span class="display-mute">Each card opens the source.</span></h2>
      <a class="text-link" href="/news">The wire →</a>
    </div>
    <div class="notes-reel" tabindex="0">${cards}</div>
  </section>`;
}

/** Layer buttons + detail panel under the homepage lattice. The middle
 * layer (commercial deposits) is the default, matching the canvas. */
function gatewayBar(): string {
  const d = GATEWAY_PANELS[1];
  return `<div class="gateway-bar">
    <div class="gateway-tabs" role="group" aria-label="Layers of digital money">
      ${GATEWAY_PANELS.map((p) => `<button type="button" class="gateway-tab${p.id === 1 ? ' is-active' : ''}" data-gateway-tab="${p.id}" style="--layer:${p.color}"><span class="gateway-dot" aria-hidden="true"></span>${esc(p.name)}</button>`).join('')}
    </div>
    <div class="gateway-panel" data-gateway-panel style="--layer:${d.color}">
      <h3 data-gateway-title>${esc(d.name)}</h3>
      <p data-gateway-note>${esc(d.note)}</p>
      <a class="text-link" data-gateway-link href="${esc(d.href)}">${esc(d.link)}</a>
    </div>
  </div>`;
}

export function renderHome(): string {
  const banks = GBTD_BANKS_LIVE.map((b) => wordmarkLi(b, '/programmes#gbtd')).join('');
  const beats = [...TIMELINE].reverse().map(
    (t) => `<li class="beat"><span class="year">${esc(t.year)}</span><div><h3>${esc(t.title)}</h3><p>${esc(t.body)}</p></div></li>`,
  ).join('');
  const essays = ['philosophy', 'future', 'era']
    .map((id) => chaptersFor('vision').find((c) => c.id === id))
    .filter((c): c is Chapter => Boolean(c))
    .map((c) => {
      const teaser = c.body.length > 210 ? `${c.body.slice(0, 210).trim()}…` : c.body;
      return `<article class="panel essay-card">
        ${kicker(c.kicker)}
        <h3 class="display">${esc(c.title)}</h3>
        <p>${esc(teaser)}</p>
        <a class="text-link" href="/vision#${esc(c.id)}">Read →</a>
      </article>`;
    })
    .join('');
  return `
    <section class="masthead masthead-lockup">
      <div class="hero-stage">
        ${visualBed('hero', 'hero-bed', true)}
        <canvas id="gateway" class="gateway-stage" tabindex="0" role="img" aria-label="Interactive three-layer digital money lattice. Drag to orbit. Click a ring, use the arrow keys, or pick a layer below."></canvas>
        <p class="tess-hint">Drag to orbit · tap a ring or a layer below</p>
      </div>
      ${gatewayBar()}
      ${kicker('The Internet of Value')}
      <div class="hero-split">
        <h1 class="display">The future of Quant is already in the banks. <span class="display-mute">The history is why it works.</span></h1>
        <div>
          <p class="lede">Seven UK banks are already moving live tokenised sterling on Quant's Overledger — the network that joins the ledgers banks already run on. QNT Desk follows the record: the programmes, the patents and the people behind it, and explains what it means, in plain language.</p>
          <div class="cta-row">
            ${pill('/news', 'Open the news', 'Official wire')}
            ${pill('/podcast', 'Start the series', 'From the beginning')}
            ${pill('/vision', 'Read the thesis', 'The argument', 'ghost')}
          </div>
        </div>
      </div>
    </section>

    ${constellation()}
    ${qntDeskFilms()}
    ${filmRail()}
    ${latestStrip()}
    ${featuredStory()}
    ${notesReel()}
    ${podcastTease()}
    ${quoteRail('home', 10)}
    ${eraStrip()}

    ${renderLiveRail()}

    <section class="strip">
      ${kicker('GBTD cohort — the seven commercial banks named by UK Finance')}
      <ul class="wordmarks">${banks}</ul>
      ${kicker('The institutions around that cohort')}
      <ul class="wordmarks muted">
        ${wordmarkLi('Quant', sources.about)}
        ${wordmarkLi('UK Finance', sources.ukFinanceHome)}
        ${wordmarkLi('Bank of England', sources.boeHome)}
        ${wordmarkLi('BIS', sources.bisHome)}
        ${wordmarkLi('IETF', sources.satpCore)}
        ${wordmarkLi('Linux Foundation', sources.linuxX402)}
        ${wordmarkLi('Oracle', sources.oracleBlog)}
        ${wordmarkLi('Murex', sources.murexNews)}
        ${wordmarkLi('The Clearing House', sources.tchQuant)}
        ${wordmarkLi('Dentsu Soken', sources.dentsuSoken)}
        ${wordmarkLi('EY', sources.gbtdUkFinance)}
        ${wordmarkLi('Linklaters', sources.linklatersGbtd)}
        ${wordmarkLi('UST', sources['ust-rosalind'])}
        ${wordmarkLi('INATBA', sources.inatba)}
        ${wordmarkLi('Capgemini', sources.capgeminiQuant)}
        ${wordmarkLi('LACChain', sources.lacchain)}
      </ul>
    </section>

    <section class="essays">
      ${kicker('Essays')}
      <h2 class="display">Philosophy. The future of money. <span class="display-mute">The interop era.</span></h2>
      <div class="essay-grid">${essays}</div>
    </section>

    <section class="layers-wrap">
      ${kicker('Three layers, one horizontal gate')}
      <h2 class="display">Each band is a different liability. <span class="display-mute">The gate is Overledger.</span></h2>
      ${layerBands()}
    </section>

    <section class="timeline-wrap">
      ${kicker('Then and now')}
      <h2 class="display">A decade of connecting, <span class="display-mute">not replacing.</span></h2>
      <ol class="timeline">${beats}</ol>
    </section>

    ${renderThisMonth(true)}
    ${renderCalendar(true)}
    ${renderVoices()}

    <section class="triptych hex">
      <article class="panel"><span class="panel-n">01</span>${kicker('Thesis')}<h2 class="display">A gateway OS</h2><p>Multi-DLT and multi-legacy connectivity without forcing a new settlement chain. Tasca called it a risky necessity. Verdian built a company on that sentence.</p><a class="text-link" href="/vision">Vision →</a></article>
      <article class="panel"><span class="panel-n">02</span>${kicker('SATP')}<h2 class="display">How assets move between networks</h2><p>Secure Asset Transfer Protocol is IETF work Quant helps write. Stage three is burn-and-mint under two-phase commit — the asset in one place when the transfer ends.</p><a class="text-link" href="/standards">Standards →</a></article>
      <article class="panel"><span class="panel-n">03</span>${kicker('GBTD')}<h2 class="display">Live sterling, programmed</h2><p>UK Finance selected Quant as technology partner for tokenised deposits with seven banks. The banks owe the holder. Overledger runs the rails.</p><a class="text-link" href="/cbdc">The distinction →</a></article>
      <article class="panel"><span class="panel-n">04</span>${kicker('Tokenomics')}<h2 class="display">Why QNT exists</h2><p>An ERC-20, burned down in 2018. Overledger licences settle in it. Live price and circulating come from CoinGecko. Utility token, not equity.</p><a class="text-link" href="/markets#tokenomics">Markets →</a></article>
      <article class="panel"><span class="panel-n">05</span>${kicker('Stack')}<h2 class="display">Overledger, Fusion, PayScript</h2><p>Gateway OS, multi-ledger rollup, programming layer. Oracle and Murex sit on top of that sentence, not beside a new chain.</p><a class="text-link" href="/technology">The stack →</a></article>
      <article class="panel"><span class="panel-n">06</span>${kicker('Programmes')}<h2 class="display">The rooms Quant is already in</h2><p>LACChain in 2021. Rosalind in 2023. GBTD in 2025. Dentsu Soken, Murex, the Bank of England lab in 2026. A chronology of rooms, each one named.</p><a class="text-link" href="/programmes">Programmes →</a></article>
    </section>

    <section class="patent-strip">
      ${kicker('Patents')}
      <div class="section-head">
        <h2 class="display">Three families. Nine grants. <span class="display-mute">The plumbing, named.</span></h2>
        <a class="text-link" href="/patents">Patents →</a>
      </div>
      <p class="lede-sm">The ordering patent (US11842335B2, EP3493141B1, JP7273053B2 and three more grants), the multi-ledger execution patent (US12695634B2), and the API-server family — what each covers and what it is useful for.</p>
    </section>

  ${dykBlock('home')}

  <section class="support-strip" id="donate">
    <p class="donate-line"><strong>Donate to QNT Desk</strong> — donations are optional and keep the research going. <a class="text-link" href="/donate">See the addresses →</a></p>
  </section>
  `;
}

export function renderChapterPage(
  page: string,
  title: string,
  lede: string,
  k: string,
  extra = '',
  mute = '',
): string {
  const body = chaptersFor(page).map(chapterCard).join('');
  const bed: VisualId = page === 'vision' ? 'future' : page === 'technology' ? 'gateway' : page === 'cbdc' ? 'sterling' : 'london';
  return `${pageHero(k, title, lede, mute, bed)}${quoteRail(page)}${extra}<div class="chapter-stack">${body}</div>${dykBlock(page)}`;
}

function verdianRail(): string {
  const appearances: Array<{ title: string; href: string; who: string; kind: string; thumb: string }> = [
    {
      title: 'Murex’s Marc Natale, Quant CEO Discuss Scaling Digital Asset Adoption at Sibos',
      href: 'https://www.murex.com/en/insights/video/murex-marc-natale-quant-ceo-discuss-scaling-digital-asset-adoption-sibos',
      who: 'Finextra TV (via Murex) · Nov 2026',
      kind: 'Interview',
      thumb: '/visuals/thumbs/verdian-14.jpg',
    },
    {
      title: 'How Tokenized Deposits Will Transform Banking and Payments',
      href: 'https://www.youtube.com/watch?v=0dGtzWtWhbc',
      who: 'The Clearing House · Payments Nerds · 23 Oct 2026',
      kind: 'Podcast',
      thumb: '/visuals/thumbs/verdian-11.jpg',
    },
    {
      title: 'Why regions are racing to tokenise deposits',
      href: 'https://player.vimeo.com/video/1234005880?dnt=1&app_id=122963',
      who: 'Sibos 2026 panel · 1 Oct 2026',
      kind: 'Panel',
      thumb: '/visuals/thumbs/verdian-12.jpg',
    },
    {
      title: 'DLT standards and interoperability — ISO WG7 TC307 interview',
      href: 'https://www.youtube.com/watch?v=SAmh4UxJ3lM',
      who: 'LNET · 16 Oct 2025',
      kind: 'Interview',
      thumb: '/visuals/thumbs/verdian-25.jpg',
    },
    {
      title: 'Quant Flow – interview with Gilbert',
      href: 'https://vimeo.com/1086747791',
      who: 'Quant · 22 May 2025',
      kind: 'Interview',
      thumb: '/visuals/thumbs/verdian-23.jpg',
    },
    {
      title: 'Quant’s Gilbert Verdian on Interoperability and the Benefits of Digital Assets',
      href: 'https://www.youtube.com/watch?v=yU0UlN4lvgA',
      who: 'FF News · Sibos 2022 · 9 Nov 2022',
      kind: 'Interview',
      thumb: '/visuals/thumbs/verdian-22.jpg',
    },
    {
      title: 'Startup builds bridges across blockchains',
      href: 'https://www.youtube.com/watch?v=kdioMKiP0Zk',
      who: 'Oracle for Startups · Feb 2022',
      kind: 'Interview',
      thumb: '/visuals/thumbs/verdian-21.jpg',
    },
    {
      title: 'The Truth About Enterprise Blockchain & Interoperability',
      href: 'https://www.youtube.com/watch?v=-0NdMdVTh_0',
      who: 'LCX Insights · 19 May 2021',
      kind: 'Interview',
      thumb: '/visuals/thumbs/verdian-24.jpg',
    },
    {
      title: 'Enabling Enterprise Adoption: Pushing Crypto into the Mainstream',
      href: 'https://app.realvision.com/video/enabling-enterprise-adoption-pushing-crypto-into-the-mainstream---w1lv',
      who: 'Real Vision · 26 Oct 2020',
      kind: 'Interview',
      thumb: '/visuals/thumbs/verdian-20.jpg',
    },
    {
      title: 'Money20/20 Europe 2019: Gilbert Verdian, Quant Network',
      href: 'https://vimeo.com/345437089',
      who: 'FF News · 2 Jul 2019',
      kind: 'Interview',
      thumb: '/visuals/thumbs/verdian-19.jpg',
    },
    {
      title: 'Quant Network Exclusive | CEO Gilbert Verdian | BlockchainBrad',
      href: 'https://www.youtube.com/watch?v=mfHYp4qK4nE',
      who: 'BlockchainBrad · 9 Feb 2019',
      kind: 'Interview',
      thumb: '/visuals/thumbs/verdian-2.jpg',
    },
    {
      title: 'Quant Network Update | BlockchainBrad | Crypto CEO Interview',
      href: 'https://www.youtube.com/watch?v=HKwStvLOuQE',
      who: 'BlockchainBrad · 21 Oct 2018',
      kind: 'Interview',
      thumb: '/visuals/thumbs/verdian-18.jpg',
    },
  ];
  return `<section class="film-rail">
    ${kicker('Verdian on camera')}
    <div class="section-head">
      <h2 class="display">The founder, on the record.</h2>
      <p class="lede-sm">Every interview, talk and panel with Gilbert Verdian QNT Desk has verified — newest first. Click through and you leave for the source.</p>
    </div>
    <ul class="film-grid">${appearances
      .map(
        (a) => `<li>
          <a class="film-card has-thumb" href="${esc(a.href)}" target="_blank" rel="noopener noreferrer">
            <img src="${esc(a.thumb)}" alt="" width="480" height="270" loading="lazy" decoding="async" />
            <div>
              <p class="kicker">${esc(a.kind)}</p>
              <strong>${esc(a.title)}</strong>
              <span>${esc(a.who)}</span>
            </div>
          </a>
        </li>`,
      )
      .join('')}</ul>
  </section>`;
}

export function renderVision(): string {
  const all = chaptersFor('vision');
  const featuredIds = new Set(['philosophy', 'future', 'era']);
  const featured = all.filter((c) => featuredIds.has(c.id));
  const rest = all.filter((c) => !featuredIds.has(c.id));
  const cards = featured
    .map((c) => {
      return `<article class="panel vision-card">
        ${kicker(c.kicker)}
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.body)}</p>
        <a class="text-link" href="/vision#${esc(c.id)}">Read the essay →</a>
      </article>`;
    })
    .join('');
  const extra = `<blockquote class="pull">
      <p>This paper proposes a solution to the problem of single-ledger dependency, by introducing a new technology for the design, deployment and execution of multi-ledger decentralized applications. This technology is called Overledger.</p>
      <footer>Verdian, Tasca, Paterson, Mondelli — Quant Overledger whitepaper v0.1, UCL Discovery abstract. ${extLink(sources.whitepaperUcl, 'Open the record')}</footer>
    </blockquote>
    <div class="compare">
      <article class="panel"><h3>TCP/IP for packets</h3><p>Applications stopped caring which physical network carried the bits. Ethernet, satellite, serial lines — one internet, many wires.</p></article>
      <article class="panel"><h3>Overledger for value</h3><p>Applications should stop caring which ledger, core or rail settles the money. Fabric, Ethereum, Corda, a bank core — one gateway, many domains.</p></article>
    </div>
    <section class="vision-deck">
      ${kicker('Three essays')}
      <h2>Three short essays. The argument, in plain words.</h2>
      <div class="vision-grid">${cards}</div>
    </section>`;
  return `${pageHero(
    'Vision',
    'A network of networks,',
    'The Internet of Value is a connectivity problem. Overledger sits above ledgers and core systems the way TCP/IP sat above physical networks — a gateway operating system. The history is in the 2018 whitepaper. The present is live sterling deposits. The future is being written in the standards rooms and the banks.',
    'the gateway OS.',
    'future',
  )}${quoteRail('vision')}${extra}${verdianRail()}<div class="chapter-stack">${rest.map((c) => chapterCard(c)).join('')}</div>${dykBlock('Vision')}`;
}

export function renderTechnology(): string {
  return renderChapterPage(
    'technology',
    'Overledger is',
    'APIs, mappers and an orchestration fabric that let applications talk to more than one ledger — and to systems that are not ledgers at all. Fusion, PayScript, Flow Applications, MCP agents, x402, Hyperledger Fabric and Oracle sit on top of that sentence, not beside a new chain.',
    'The stack',
    stackVisual(),
    'the gateway layer.',
  );
}

export function renderProgrammes(): string {
  const extra = `
    <div class="cohort-marks">
      ${kicker('The seven commercial banks in the GBTD cohort')}
      <ul class="wordmarks">${GBTD_BANKS_LIVE.map((b) => wordmarkLi(b, '/programmes#gbtd')).join('')}</ul>
    </div>
    <details class="reveal chapter" id="gbtd" open>
      <summary>${kicker('GBTD — London')}<h2>Live tokenised sterling deposits</h2></summary>
      <div class="reveal-body">
      <p>On 26 September 2025 UK Finance selected Quant to provide the technology for live tokenised sterling deposits with ${GBTD_BANKS.join(', ')}. EY and Linklaters support. Overledger and PayScript are named as the foundation. Monzo joined as the seventh bank in January 2026, and the seven banks issue the deposits — commercial-bank sterling, building on the 2024 RLN phase.</p>
      <p class="source-row">${extLink(sources.gbtdUkFinance, 'UK Finance')} ${extLink(sources.gbtdQuant, 'Quant')} ${extLink(sources.gbtdUseCases, 'Three use cases')} ${extLink(sources.linklatersGbtd, 'Linklaters')}</p>
      </div>
    </details>
    <details class="reveal chapter" id="murex">
      <summary>${kicker('Murex — Paris')}<h2>Tokenised deposits inside MX.3</h2></summary>
      <div class="reveal-body">
      <p>On 25 March 2026 Murex and Quant announced a partnership to put tokenised deposits and digital-bond settlement inside MX.3, the cross-asset platform used by more than 300 institutions. Named vendor integration: programmable markets inside a platform the industry already runs.</p>
      <p class="source-row">${extLink(sources.murexNews, 'Murex newsroom')} ${extLink(sources.murexQuant, 'Quant')}</p>
      </div>
    </details>
    <details class="reveal chapter" id="oracle">
      <summary>${kicker('Oracle')}<h2>Blockchain Platform Digital Assets</h2></summary>
      <div class="reveal-body">
      <p>February 2025. Oracle’s own blog names Overledger as the orchestration layer for cross-ledger, two-phase workflows on a Hyperledger Fabric platform. New York is the markets pin.</p>
      <p class="source-row">${extLink(sources.oracleBlog, 'Oracle blog')} ${extLink(sources.oracleQuant, 'Quant note')}</p>
      </div>
    </details>
    <details class="reveal chapter" id="basel">
      <summary>${kicker('BIS — Basel')}<h2>Bibliography of the rooms</h2></summary>
      <div class="reveal-body">
      <p>Project Agora, “singleness of money” speeches, and wholesale CBDC research live in Basel. Project Rosalind was a concluded CBDC API experiment run from London. Geography plus citations.</p>
      <p class="source-row">${extLink(sources.bisHome, 'BIS')} ${extLink(sources.rosalindBis, 'Rosalind')}</p>
      </div>
    </details>`;
  const chapters = chaptersNewestFirst('programmes').filter((c) => c.id !== 'partnerships');
  const index = chaptersFor('programmes').find((c) => c.id === 'partnerships');
  const indexCard = index ? chapterCard(index) : '';
  const chapterList = chapters.map(chapterCard).join('');
  return `${pageHero(
    'Named pilots and named labs',
    'Where Quant is already',
    'GBTD is live as a UK tokenised-deposit experiment with Quant as technology partner. Murex is a named Overledger integration. The Clearing House selected Quant in September 2026 for its On-Chain Money Initiative, due in H1 2027. Rosalind was a 2023 BIS × Bank of England API experiment Quant says it supplied as a vendor — concluded. The 2026 Bank of England lab is a simulated RT2.',
    'in the room.',
    'sterling',
  )}
    ${quoteRail('programmes', 24)}
    ${filterBox('prog-search', 'Search programmes, banks, labs…', '')}
    <div class="chapter-stack" id="prog-grid">${extra}${indexCard}${chapterList}</div>
    ${renderThisMonth()}
    ${renderCalendar()}
    ${dykBlock('Programmes')}`;
}

export function renderCbdc(): string {
  return `${pageHero(
    'Liability test',
    'Tokenised deposits are',
    'A central-bank digital currency is a liability of the central bank. GBTD tokens are liabilities of commercial banks. Keep those two lines clean. AI agents, x402, Hyperledger, Oracle and Linux Foundation software change the rails.',
    'commercial-bank money.',
    'sterling',
  )}
  ${quoteRail('cbdc')}
  <ol class="liability-cards">
    <li data-kind="cbdc"><span class="n">01</span><div><h3>CBDC</h3><p><b>Who owes it.</b> A central bank.</p><p><b>Example.</b> A digital pound, if issued, would sit here.</p><p><b>On QNT Desk.</b> The Bank of England Synchronisation Lab is adjacent experimentation on wholesale rails.</p></div></li>
    <li data-kind="deposit"><span class="n">02</span><div><h3>Tokenised deposit</h3><p><b>Who owes it.</b> A commercial bank.</p><p><b>Example.</b> GBTD tokens between ${GBTD_BANKS_LIVE.join(', ')}.</p><p><b>On QNT Desk.</b> The live UK Finance pilot. Quant is the named technology partner (Overledger + PayScript), not the issuer.</p></div></li>
    <li data-kind="stable"><span class="n">03</span><div><h3>Stablecoin / crypto</h3><p><b>Who owes it.</b> Usually a private issuer or protocol.</p><p><b>Example.</b> x402 agent payments can use tokens; Quant’s thesis is to settle them in bank money.</p><p><b>On QNT Desk.</b> Layer 3 in Verdian’s architecture. Do not read a map pin as a coin listing.</p></div></li>
  </ol>
  <div class="chapter-stack">${chaptersFor('cbdc').map(chapterCard).join('')}</div>
  ${dykBlock('CBDC', 6)}`;
}

export function renderStandards(): string {
  const stages = SATP_STAGES.map(
    (s) => `<li class="stage" data-stage="${esc(s.n)}">
      <button type="button" class="stage-btn"><span class="n">${esc(s.n)}</span> ${esc(s.title)}</button>
      <div class="stage-body"><p>${esc(s.body)}</p><p class="mono subtle">${esc(s.tags)}</p></div>
    </li>`,
  ).join('');
  return `${pageHero(
    'Standards rooms',
    'Convene the standard,',
    'Geneva, Sydney, Brussels, Cambridge and Boston are rooms where interoperability — and the ethics of agents that move value — is written down. IETF SATP, ISO/TS 23516, MIT SERC and Hardjono’s delegation paper are documents, not campuses.',
    'then connect the rails.',
    'future',
  )}
  ${quoteRail('standards')}
  <section class="chapter patent-callout">
    ${kicker('Patents')}
    <h2>Three families. Nine grants. <span class="display-mute">The plumbing, named.</span></h2>
    <p>The ordering patent, the multi-ledger execution patent and the API-server family — with every verified grant number — now have their own page.</p>
    <p><a class="text-link" href="/patents">Patents →</a></p>
  </section>
  <section class="satp-lab" id="satp-method">
    ${kicker('Verify, initiate, lock, then 2PC')}
    <h2 class="display">SATP’s two-phase commit sits inside stage 3 — not instead of the stages.</h2>
    <ol class="stages">${stages}</ol>
    <ul class="acid">
      <li><strong>Atomicity</strong> The transfer commits on both networks or fails with no state change.</li>
      <li><strong>Consistency</strong> When it ends, the asset lives in exactly one network.</li>
      <li><strong>Isolation</strong> Origin state is not modified by anyone else while locked.</li>
      <li><strong>Durability</strong> Once committed, a gateway crash does not undo it.</li>
    </ul>
  </section>
  <section class="chapter standards-rooms">
    ${kicker('Who writes the standards')}
    <h2>Four rooms, four jobs.</h2>
    <ul class="float-grid">
      <li><span class="kicker">IETF</span><strong>The protocol</strong><span>SATP is written at the Internet Engineering Task Force, the body that standardised TCP/IP. The working group was chartered in 2023. Claire Facer of Quant co-chairs it, and Hargreaves and Chiriac are core authors alongside Hardjono of MIT, Belchior and Ramakrishna of IBM. A standard here is a document anyone can implement, not a product.</span></li>
      <li><span class="kicker">ISO</span><strong>The framework</strong><span>ISO/TC 307 is the committee on blockchain and distributed ledger technologies. Verdian proposed it in 2015 and convenes WG7, the interoperability group that wrote ISO/TS 23516:2026. ISO 22739 is the vocabulary companion. The framework says what interoperability means, so twelve vendors cannot each mean something different by it.</span></li>
      <li><span class="kicker">Linux Foundation</span><strong>The open source</strong><span>Hyperledger Cacti is the Foundation’s interoperability project, maintained in part by Belchior, and the x402 Foundation now hosts the machine-payment protocol Quant joined as a general member. Open source is where the reference code lives; the standard is where the words are agreed.</span></li>
      <li><span class="kicker">BSI · UK</span><strong>The national mirror</strong><span>BSI DLT/1 is the UK mirror committee to the ISO work, and Verdian chairs it, per his public bio. National mirrors are how a global standard becomes a national position: the same people, the same documents, the UK’s vote. INATBA is the industry association alongside them.</span></li>
    </ul>
  </section>
  <section class="chapter standards-lineage">
    ${kicker('How SATP got here')}
    <h2>From a 2020 draft to a 2026 framework.</h2>
    <ol class="lineage">
      <li><strong>2020</strong><span>ODAP, the Open Digital Asset Protocol, is published as an individual IETF draft by Hargreaves and Hardjono. Same gateway-to-gateway shape, earlier name.</span></li>
      <li><strong>2021–2022</strong><span>Belchior’s ACM survey maps the field and the taxonomy paper defines the gateway cell. SATP use cases are written. The research says what the protocol has to do before the protocol is written.</span></li>
      <li><strong>2023</strong><span>The IETF charters the SATP working group. The core draft, the architecture draft and the recovery draft begin. Verdian’s team is in the room, not above it.</span></li>
      <li><strong>2023</strong><span>“Implementing Secure Bridges”, the ICBC paper with Verdian, Riley, Hardjono and Chiriac, publishes the learnings from building SATP. The bridge paper is the field report, not the standard.</span></li>
      <li><strong>2026</strong><span>ISO/TS 23516:2026 publishes the DLT interoperability framework. The standard and the framework now exist side by side: one says how to move the asset, the other says what moving it means.</span></li>
    </ol>
    <p><a class="text-link" href="/research">Read the documents in the library →</a></p>
  </section>
  <div class="chapter-stack">${chaptersFor('standards').map(chapterCard).join('')}</div>
  ${dykBlock('Standards')}`;
}

// Patents page: nine verified grants, each explained in depth below
// (how it works, problem, use, status, connections, use cases).
export function renderPatents(): string {
  const patentPapers = ['patent-us', 'patent-ep', 'patent-us-multi', 'patent-ep-multi', 'patent-jp', 'patent-jp-multi', 'patent-app', 'hargreaves-vocalink']
    .map((id) => paperById(id))
    .filter((p): p is Paper => Boolean(p))
    .map(paperCard)
    .join('');
  const grants: Array<{ family: string; no: string; when: string; covers: string }> = [
    { family: '1', no: 'JP7273053B2', when: '12 May 2023', covers: 'Ordering — Japan' },
    { family: '1', no: 'US11842335B2', when: '12 December 2023', covers: 'Ordering — United States' },
    { family: '1', no: 'EP3493141B1', when: '24 July 2024', covers: 'Ordering — Europe' },
    { family: '1', no: 'CN111433803B', when: '3 September 2024', covers: 'Ordering — China' },
    { family: '1', no: 'JP7657255B2', when: '4 April 2025', covers: 'Ordering / API server — Japan' },
    { family: '1', no: 'US12614167B2', when: '28 April 2026', covers: 'Ordering — United States' },
    { family: '2', no: 'EP4002180B1', when: '25 September 2024', covers: 'Multi-ledger execution — Europe' },
    { family: '2', no: 'JP7798875B2', when: '14 January 2026', covers: 'Multi-ledger execution — Japan' },
    { family: '2', no: 'US12695634B2', when: '28 July 2026', covers: 'Multi-ledger execution — United States' },
  ];
  const grantRows = grants
    .map(
      (g) => `<li class="grant"><span class="n">Family ${esc(g.family)}</span><div><h3>${esc(g.no)}</h3><p>${esc(g.covers)} · granted ${esc(g.when)}</p></div></li>`,
    )
    .join('');
  return `${pageHero(
    'Patents',
    'Three families, nine grants,',
    'The architecture is protected by three patent families, with grants in the US, Europe, Japan and China. Patents are claims, not deployments — and the ordering family is the plumbing every cross-ledger settlement quietly depends on.',
    'the plumbing, named.',
    'london',
  )}
  <section class="chapter patent-intro">
    <p>Family 1 proves what happened and in what order. Family 2 proves an instruction was carried out correctly across ledgers. Family 3 is the API-server protection — one request triggering work across ledgers — embodied in the Japanese divisional grant JP7657255B2, which sits inside Family 1 in the patent-office record; no separate family number was verified. The social-media figure of “9 granted, 7 pending” is unverified and is not used here: the nine grants on this page were each checked against their own patent-office record. Two of them — EP4002180B1 and JP7798875B2 — were verified in this update, as were the grant dates for CN111433803B (3 September 2024) and JP7657255B2 (4 April 2025). The US ordering patent’s grant date is corrected to 12 December 2023; 6 February 2024 was the date Quant announced it.</p>
    <p class="source-row">${extLink(sources.patentUs, 'US11842335B2')} ${extLink(sources.patentEp, 'EP3493141B1')} ${extLink(sources.patentUsMulti, 'US12695634B2')} ${extLink(sources.patentEpMulti, 'EP4002180B1')} ${extLink(sources.patentJpMulti, 'JP7798875B2')} ${extLink(sources.patentJp, 'Japanese patent')}</p>
  </section>
  <section class="patent-families">
    <details class="reveal chapter patent-family" id="family-1" open>
      <summary>${kicker('Family 1 · Blockchain communications and ordering')}<h2>One agreed order, across different blockchains</h2></summary>
      <div class="reveal-body">
        <p>Keeps one agreed record of the order in which transactions happened across different blockchains, with verification checkpoints written back onto the chains so the record can be audited and replayed if a chain forks. Inventors: Gilbert Verdian, Colin Paterson, Gaetano Mondelli and Paolo Tasca — the same four authors of the 2018 Overledger whitepaper. Assignee: Quant Network Ltd. Priority: 1 December 2017 (European application EP17425121.5); PCT publication WO2019106006A1 (2019). Six grants: JP7273053B2 (12 May 2023), US11842335B2 (12 December 2023), EP3493141B1 (24 July 2024), CN111433803B (3 September 2024), JP7657255B2 (4 April 2025) and US12614167B2 (28 April 2026); EP4390821A3 and CN118967246A are pending.</p>
        <p><strong>What it is useful for:</strong> wherever the sequence of events across separate ledgers must be provable — which payment arrived first, audit trails for regulators, ordering in multi-ledger settlement. Its value may be under-recognised precisely because it is plumbing: every cross-ledger settlement quietly depends on ordering.</p>
      </div>
    </details>
    <details class="reveal chapter patent-family" id="family-2">
      <summary>${kicker('Family 2 · Secure multi distributed ledger system')}<h2>An instruction carried out, correctly, across ledgers</h2></summary>
      <div class="reveal-body">
        <p>Executes instructions across ledgers: an instruction posted on one ledger is verified and executed, with verification published back onto a ledger. Inventors: Gilbert Verdian, Luke Riley, Martin Hargreaves and Peter Marirosans. Assignee: Quant Network Ltd. Priority: 20 November 2020 (GB); PCT publication WO2022106603A1 (2022). Three grants: EP4002180B1 (25 September 2024), JP7798875B2 (14 January 2026) and US12695634B2 (28 July 2026). The Japanese grant protects Fusion’s rollup technology. A continuation (US19/716,269) and three divisionals (EP4428737A3, EP4831858A2, JP2026053642A) are pending. The family record also shows an active member in China; no Chinese number was verified in the sources read, so none is claimed here.</p>
        <p><strong>What it is useful for:</strong> multi-ledger execution — the Fusion rollup claim — where one instruction has to be carried out across ledgers and the carrying-out itself has to be provable afterwards.</p>
      </div>
    </details>
    <details class="reveal chapter patent-family" id="family-3">
      <summary>${kicker('Family 3 · API server for DLT interoperability')}<h2>One API request, many ledgers</h2></summary>
      <div class="reveal-body">
        <p>An API server for DLT interoperability, where a single API request triggers requests to multiple distributed ledgers. Described by Quant (February 2026). What the record shows: Quant’s own announcement links this protection to JP7657255B2 — the Japanese divisional grant of the ordering family, explained below. No separate patent family number was verified, and QNT Desk does not claim one. It is a divisional grant, not a third standalone family in the patent-office record — the least-recognised of the three protections, and the one most often overstated elsewhere.</p>
        <p><strong>What it is useful for:</strong> the gateway pattern itself — one request in, coordinated work across ledgers out — which is what Overledger sells as a product.</p>
      </div>
    </details>
    <details class="reveal chapter patent-family" id="trusttag" open>
      <summary>${kicker('Filed 2016 · Identity authentication · Not granted')}<h2>TrustTag — the fingerprint that proves who you are talking to</h2></summary>
      <div class="reveal-body">
        <p>TrustTag is Quant's fingerprinting and verification technology. A fingerprint here is a hash — a short, unique digital fingerprint made from a piece of information. Quant's business paper describes it as a technology that lets developers assign digital fingerprints to real-world things — internet addresses, documents, physical goods — in a way that is secure and cannot be denied later. It was invented by Colin Paterson to solve counterfeiting in supply chains, grew into fraud prevention, and became a key component of Overledger.</p>
        <p><strong>How it works.</strong> The patent filing behind it is called “Identity Authentication”. Two people — say a customer and a bank — already share some private information, a “shared secret”: a date of birth, a mother's maiden name, part of an address, an account number, the last four digits of a card, a password. When the bank wants to prove it really is the bank, it sends one of those secrets to a third-party authentication server. The server mixes the secret with a randomly generated “salt” and runs it through a hash function, producing a hashed output — the fingerprint. The server throws the secret itself away; it only keeps the salt and the fingerprint, plus a short reference code made by shortening the fingerprint, for example “PTLM345”. The bank passes that short code to the customer — spoken on the phone, or by text. The customer then types the same secret and the code into the server, through an app or a website. The server looks up the salt using the code, hashes the customer's secret with that same salt, and compares the two fingerprints. If they match, the caller is who they claim to be. If anything differs — a wrong secret, a wrong code — the fingerprints do not match. The server only ever answers true or false.</p>
        <p><strong>What problem it solves.</strong> The filing's own example is a customer who gets a call or a text claiming to be from their bank about a transaction. Anyone can fake a caller ID or a sender name. With TrustTag, the customer can check, during the same call, whether the caller really knows the shared secret — without hanging up and ringing back, and without the customer handing over the secret itself in a way that could be reused. It works for phone calls, texts, emails, letters and even parcels: a parcel can carry a reference code so the person receiving it can check it really came from the sender.</p>
        <p><strong>What it is useful for:</strong> stopping impersonation fraud — fake bank calls and texts; proving a message, a document or a parcel really came from who it claims; giving physical goods a digital fingerprint so a fake can be spotted in a supply chain; and inside Overledger, the same idea — generating and verifying hashes for messages, so an application can confirm a message has not been tampered with and give each user a unique ID.</p>
        <p><strong>Status — stated plainly.</strong> Filed as UK application GB 1621807.5 on 21 December 2016, by inventors Colin Paterson (Coventry) and Jean-Paul Delong (London). It became the priority filing for international application PCT/GB2017/053855, published as WO/2018/115883 on 28 June 2018. The US version was published as US20200014543A1 on 9 January 2020. No grant has been found: the US application is listed as “Abandoned” on Google Patents, and no UK grant record was found. So TrustTag is a filed application, not a granted patent — and it is not counted among the nine verified grants on this page.</p>
        <p><strong>How it connects.</strong> TrustTag predates the three patent families and sits underneath them in the story. Family 1 proves what happened and in what order; Family 2 proves an instruction was carried out correctly across ledgers; TrustTag proves identity — who sent a message, and whether it was tampered with. That is why Quant's own material calls it a key component of Overledger, not a side project.</p>
        <p><strong>Use cases.</strong> A customer checking, during the same call, that the caller really is their bank — without hanging up, and without handing over a secret that could be reused. A parcel carrying a reference code, so the person receiving it can check it really came from the sender. A physical good with a digital fingerprint, so a fake can be spotted in a supply chain. A document whose fingerprint proves it has not been altered since it was issued. And inside Overledger, the same idea applied to messages: confirming a message has not been tampered with, and giving each user a unique ID. None of these needs the caller to trust the voice on the phone — the check is the fingerprint, not the claim.</p>
        <p class="source-row">${extLink(sources.trustTagUs, 'US20200014543A1')} ${extLink(sources.trustTagWo, 'WO/2018/115883')} ${extLink(sources.trustTagOverledger, 'TrustTag in Overledger')}</p>
      </div>
    </details>
  </section>
  <section class="block">
    ${kicker('Nine verified grants')}
    <h2 class="display">The grants, by number.</h2>
    <ol class="grant-list" id="grants">${grantRows}</ol>
  </section>
  <section class="block">
    ${kicker('Each grant, explained')}
    <h2 class="display">Nine grants, one by one.</h2>
    <p>Every grant below was read on its own patent-office record, and each one is explained the same way: how it works, what problem it solves, what it is useful for, its status, how it connects, and use cases. A grant is a claim on a method, not a deployment — none of these grants means a bank uses the method.</p>
    <details class="reveal chapter patent-family" id="grant-jp7273053b2">
      <summary>${kicker('Family 1 · Japan · Granted 12 May 2023')}<h2>JP7273053B2 — the first grant: ordering, in Japan</h2></summary>
      <div class="reveal-body">
        <p><strong>How it works.</strong> First, transactions happen on two or more blockchains, and each chain keeps its own time — there is no shared clock. Second, the method identifies the transactions on each chain. Third, it works out their relative order: which one came first, which second, across all the chains involved. Fourth, it stores that order as a record in a data store, so the sequence can be read back later. The record is the whole point: the chains themselves do not agree on order, so the method builds the agreement and keeps it.</p>
        <p><strong>What problem it solves.</strong> Two transactions on two different chains cannot normally be compared, because each chain runs its own clock. A payment on one ledger and a payment on another have no common timestamp. Without an agreed order, you cannot prove which payment arrived first, you cannot audit a sequence that spans chains, and you cannot settle a dispute about what happened when. The problem is not speed — it is agreement.</p>
        <p><strong>What it is useful for:</strong> a single agreed order across chains. That is the basis for proving sequence in multi-ledger settlement, for audit trails a regulator can read, and for settling arguments about what happened first. Quant's own words for the idea: a way to agree “a universal time zone for all blockchains”, so firms can produce “reliable, consensus-based records”.</p>
        <p><strong>Status — stated plainly.</strong> Application JP2020547298A, filed 28 November 2018 through the PCT route, priority 1 December 2017 (European application EP17425121.5). Granted 12 May 2023 — the first grant in the ordering family. Quant announced it on 1 August 2023. Assignee: Quant Network Ltd. Status: Active.</p>
        <p><strong>How it connects.</strong> This is the first grant in Family 1, and the ordering record it protects is what Family 2's execution relies on: you cannot prove an instruction was carried out correctly if you cannot first agree on the order of events. It is also the record Overledger's gateway gives applications — one sequence to read, instead of one per chain. QNT Desk’s reading: tokenised deposits move across ledgers, and the order of those movements has to be provable. The patent does not name tokenised deposits; that connection is ours, not the claim's.</p>
        <p><strong>Use cases.</strong> Proving which of two payments arrived first when they land on different ledgers. An audit trail a regulator can replay, step by step. Ordering the steps of a multi-ledger settlement so every party reads the same sequence. Settling a dispute about whether a transaction happened before or after another one. Giving compliance records one agreed timeline across chains, instead of one clock per chain. None of these means a bank does it today — a grant is a claim on a method, not a deployment.</p>
        <p class="source-row">${extLink(sources.patentJp1, 'JP7273053B2')} ${extLink(sources.patentJpPress, 'Quant’s announcement, 1 August 2023')}</p>
      </div>
    </details>
    <details class="reveal chapter patent-family" id="grant-us11842335b2">
      <summary>${kicker('Family 1 · United States · Granted 12 December 2023')}<h2>US11842335B2 — ordering, in the United States</h2></summary>
      <div class="reveal-body">
        <p><strong>How it works.</strong> The same method as the Japanese grant, applied to messages as well as transactions. First, messages appear on one or more blockchains. Second, the method identifies them. Third, it works out their relative order. Fourth, it stores that order as a record in a data store. The difference from JP7273053B2 is the subject: this grant covers messages, so the record tracks the order in which messages arrived, not only the order of value transfers.</p>
        <p><strong>What problem it solves.</strong> Applications that talk across chains need to agree on the order messages arrived, not just transactions. A message that triggers a payment, a message that confirms one, a message that cancels one — if two chains disagree on which came first, the application cannot tell what state it is in. The problem is the same as the Japanese grant's, one layer up: ordering for the messages that drive the work, not only the work itself.</p>
        <p><strong>What it is useful for:</strong> the US anchor of the ordering family, and the grant most people check first, because the US patent record is the one most readers open. It extends the ordering protection from transactions to messages — the traffic that carries instructions between applications and ledgers.</p>
        <p><strong>Status — stated plainly.</strong> Application US16/768,097, filed 28 November 2018; published as US20200311718A1 on 1 October 2020. Granted 12 December 2023. Adjusted expiry 2 October 2040. Inventors: Gilbert Verdian, Colin Paterson, Gaetano Mondelli and Paolo Tasca — the four authors of the 2018 Overledger whitepaper. Assignee: Quant Network Ltd. Status: Active.</p>
        <p><strong>A correction, stated plainly.</strong> This page previously gave the grant date as 6 February 2024. That is the date Quant announced the grant in a press release. The patent record itself shows the grant on 12 December 2023. The date is corrected here.</p>
        <p><strong>How it connects.</strong> It anchors the family in the United States — the jurisdiction where The Clearing House is building its tokenised-deposit network on Quant's technology, so in QNT Desk’s reading this is the grant that matters most for that work. It pairs with the Japanese grant: same invention, same priority date, one for transactions, one for messages. And it sits underneath Family 2 — execution needs an agreed order of messages before it can prove an instruction was carried out.</p>
        <p><strong>Use cases.</strong> Ordering cross-chain messages: which instruction arrived first, which confirmation followed it. Proving message sequence in multi-ledger workflows. Audit trails for the messages between applications and ledgers, not just the transfers. The same dispute-settling and compliance uses as the Japanese grant, for message traffic. A grant does not mean any bank uses the method.</p>
        <p class="source-row">${extLink(sources.patentUs, 'US11842335B2')} ${extLink(sources.patentApp, 'US20200311718A1')} ${extLink(sources.patentUsPress, 'Quant’s announcement, 6 February 2024')}</p>
      </div>
    </details>
    <details class="reveal chapter patent-family" id="grant-ep3493141b1">
      <summary>${kicker('Family 1 · Europe · Granted 24 July 2024')}<h2>EP3493141B1 — ordering, in Europe</h2></summary>
      <div class="reveal-body">
        <p><strong>How it works.</strong> First, transactions happen on blockchains that run on different protocols — they do not even speak the same language, let alone share a clock. Second, the method identifies the transactions on each chain. Third, it records their relative order in consecutive verification sets: groups of transactions, each set checked against the last. Fourth, the checkpoints are written back onto the chains. If a chain forks, the record can be audited and replayed from those checkpoints, instead of starting over.</p>
        <p><strong>What problem it solves.</strong> Different protocols, different clocks — and a third problem the other grants do not spell out: a chain can fork, and when it does, the order of events on it becomes disputed. A record kept only in one place is no help then. The verification sets are the answer: the order is stored in checkpoints that live on the chains themselves, so the record survives a fork and can be replayed.</p>
        <p><strong>What it is useful for:</strong> the most detailed version of the ordering method on this page — the one that shows how the record is built and how it survives. It is also the family's root: the first filing was European, in December 2017, so this grant closes a loop that began with the priority application.</p>
        <p><strong>Status — stated plainly.</strong> Application EP17425121.5, filed 1 December 2017 — the priority filing for the whole family. Published as EP3493141A1 on 5 June 2019. Granted 24 July 2024. Anticipated expiry 1 December 2037. Also published as ES2986314T3 (Spanish validation). Inventors: the same four whitepaper authors. Assignee: Quant Network Ltd. Status: Active. A European divisional is still pending (EP4390821A3), so this branch of the family is not finished.</p>
        <p><strong>How it connects.</strong> Every other Family 1 grant traces back to this filing — same priority date, same invention, six grants from one European application. The checkpoint mechanism is what makes the ordering record auditable, and that auditability is what Family 2's execution relies on: an execution claim is only as good as the record behind it.</p>
        <p><strong>Use cases.</strong> Auditing and replaying an ordering record after a chain forks. Proving order across chains that run on different protocols. Regulatory audit trails where the record itself has to survive a dispute about what happened. Multi-ledger settlement where every party needs to read the same sequence from checkpoints they can check themselves.</p>
        <p class="source-row">${extLink(sources.patentEp, 'EP3493141B1')}</p>
      </div>
    </details>
    <details class="reveal chapter patent-family" id="grant-cn111433803b">
      <summary>${kicker('Family 1 · China · Granted 3 September 2024')}<h2>CN111433803B — ordering, in China</h2></summary>
      <div class="reveal-body">
        <p><strong>How it works.</strong> First, a transaction happens on a first blockchain and another on a second. Second, the method identifies both. Third, it stores their relative order as consecutive verification sets — each set holding the identifiers of the transactions it covers. The sets, in order, are the record: read them in sequence and you read the order the transactions happened.</p>
        <p><strong>What problem it solves.</strong> The pairwise problem at the heart of the method: two transactions, two chains, one question — which came first? Each chain can answer for itself, but neither can answer for both. The method answers for both, and the verification sets are how the answer is stored so it can be checked.</p>
        <p><strong>What it is useful for:</strong> completing the set. With this grant, the ordering method is protected in all four of the family's jurisdictions — Japan, the United States, Europe and China. That is the full set Quant claimed for the family, and this grant is the one that closes it.</p>
        <p><strong>Status — stated plainly.</strong> Application CN201880077922.9, filed 28 November 2018 through the PCT route, priority 1 December 2017. Granted 3 September 2024. Patent term adjusted; new expiry 2 March 2039. Assignee: Quant Network Ltd. Status: Active. A Chinese divisional, CN118967246A, is pending.</p>
        <p><strong>How it connects.</strong> Same family, same priority, same method — the Chinese leg of the ordering record. It connects to the other five Family 1 grants the same way they connect to each other: one invention, four jurisdictions, one agreed order. And like the rest of the family, it is the record Family 2's execution relies on.</p>
        <p><strong>Use cases.</strong> Proving the order of a transaction on one chain against a transaction on another — the pairwise case, stated plainly. The same audit-trail, dispute-settling and settlement-ordering uses as the rest of the family, in the jurisdiction where much of the world's blockchain hardware is built and many of its banks operate.</p>
        <p class="source-row">${extLink(sources.patentCn, 'CN111433803B')}</p>
      </div>
    </details>
    <details class="reveal chapter patent-family" id="grant-jp7657255b2">
      <summary>${kicker('Family 1 divisional · Japan · Granted 4 April 2025')}<h2>JP7657255B2 — the API-server patent</h2></summary>
      <div class="reveal-body">
        <p><strong>How it works.</strong> First, an application sends one blockchain request — it wants something done across ledgers, and it sends a single request. Second, the communication layer receives it. Third, the layer talks to each blockchain in that chain's own protocol — it does the translating. Fourth, it carries out the operation, including a cross-ledger transaction that moves data from one chain to another. The result goes back to the application. One request in, coordinated work out.</p>
        <p><strong>What problem it solves.</strong> Applications have to speak each chain's protocol separately. Without a layer in between, every application must be written once per chain, and a job that spans two chains has to be split into two jobs by hand. The problem is not the chains — it is the missing middle: something that takes one request and does the per-chain work itself.</p>
        <p><strong>What it is useful for:</strong> the gateway pattern itself — one request in, coordinated work across ledgers out — which is what Overledger sells as a product. This grant is the patent-office version of that sentence.</p>
        <p><strong>Status — stated plainly.</strong> Application JP2023072900A, a divisional filed 27 April 2023, priority 1 December 2017. Granted 4 April 2025. Assignee: Quant Network Ltd. Status: Active. Quant's own February 2026 announcement lists this number as the “API Server for DLT Interoperability Patent”.</p>
        <p><strong>How it connects.</strong> This is the grant that connects the patent portfolio to the product. It sits above the ordering record — the request layer, not the record itself — and beside Family 2's execution: the layer takes the request, the execution family carries it out, and the ordering family records what happened. It is also why QNT Desk counts three protections, not two, even though this grant sits inside Family 1 in the patent-office record.</p>
        <p><strong>Use cases.</strong> An application sending one request that reaches several ledgers. Moving data from one chain to another from a single call. Building applications that work across chains without writing per-chain code. A gateway for existing systems: one request from a bank's application, coordinated work across the ledgers behind it. What the method enables — not a claim that any bank does it today.</p>
        <p class="source-row">${extLink(sources.patentJpApi, 'JP7657255B2')} ${extLink(sources.patentJp, 'Quant’s February 2026 announcement')}</p>
      </div>
    </details>
    <details class="reveal chapter patent-family" id="grant-us12614167b2">
      <summary>${kicker('Family 1 · United States · Granted 28 April 2026')}<h2>US12614167B2 — ordering, continued</h2></summary>
      <div class="reveal-body">
        <p><strong>How it works.</strong> The same steps as the US ordering grant, applied to messages. First, messages appear on one or more blockchains. Second, the method identifies them. Third, it works out their relative order. Fourth, it stores that order as a record. The method is the same; the subject is different — messages, not transactions.</p>
        <p><strong>What problem it solves.</strong> Ordering for the traffic between applications and ledgers. A payment is a transaction; the instruction, the confirmation and the cancellation around it are messages. If the messages cannot be ordered, the application cannot tell what state a multi-ledger job is in — even when the transactions themselves are recorded correctly.</p>
        <p><strong>What it is useful for:</strong> the second US grant in the family, and the one that extends the ordering protection to the message variant. It shows the family is still growing in 2026 — six grants in, and the ordering idea now has two US grants, two Japanese grants, one European and one Chinese.</p>
        <p><strong>Status — stated plainly.</strong> Application US18/373,114, filed 26 September 2023; published as US20240029054A1 on 25 January 2024. Granted 28 April 2026. Anticipated expiry 28 November 2038. Inventors: the same four whitepaper authors. Assignee: Quant Network Ltd. Status: Active. A continuation does not extend the invention — it claims a different cut of the same filing, within the same twenty-year term.</p>
        <p><strong>How it connects.</strong> A continuation of US11842335B2 — same invention, same priority date, a second US grant for the message cut of the same filing. It pairs with the US ordering grant the way the two Japanese grants pair with each other. The message-ordering record is the layer Family 2's execution and the API layer rely on: instructions are messages before they are executions.</p>
        <p><strong>Use cases.</strong> Ordering cross-chain messages. Proving which message arrived first when two applications disagree. Audit trails for message flows between applications and ledgers. Multi-ledger workflows where the messages, not the value transfers, need an agreed order.</p>
        <p class="source-row">${extLink(sources.patentUsCont, 'US12614167B2')}</p>
      </div>
    </details>
    <details class="reveal chapter patent-family" id="grant-ep4002180b1">
      <summary>${kicker('Family 2 · Europe · Granted 25 September 2024')}<h2>EP4002180B1 — execution, in Europe</h2></summary>
      <div class="reveal-body">
        <p><strong>How it works.</strong> First, an instruction is posted as a transaction on a ledger. Second, the method watches several ledgers for transactions that carry instructions. Third, it identifies them. Fourth, it verifies them — it checks the ones it finds. Fifth, the ones that check out are executed. Sixth, the result is stored in an electronic data record. Watch, identify, verify, execute, record: that is the whole method, in order.</p>
        <p><strong>What problem it solves.</strong> An instruction posted on one ledger cannot be proven to have been carried out — and it may need to be carried out across ledgers, not just one. Without a method that watches, verifies and executes, each ledger's work has to be checked by hand, after the fact, and there is no single record that says the instruction was done. The problem is proof of carrying-out, not proof of order: Family 1 records what happened; this family proves an instruction was done.</p>
        <p><strong>What it is useful for:</strong> multi-ledger execution with proof. The execution family behind the Fusion rollup claim — one execution environment across many networks, where the carrying-out itself has to be provable afterwards. It is the doing side of the portfolio; Family 1 is the recording side.</p>
        <p><strong>Status — stated plainly.</strong> Application EP20209072.6, filed 20 November 2020 — the priority filing for Family 2. Intention to grant announced 25 June 2024; granted 25 September 2024. No opposition was filed within the time limit (26 June 2025). Inventors: Gilbert Verdian, Luke Riley, Martin Hargreaves and Peter Marirosans. Assignee: Quant Network Ltd. Status: Active. Two European divisionals are pending: EP4428737A3 and EP4831858A2.</p>
        <p><strong>How it connects.</strong> The first grant in Family 2, and the execution layer of the portfolio. It builds on Family 1's ordering record — execution needs to know the order of events before it can prove an instruction was carried out. QNT Desk’s reading: Overledger's programmable money works by instructions, and PayScript is the programmability layer — this method is the execution side of that idea. The patent does not name PayScript; that link is ours, not the claim's.</p>
        <p><strong>Use cases.</strong> Carrying out one instruction across ledgers, with proof it was done. Multi-ledger settlement where the execution itself must be provable afterwards. Instructions that span chains, executed as one job instead of one job per chain. An audit of whether an instruction was carried out — not whether it should have been, which the method does not judge.</p>
        <p class="source-row">${extLink(sources.patentEpMulti, 'EP4002180B1')}</p>
      </div>
    </details>
    <details class="reveal chapter patent-family" id="grant-jp7798875b2">
      <summary>${kicker('Family 2 · Japan · Granted 14 January 2026')}<h2>JP7798875B2 — execution, in Japan: the Fusion grant</h2></summary>
      <div class="reveal-body">
        <p><strong>How it works.</strong> First, instructions sit as transactions across two or more different ledgers. Second, the method monitors the ledgers and finds them. Third, it verifies them. Fourth, it executes the ones that check out, updating a ledger. Fifth, it publishes verification of the update back onto at least one of the other ledgers — so the ledgers themselves carry the proof that the execution happened.</p>
        <p><strong>What problem it solves.</strong> The update has to be visible back on the ledgers. It is not enough for one ledger to change; the other ledgers need to see that it changed, and why. Without verification published back, each ledger has to take the execution on trust — and a system built on trust between ledgers is a system with a gap in it. This grant closes that gap: the proof travels back onto the ledgers.</p>
        <p><strong>What it is useful for:</strong> the Fusion rollup claim — one execution environment across many networks — and multi-network tokenisation, which is how Quant announced it in February 2026. It is the grant Quant itself points to when it talks about Fusion.</p>
        <p><strong>Status — stated plainly.</strong> Application JP2023525558A, filed 19 November 2021; published as JP2023549667A. Granted 14 January 2026. Quant announced it on 3 February 2026. Assignee: Quant Network Ltd. Status: Active. A Japanese divisional is pending: JP2026053642A (application JP2025282591A, filed 25 December 2025). The full grant number was not verified in QNT Desk’s December research; it was verified in this update from the Google Patents record.</p>
        <p><strong>How it connects.</strong> The grant Quant points to for Fusion — the rollup technology that runs one execution environment across many networks. It is the Japanese leg of the execution family: Europe granted in 2024, Japan in January 2026, the United States in July 2026. It builds on Family 1's ordering record, and it sits beside the API layer in JP7657255B2: the API layer takes the request, this family carries it out and publishes the proof back.</p>
        <p><strong>Use cases.</strong> Rollup-style execution across networks, from one environment. Multi-network tokenisation: the same execution reaching tokens on more than one network. Updating one ledger from instructions found on others, with verification published back so every ledger can see it. Enterprise execution environments that span ledgers instead of living on one. A grant does not prove the product works; it proves the method is new. The two are different, and QNT Desk keeps them separate.</p>
        <p class="source-row">${extLink(sources.patentJpMulti, 'JP7798875B2')} ${extLink(sources.patentJp, 'Quant’s announcement, 3 February 2026')}</p>
      </div>
    </details>
    <details class="reveal chapter patent-family" id="grant-us12695634b2">
      <summary>${kicker('Family 2 · United States · Granted 28 July 2026')}<h2>US12695634B2 — execution, in the United States</h2></summary>
      <div class="reveal-body">
        <p><strong>How it works.</strong> First, an instruction is posted as a transaction on one of several ledgers. Second, the method monitors the ledgers for transactions carrying instructions. Third, it identifies them. Fourth, it verifies at least some of them. Fifth, the ones that verify are executed. Sixth, the result is stored in an electronic data record. The method works with “any of two or more different distributed ledgers” — it does not name the ledgers, and it does not depend on which ones they are.</p>
        <p><strong>What problem it solves.</strong> The same problem as the rest of the execution family, with one addition: the method must not depend on which ledgers are involved. An execution method tied to two named chains breaks the moment a third chain joins. The claim is written ledger-agnostic on purpose — any two or more ledgers — so the method survives the network changing underneath it.</p>
        <p><strong>What it is useful for:</strong> ledger-agnostic execution: instructions carried out across whatever ledgers are involved, verified and recorded. It completes the execution set in the United States — Europe, Japan and the United States — and it is the newest grant on this page.</p>
        <p><strong>Status — stated plainly.</strong> Application US18/037,840, filed 19 November 2021; published as US20240007312A1 on 4 January 2024. Granted 28 July 2026. Adjusted expiry 6 October 2042. Inventors: Gilbert Verdian, Luke Riley, Martin Hargreaves and Peter Marirosans. Assignee: Quant Network Ltd. Status: Active. A continuation, US19/716,269, was filed 23 June 2026 and published as US20260312835A1 — pending.</p>
        <p><strong>How it connects.</strong> The newest grant on the page, and the one that completes the execution family in the United States. It builds on Family 1's ordering record and sits beside the API layer: the API layer takes the request, this family executes it, the ordering family records it. QNT Desk’s reading: this is the execution layer for Fusion and for programmable money across ledgers — but the patent names no product, and QNT Desk does not claim one.</p>
        <p><strong>Use cases.</strong> Executing instructions across any two or more ledgers, without rewriting the method for each pair. Proof of execution for settlement: the result stored, verifiable afterwards. Multi-ledger workflows where the ledgers involved can change — the method does not care which ones they are. Instructions issued on any ledger, carried out wherever they need to be.</p>
        <p class="source-row">${extLink(sources.patentUsMulti, 'US12695634B2')}</p>
      </div>
    </details>
    <p><strong>Still pending — not grants.</strong> EP4390821A3 (European divisional, Family 1), CN118967246A (Chinese divisional, Family 1), WO2019106006A1 (PCT publication, Family 1), WO2022106603A1 (PCT publication, Family 2), US19/716,269 published as US20260312835A1 (US continuation, Family 2), EP4428737A3 and EP4831858A2 (European divisionals, Family 2), JP2026053642A (Japanese divisional, Family 2). A publication or an application is not a grant. None of these is counted above.</p>
  </section>
  <section class="block">
    ${kicker('The papers')}
    <h2 class="display">The patent record in the library.</h2>
    <div class="paper-grid">${patentPapers}</div>
    <p><a class="text-link" href="/research">Library, Patents filter →</a> <a class="text-link" href="/standards#patents">The patents chapter on Standards →</a></p>
  </section>
  ${dykBlock('Technology')}`;
}

export function renderPeople(): string {
  const groups: PersonGroup[] = ['c-suite', 'heads', 'founders', 'board'];
  const blocks = groups
    .map((g) => {
      const people = PEOPLE.filter((p) => p.group === g).map(personCard).join('');
      return `<section class="people-group"><p class="lede-sm">${esc(GROUP_LABEL[g])}</p>${people}</section>`;
    })
    .join('');
  return `${pageHero(
    'People',
    'The names who actually worked',
    'Official portraits where Quant published them. Each face opens that person’s story — Quant’s people page, or their own site. Initials only when no official picture exists. Quotations sit under the person who said them.',
    'on Overledger.',
  )}${peopleRail()}${quoteRail('people')}${blocks}${dykBlock('People')}`;
}

function peopleRail(): string {
  const faces = PEOPLE.filter((p) => p.photo)
    .map((p) => {
      const href = p.href ? sourceUrl(p.href) : `/people#${p.id}`;
      const external = href.startsWith('http');
      return `<a class="people-tile" href="${esc(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>
        <img src="${esc(p.photo ?? '')}" alt="${esc(p.name)}" width="160" height="160" />
        <span><strong>${esc(p.name)}</strong><em>${esc(p.role)}</em></span>
      </a>`;
    })
    .join('');
  return `<nav class="people-rail" aria-label="Official portraits">
    ${kicker('On the record')}
    <h2 class="display">The people behind Quant.</h2>
    <p class="lede-sm">The most experienced and connected people in the room where interoperability gets built: the founders, the engineers who built the gateway, the standards chairs who wrote the rules, and the bankers and programme leads who run it with them. Official portraits from Quant’s own media library. Click a portrait for the official story.</p>
    <div class="people-tiles">${faces}</div>
  </nav>`;
}

function personCard(p: Person): string {
  const spoken = quotesForPerson(p.id)
    .slice(0, 2)
    .map(
      (q) => `<blockquote class="quote-inline">
        <p>“${esc(q.text)}”</p>
        <footer>${extLink(sourceUrl(q.href), q.role)}${q.note ? `<p class="note">${esc(q.note)}</p>` : ''}</footer>
      </blockquote>`,
    )
    .join('');
  const officialHref = p.href ? sourceUrl(p.href) : '';
  const official = officialHref
    ? `<p class="person-cta">${extLink(officialHref, 'Full official story')}</p>`
    : p.id === 'lovesey'
      ? '<p class="tiny">Initials only — Quant has not published a portrait.</p>'
      : '';
  const photo = p.photo
    ? `<img class="avatar avatar-photo avatar-${esc(p.group)}" src="${esc(p.photo)}" alt="${esc(p.name)}" width="160" height="160" />`
    : `<div class="avatar avatar-${esc(p.group)}" aria-hidden="true">${esc(p.initials)}</div>`;
  const face = officialHref
    ? `<a class="person-face" href="${esc(officialHref)}" target="_blank" rel="noopener noreferrer">${photo}</a>`
    : photo;
  return `<article class="person group-${esc(p.group)}" id="${esc(p.id)}">
    ${face}
    <div>
      <h2>${esc(p.name)}</h2>
      <p class="role">${esc(p.role)}${p.current ? '' : ' · <span class="chip">left / documentary</span>'}</p>
      <p>${esc(p.bio)}</p>
      ${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}
      ${official}
      ${spoken ? `<details class="person-quotes"><summary>In their words</summary>${spoken}</details>` : ''}
    </div>
  </article>`;
}

export function renderResearch(filter = '', region: PaperRegion | 'ALL' = 'ALL', sort: PaperSort = 'newest'): string {
  const filtered = filter.trim() !== '' || region !== 'ALL' || sort !== 'newest';
  const chips = ['ALL', 'UK', 'US', 'EU', 'Standards', 'Patents', 'INTL']
    .map((r) => `<button type="button" class="chip${r === region ? ' is-on' : ''}" data-region="${esc(r)}">${esc(r)}</button>`)
    .join('');
  return `${pageHero(
    'Library',
    'Read the papers,',
    `${papers.length} papers from the rooms that built this story. Filter by region or standard. Each card opens the publisher — UCL, IETF, ACM, Quant, the patent offices.`,
    'then the press release.',
    'london',
  )}
  ${quoteRail('research')}
  <div class="toolbar filter-bar">
    <input type="search" id="lib-search" placeholder="Search titles, authors, venues" value="${esc(filter)}" />
    <label class="mono subtle" for="lib-sort">Sort</label>
    <select id="lib-sort">
      <option value="newest"${sort === 'newest' ? ' selected' : ''}>Newest first</option>
      <option value="oldest"${sort === 'oldest' ? ' selected' : ''}>Oldest first</option>
      <option value="title"${sort === 'title' ? ' selected' : ''}>Title A–Z</option>
    </select>
    <p class="mono subtle" id="lib-count">${researchCountLabel(filter, region)}</p>
  </div>
  <div class="chip-row" id="research-regions">${chips}</div>
  <p class="patent-callout-line">Patents have their own page — three families, nine verified grants, what each covers and what it is useful for: <a class="text-link" href="/patents">Patents →</a></p>
  <div class="paper-grid" id="research-grid">${renderResearchGrid(filter, region, sort)}</div>
  <section class="block" id="research-featured"${filtered ? ' hidden' : ''}>
    ${kicker('Start here')}
    <div class="paper-grid">${featuredPapers().map(paperCard).join('')}</div>
  </section>
  ${dykBlock('Research')}`;
}

/** Grid cards for a search + region + sort state. Used by renderResearch and by the live filter in app.ts. */
export function renderResearchGrid(filter = '', region: PaperRegion | 'ALL' = 'ALL', sort: PaperSort = 'newest'): string {
  const list = papersSorted(filterPapers(filter, region), sort)
    .map(paperCard)
    .join('');
  return list || '<p>Nothing matches.</p>';
}

/** "N of M documents" label for the current search + region state. */
export function researchCountLabel(filter = '', region: PaperRegion | 'ALL' = 'ALL'): string {
  return `${filterPapers(filter, region).length} of ${papers.length} documents`;
}

function paperCard(p: Paper): string {
  const href = p.hrefKey && sources[p.hrefKey]?.startsWith('http')
    ? sources[p.hrefKey]
    : `/read/${p.id}`;
  const external = href.startsWith('http');
  const regions = paperRegions(p);
  return `<article class="paper">
    <div class="paper-top">
      <span class="paper-kind">${esc(p.kind)}</span>
      <span class="year-num">${esc(p.year)}</span>
    </div>
    <h2>${esc(p.title)}</h2>
    <p class="meta">${esc(p.venue)}${p.authors.length ? ` · ${esc(p.authors.join(', '))}` : ''}</p>
    <p class="paper-regions">${regions.map((r) => `<span class="region-tag">${esc(r)}</span>`).join('')}</p>
    <details class="paper-more">
      <summary>Abstract</summary>
      <p>${esc(p.lede)}</p>
    </details>
    <a class="${external ? 'ext' : 'text-link'}" href="${esc(href)}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}>Open this paper →</a>
  </article>`;
}

export function renderRead(id: string): string {
  const p = paperById(id);
  if (!p) return renderNotFound();
  const href = sources[p.hrefKey];
  return `${pageHero(p.kind, p.title, p.lede)}
    <article class="chapter">
      <p class="meta">${esc(p.venue)} · ${esc(p.year)}${p.authors.length ? ` · ${esc(p.authors.join(', '))}` : ''}</p>
      <p>The original sits with the publisher. Open it if you want the sentence in its first room.</p>
      ${href?.startsWith('http') ? `<p>${extLink(href, 'Open the original')}</p>` : '<p class="note">Held locally on the live QntDesk library when a PDF exists; this build points at the publisher URL when it is public.</p>'}
      <p><a class="text-link" href="/research">← Library</a></p>
    </article>`;
}

/** Glossary search: every word in the query must appear in the TERM NAME
 * only — "KYC" returns the KYC term, not every definition that happens to
 * mention KYC. Shared by the page render, the count and the live filter
 * in app.ts. */
export function glossaryFilter(q: string) {
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [...GLOSSARY];
  return GLOSSARY.filter((t) => {
    const name = t.term.toLowerCase();
    return words.every((w) => name.includes(w));
  });
}

export function renderGlossaryGroups(filter = ''): string {
  const terms = glossaryFilter(filter);
  if (!terms.length) {
    return `<p class="note">No terms match “${esc(filter.trim())}”. Try a single word — “token”, “ledger”, “bank” — or show the whole list again.</p><p><button type="button" class="btn" id="gloss-clear">Show all terms</button></p>`;
  }
  const letters = [...new Set(terms.map((t) => t.letter))].sort();
  return letters
    .map((L) => {
      const items = terms
        .filter((t) => t.letter === L)
        .map((t) => `<article class="term" id="${esc(t.id)}"><h2>${esc(t.term)}</h2><p>${esc(t.body)}</p></article>`)
        .join('');
      return `<section class="letter"><h3>${esc(L)}</h3>${items}</section>`;
    })
    .join('');
}

export function renderGlossary(filter = ''): string {
  const count = glossaryFilter(filter).length;
  return `${pageHero('Language', 'The language of', 'Overledger, GBTD, SATP, QuantNet, a tokenised deposit, a CBDC — different objects, one story. Search the terms.', 'programmable money.', 'history')}
    <div class="toolbar">
      <input type="search" id="gloss-search" placeholder="Search the terms" value="${esc(filter)}" />
      <button type="button" class="btn" id="gloss-go">Search</button>
      <p class="mono subtle" id="gloss-count">${count} term${count === 1 ? '' : 's'}</p>
    </div>
    <div id="gloss-groups">${renderGlossaryGroups(filter)}</div>`;
}

export function renderMarkets(print?: MarketPrint): string {
  const p = print;
  const chip = p ? `<span class="chip ${p.status.toLowerCase()}" data-mk-status>${esc(p.status)}</span>` : `<span class="chip degraded" data-mk-status>loading</span>`;
  const change = p?.change24h != null ? fmtPct(p.change24h) : '—';
  const up = (p?.change24h ?? 0) >= 0;
  const circ = p?.circulating ?? null;
  const total = p?.totalSupply ?? null;
  const outside = circ != null && total != null ? Math.max(0, total - circ) : null;
  const pct = circ && total ? Math.min(100, (circ / total) * 100) : 0;
  return `${pageHero(
    'QNT',
    'QNT — the token of',
    'Overledger licences settle in QNT. Every licence, every transaction, every gateway — the token is the key to the system, and the system is already inside the banks. That is why it trades, and why so little of it is free to trade.',
    'a network of networks.',
  )}
  ${quoteRail('markets')}
  <section class="tape" data-mk data-proof="ticker">
    <div class="tape-head">${chip}<span class="mono subtle" data-mk-meta>Updated ${esc(p?.updated ?? '—')} · ${esc(p?.venue ?? '')}</span></div>
    <div class="stats">
      <div><p class="kicker">Price</p><p class="stat" data-mk-price>${p?.priceUsd != null ? fmtMoney(p.priceUsd) : '—'}</p><p class="${up ? 'up' : 'down'}" data-mk-change>${change} 24h</p></div>
      <div><p class="kicker">Volume 24h</p><p class="stat" data-mk-vol>${p?.volume24h != null ? fmtMoney(p.volume24h, 0) : '—'}</p></div>
      <div><p class="kicker">Market cap</p><p class="stat" data-mk-cap>${p?.marketCap != null ? fmtMoney(p.marketCap, 0) : '—'}</p></div>
      <div><p class="kicker">24h high / low</p><p class="stat" data-mk-range>${p?.high24h != null ? fmtMoney(p.high24h) : '—'} <span class="subtle">/</span> ${p?.low24h != null ? fmtMoney(p.low24h) : '—'}</p></div>
      <div><p class="kicker">Circulating</p><p class="stat" data-mk-circ>${circ != null ? fmtQty(circ) : '—'}</p></div>
      <div><p class="kicker">Total supply</p><p class="stat" data-mk-total>${total != null ? fmtQty(total) : '—'}</p></div>
    </div>
    <p class="mono contract">Contract ${extLink(sources.qntEtherscan, QNT_CONTRACT)}</p>
    ${p?.error ? `<p class="note" data-mk-error>${esc(p.error)}</p>` : '<p class="note" data-mk-error hidden></p>'}
    <div data-mk-spark>${sparklineSvg(p?.sparkline ?? [])}</div>
  </section>
  <section class="chapter token-board">
    ${kicker('How much is out there')}
    <h2>Circulating against total, from CoinGecko</h2>
    <div class="token-visual">
      ${supplyRing(pct)}
      <div>
        <div class="scarcity" role="img" aria-label="Circulating share of total supply"><i data-mk-bar style="width:${pct}%"></i></div>
        <ul class="float-grid">
          <li><span class="kicker">Circulating</span><strong data-mk-circ2>${circ != null ? fmtQty(circ) : '—'}</strong><span>CoinGecko live print</span></li>
          <li><span class="kicker">Total</span><strong data-mk-total2>${total != null ? fmtQty(total) : '—'}</strong><span>Reported outstanding</span></li>
          <li><span class="kicker">Outside the float</span><strong data-mk-outside>${outside != null ? fmtQty(outside) : '—'}</strong><span>Total minus circulating</span></li>
        </ul>
        <p class="mono subtle" data-mk-ath>${pct ? `${pct.toFixed(1)}% circulating` : 'Supply figures will appear when CoinGecko answers.'} · ATH ${p?.ath != null ? fmtMoney(p.ath) : '—'} · ATL ${p?.atl != null ? fmtMoney(p.atl) : '—'}</p>
      </div>
    </div>
    <p>The 2018 burn retired the unsold allocation. Bitstamp’s MiCA filing records that licences can lock QNT for the term of the licence. Circulating and price are the live CoinGecko print.</p>
  </section>
  <section class="token-lab" id="tokenomics">
    ${kicker('Tokenomics')}
    <h2 class="display">Why QNT exists. <span class="display-mute">Open a card.</span></h2>
    <div class="tokencards">
      <details class="tokencard" open>
        <summary><span class="n">01</span> Utility</summary>
        <p>Overledger licences settle in QNT. That is the product reason the token trades. It is the utility token of Quant Network, distinct from equity in Quant Network Ltd.</p>
      </details>
      <details class="tokencard">
        <summary><span class="n">02</span> Scarcity</summary>
        <p>On 14 September 2018 Quant sent the unsold allocation to the contract itself. Their post records total supply 14,612,493.080826178 QNT. Bitstamp’s MiCA whitepaper cites a post-burn maximum of 14,881,364. Both figures sit on the record. Today’s circulating print is CoinGecko’s.</p>
      </details>
      <details class="tokencard">
        <summary><span class="n">03</span> Licence lock</summary>
        <p>Bitstamp’s MiCA filing (13 May 2026) records that licences can lock QNT for the term of the licence. Locked tokens are not a claim that a holder never sells. They are a contractual term on a utility token.</p>
      </details>
      <details class="tokencard">
        <summary><span class="n">04</span> The contract</summary>
        <p>ERC-20 on Ethereum. ${esc(QNT_CONTRACT)}. Check it on Etherscan before you send anything. Burn transaction ${extLink(sources.qntBurnTx, '0x763f32a0…')}.</p>
      </details>
      <details class="tokencard">
        <summary><span class="n">05</span> Fiat or QNT — the bank chooses</summary>
        <p>A bank pays how it wants. In QNT directly, or in pounds — and Quant’s Treasury does the rest: it buys the QNT at that day’s rate and locks it for the licence term. The bank never holds crypto, never manages a key, never asks its risk committee to approve a token. The Treasury has run this way for enterprise clients since April 2019. At renewal the lock is rebalanced to the licence’s fiat value, so a rising price releases tokens and a falling price locks more. If the licence is not renewed, the tokens go back to the Treasury for the next client.</p>
      </details>
      <details class="tokencard">
        <summary><span class="n">06</span> Built inside the law</summary>
        <p>Overledger does not ask a bank to leave the system it already runs. It connects to core banking, SWIFT, Faster Payments and the ledgers, under the rules those systems already follow. Quant describes the API as fully regulatory compliant, and the standards work is part of the build: Verdian proposed ISO/TC 307, and SATP is written at the IETF. A permissioned network does not open the enterprise to other nodes in a peer-to-peer network.</p>
      </details>
      <details class="tokencard">
        <summary><span class="n">07</span> The cryptography can change underneath</summary>
        <p>Overledger sits above the ledgers, so a bank is not locked to one chain’s cryptography. When a ledger upgrades its signing — including to post-quantum algorithms as they are standardised — the gateway can follow without the application being rebuilt. That is the honest version of future-proof: the design lets the cryptography change. The token itself is a standard ERC-20 on Ethereum, and its own signatures are Ethereum’s.</p>
      </details>
    </div>
    <p class="source-row">${extLink(sources.qntEtherscan, 'Etherscan')} ${extLink(sources.qntBurnTweet, 'Burn tweet')} ${extLink(sources.micaBitstamp, 'Bitstamp MiCA')} ${extLink(sources.treasuryPdf.startsWith('http') ? sources.treasuryPdf : sources.overledger, 'Treasury note')}</p>
  </section>
  <section class="chapter plain-note">
    ${kicker('Read this first')}
    <h2>Education, not advice.</h2>
    <p>Nothing on this page is financial advice, a price prediction, or a suggestion to buy QNT. The price moves for many reasons — the wider market, the news, how much of Quant’s business settles in the token — and QNT Desk does not forecast it. What the page shows is the plumbing: why the token exists, how much of it is out there, and what locks it up. If you send anything anywhere, check the contract address on Etherscan first, and never send funds to an address that appeared in a DM.</p>
  </section>`;
}

function supplyRing(pct: number): string {
  const r = 46;
  const c = 2 * Math.PI * r;
  const dash = ((Number.isFinite(pct) ? pct : 0) / 100) * c;
  return `<svg class="supply-ring" viewBox="0 0 120 120" role="img" aria-label="Circulating share of total supply">
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="#dce8ff" stroke-width="12"/>
    <circle class="supply-ring-arc" cx="60" cy="60" r="${r}" fill="none" stroke="#2F5BFF" stroke-width="12" stroke-linecap="round" stroke-dasharray="${dash.toFixed(2)} ${c.toFixed(2)}" transform="rotate(-90 60 60)"/>
    <text x="60" y="56" text-anchor="middle" fill="#04101f" font-size="18" font-family="IBM Plex Sans, sans-serif" font-weight="700">${pct ? `${pct.toFixed(1)}%` : '—'}</text>
    <text x="60" y="74" text-anchor="middle" fill="#3d4f6f" font-size="8">circulating</text>
  </svg>`;
}

export function renderNews(): string {
  return `${pageHero(
    'Wire',
    'Quant, as the story',
    '',
    'unfolds.',
  )}
  ${sourcedNews()}
  ${renderThisMonth()}
  ${renderCalendar()}
  ${renderVoices()}`;
}

function sourcedNews(): string {
  const cards = notesFromDesk()
    .filter((n) => n.href?.startsWith('http'))
    .slice(0, 18)
    .map((n) => noteCard(n))
    .join('');
  return `<section class="notes-strip">
    ${kicker('On the record')}
    <h2 class="display">Sourced news. <span class="display-mute">Click through to the filing.</span></h2>
    <div class="notes-index">${cards}</div>
  </section>`;
}

function renderCalendar(compact = false): string {
  const items = CALENDAR.map((e) => {
    const stamp = dateStamp(e.when);
    return `<li class="cal-card" id="${esc(e.id)}">
      <time datetime="${esc(e.when)}"><span class="day">${esc(stamp.day)}</span><span class="rest">${esc(stamp.rest)}</span></time>
      <p class="mono">${esc(e.where)}</p>
      <h3>${esc(e.title)}</h3>
      ${compact ? '' : `<p>${esc(e.body)}</p>`}
      ${extLink(sourceUrl(e.href), e.hrefLabel)}
    </li>`;
  }).join('');
  return `<section class="calendar">
    ${kicker('Upcoming')}
    <h2 class="display">What is <span class="display-mute">next</span></h2>
    <p>USDC becomes margin at ICE Futures U.S. on 21 December. The DIGIT gilt is the Treasury’s Q1 2027 date for wholesale digital markets — the speech does not name Quant, but it is the same landscape. The Clearing House’s On-Chain Money network and DTCC/Broadridge on-chain proxy voting are both targeted for the first half of 2027; settlement in central bank money and the Clearstream/Euroclear network’s first phase are 2028 dates.</p>
    <ul class="cal-grid">${items}</ul>
  </section>`;
}

function renderThisMonth(compact = false): string {
  const items = THIS_MONTH.map((n) => {
    const stamp = dateStamp(n.date);
    return `<li class="month-card" id="${esc(n.id)}">
      <time datetime="${esc(n.date)}"><span class="day">${esc(stamp.day)}</span><span class="rest">${esc(stamp.rest)}</span></time>
      <p class="mono">${esc(n.source)} · ${esc(n.lane)}</p>
      <h3>${esc(n.title)}</h3>
      ${compact ? '' : `<p>${esc(n.body)}</p>`}
      ${extLink(sourceUrl(n.href), 'Open the source')}
    </li>`;
  }).join('');
  return `<section class="calendar month-rail">
    ${kicker('The record')}
    <h2 class="display">Latest <span class="display-mute">on Quant</span></h2>
    <p>December 2026: Citi puts stablecoin deposits on Base, AMINA Bank opens tokenised money market funds from four of the world’s biggest managers, the EU agrees digital euro rules, UK stablecoins leave e-money regulation, and USDC becomes margin at ICE on 21 December. September’s filings stay on the record below.</p>
    <ul class="month-cards">${items}</ul>
  </section>`;
}

function renderVoices(): string {
  const voices = OFFICIAL_VOICES.map(
    (v) => `<article class="voice"><h3>${esc(v.name)} <span class="mono">${esc(v.handle)}</span></h3><p>${esc(v.blurb)}</p>${extLink(v.href, v.handle)}</article>`,
  ).join('');
  return `<section class="voices">
    ${kicker('Voices')}
    <h2 class="display">Hear it from the people <span class="display-mute">building it</span></h2>
    <div class="voice-grid">${voices}</div>
  </section>`;
}

function renderLiveRail(): string {
  const month = [...THIS_MONTH].slice(0, 3);
  return `<section class="live-rail">
    <article class="panel" id="home-tape">
      ${kicker('Live QNT')}
      <p class="stat" data-home-price>—</p>
      <p class="subtle" data-home-meta>Live print · Coinbase or Binance · CoinGecko supply</p>
      <a class="text-link" href="/markets">Full market →</a>
    </article>
    <article class="panel live-news-panel">
      ${kicker('On Quant, right now')}
      <p class="subtle">This month’s sourced filings.</p>
      <ul class="headlines compact">${month
        .map(
          (n) =>
            `<li><span class="kicker">${esc(n.lane)}</span> <a href="${esc(sourceUrl(n.href))}" target="_blank" rel="noopener noreferrer">${esc(n.title)}</a></li>`,
        )
        .join('')}</ul>
      <a class="text-link" href="/news">News →</a>
    </article>
  </section>`;
}

export function renderGone(_kind: 'desk' | 'ops'): string {
  return `${pageHero(
    'Moved',
    'This page now lives',
    'The live QNT Desk is News, Programmes, Research and the thirty-part podcast.',
    'with the record.',
  )}<p class="masthead" style="padding-top:0">${pill('/news', 'Open the news', 'Official wire')} ${pill('/podcast', 'Start the series', 'From the beginning', 'ghost')}</p>`;
}

export function renderDonate(): string {
  return `${pageHero(
    'Donate to QNT Desk',
    'Donate to QNT Desk',
    'Donations are optional and keep the research going. Buys no tokens and no yield. Never send funds to an address that appeared in a DM or a lookalike site.',
    '',
  )}
  <article class="chapter">
    <p>QNT token contract for verification only — a separate address from the QNT Desk recipients: ${extLink(sources.qntEtherscan, QNT_CONTRACT)}. Copy into a wallet you already control. We never ask for a seed.</p>
    <p>Published QNT Desk recipients:</p>
    <ul class="donate-list">
      <li><span class="kicker">QNT / ETH (ERC-20)</span><code>0xFcAD8838195Bdf03dB09999a0E289bf45D6F3FFD</code><img src="/brand/donate-qr-qnt-eth.png" alt="QR code for QNT / ETH donation address" width="120" height="120"><button type="button" class="copy-btn" data-copy="0xFcAD8838195Bdf03dB09999a0E289bf45D6F3FFD">Copy</button></li>
      <li><span class="kicker">Bitcoin (BTC)</span><code>bc1qgxnzt5d2qdx8zskffejhfjnqxuwtwnn3s3tadz</code><img src="/brand/donate-qr-btc.png" alt="QR code for Bitcoin donation address" width="120" height="120"><button type="button" class="copy-btn" data-copy="bc1qgxnzt5d2qdx8zskffejhfjnqxuwtwnn3s3tadz">Copy</button></li>
      <li><span class="kicker">Solana (SOL)</span><code>911rhAbnvrVZion9nS7N2BbKxDTWbNRQCELvMR5dXtcw</code><img src="/brand/donate-qr-sol.png" alt="QR code for Solana donation address" width="120" height="120"><button type="button" class="copy-btn" data-copy="911rhAbnvrVZion9nS7N2BbKxDTWbNRQCELvMR5dXtcw">Copy</button></li>
    </ul>
    <p class="note">Do not send funds to addresses in comments or DMs. Verify the QNT ERC-20 on Etherscan before anything else. Burn tx ${esc(QNT_BURN_TX.slice(0, 18))}…</p>
  </article>`;
}

export function renderOps(): string {
  return renderGone('ops');
}

export function renderNotFound(): string {
  return `${pageHero('404', 'This page is not', 'Try News, Podcast, Vision, Programmes, Research or Markets.', 'on the map.')}<p class="masthead" style="padding-top:0">${pill('/', 'Home', 'Back')} ${pill('/news', 'Open the news', 'Official wire', 'ghost')}</p>`;
}

export function renderPodcast(): string {
  const first = episodeByN(1);
  if (!first) return renderNotFound();
  return `${pageHero(
    'Podcast',
    'Thirty conversations on Quant,',
    'Quant, tokenisation, programmable money, AI and tech — explained simply, from the record. One voice throughout, the same narrator as the QNT Desk YouTube videos.',
    'from the beginning.',
  )}${playerMarkup(first)}${filmRail()}`;
}

export function renderEpisode(id: string): string {
  const ep = episodeById(id);
  if (!ep) return renderNotFound();
  return `${pageHero(
    `Episode ${String(ep.n).padStart(2, '0')}`,
    ep.title,
    ep.lede,
    '',
  )}${playerMarkup(ep)}`;
}

export function renderNotes(filter = '', era: NoteEra | 'ALL' = 'ALL'): string {
  const q = filter.trim().toLowerCase();
  const list = notesForEra(era).filter((n) => {
    if (!q) return true;
    return `${n.title} ${n.body} ${n.kicker} ${n.source}`.toLowerCase().includes(q);
  });
  const chips = (['ALL', 'history', 'present', 'future'] as const)
    .map((r) => `<button type="button" class="chip${r === era ? ' is-on' : ''}" data-era="${esc(r)}">${esc(r === 'ALL' ? 'All eras' : r)}</button>`)
    .join('');
  const cards = list.map((n) => noteCard(n)).join('');
  return `${pageHero(
    'News',
    'Field news on Quant,',
    'Did-you-know items and September 2026 filings, latest first. History, the live rooms, and what is still ahead — from the record. Each card opens the source.',
    'history to what is ahead.',
    'history',
  )}
  ${filterBox('notes-search', 'Search news…', filter, `<div class="chips" id="notes-eras">${chips}</div>`)}
  <p class="notes-count mono subtle">${list.length} filings on the record</p>
  <div class="notes-index">${cards || '<p class="empty-note">No filing matches that filter.</p>'}</div>`;
}

export function renderNote(id: string): string {
  const n = noteById(id);
  if (!n) return renderNotFound();
  const related = notesFromDesk()
    .filter((o) => o.id !== n.id && o.era === n.era)
    .slice(0, 3)
    .map((o) => noteCard(o))
    .join('');
  const source = n.href
    ? extLink(n.href, n.href.startsWith('http') ? 'Open the source' : 'Open the related chapter')
    : n.related
      ? `<a class="text-link" href="${esc(n.related)}">Related chapter →</a>`
      : '';
  const bed: VisualId = n.era === 'future' ? 'future' : n.era === 'history' ? 'history' : 'sterling';
  return `<article class="note-page">
    ${pageHero(n.kicker, n.title, `${n.source}. ${n.era[0].toUpperCase()}${n.era.slice(1)} of the Internet of Value.`, '', bed)}
    <div class="chapter note-body">
      <p class="mono subtle">${esc(n.dateLabel)} · ${esc(n.era)} · ${esc(n.source)}</p>
      <p>${esc(n.body)}</p>
      <p class="source-row">${source}</p>
      <p><a class="text-link" href="/news">← The wire</a></p>
    </div>
    ${related ? `<section class="notes-related">${kicker('Same era')}<div class="notes-index">${related}</div></section>` : ''}
  </article>`;
}
