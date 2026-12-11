export interface TimelineBeat {
  year: string;
  title: string;
  body: string;
}

export const TIMELINE: TimelineBeat[] = [
  {
    year: '2015',
    title: 'ISO/TC 307 proposed',
    body: 'Verdian puts a blockchain committee in front of ISO. A decade later the interoperability framework is ISO/TS 23516:2026.',
  },
  {
    year: '2018',
    title: 'Whitepaper. Token burn.',
    body: 'Overledger v0.1 at UCL Discovery: a gateway OS, not an L1. On 14 September Quant burns unsold QNT. Their post: total supply 14,612,493.080826178.',
  },
  {
    year: '2021',
    title: 'Overledger Network. LACChain.',
    body: 'Overledger Network launches. Separately, Quant and LACChain (IDB Lab) announce Overledger interoperability and tokenised cross-border payments for Latin America and the Caribbean, dated 1 February 2021.',
  },
  {
    year: '2023',
    title: 'Project Rosalind — concluded',
    body: 'BIS Innovation Hub London × Bank of England retail-CBDC APIs. Quant says it was on the vendor team with UST. The BIS page records a concluded experiment.',
  },
  {
    year: '2024',
    title: 'Regulated Liability Network',
    body: 'UK Finance’s RLN phase. The dress rehearsal GBTD sits on. Same problem: singleness of commercial-bank money across institutions.',
  },
  {
    year: '2025',
    title: 'GBTD. Sibos. QuantNet.',
    body: '26 September: Quant selected as GBTD technology partner with six UK banks. Late September: Sibos Frankfurt, stand 13. QuantNet published as the bank-facing gateway built on that architecture.',
  },
  {
    year: '2026',
    title: 'Dentsu. Murex. Lab. ISO 23516. The Clearing House.',
    body: 'January: Dentsu Soken, Tokyo. February: Synchronisation Lab (simulated RT2). March: Murex MX.3. April: three-layer essay. ISO/TS 23516:2026 is the vocabulary the decade was for. 24 September: The Clearing House selects Quant for its On-Chain Money Initiative, network due to participating institutions in H1 2027. Sibos Miami, stand DISL51, 28 September–1 October.',
  },
];

export interface CalendarEvent {
  id: string;
  when: string;
  where: string;
  title: string;
  body: string;
  href: string;
  hrefLabel: string;
}

export interface MonthNote {
  id: string;
  date: string;
  source: string;
  title: string;
  body: string;
  href: string;
  lane: 'Official' | 'Landscape' | 'Event';
}

export const THIS_MONTH: MonthNote[] = [
  {
    id: 'nyse-clear-street-avalanche',
    date: '2026-12-10',
    source: 'CoinDesk',
    title: 'NYSE picks Clear Street to clear tokenised stock trades on Avalanche',
    body: 'Clear Street will serve as clearing broker for NYSE Digital ATS, the NYSE-affiliated tokenised equities venue operated by Archipelago Trading Services, pending regulatory approval. Its settlement ledger, built on Avalanche technology, will move tokenised shares and stablecoins between buyers and sellers in a single atomic delivery-versus-payment transaction, supporting round-the-clock trading.',
    href: 'nyseClearStreetAvalanche',
    lane: 'Landscape',
  },
  {
    id: 'nasdaq-latitude-ats',
    date: '2026-12-10',
    source: 'CoinDesk',
    title: 'Nasdaq plans Latitude venue for tokenised stocks in Q2 2027',
    body: 'Nasdaq plans to launch Latitude ATS, a venue for issuer-sponsored tokenised US stocks, in the second quarter of 2027, pending regulatory approval. BNY and Payward, the parent of Kraken, are expected to be the initial settlement counterparties after completing a proof of concept on the Canton Network that simulated cash movements, on-chain asset transfers and reconciliation.',
    href: 'nasdaqLatitudeAts',
    lane: 'Landscape',
  },
  {
    id: 'stablecoin-executives-2027-outlook',
    date: '2026-12-10',
    source: 'ETH Navigator',
    title: 'Executives point to stablecoins for longer hours, treasuries and AI-agent payments',
    body: 'Industry executives named three forces that could drive stablecoin adoption in 2027: longer Wall Street trading hours, corporate cash management and payments by AI agents. Circle\'s Irfan Ganchi said 99.6% of payments on the x402 standard were settled in USDC as of 25 October, while B2C2 put stablecoin payments at 482 billion dollars in the first nine months of 2026, up 45% on a year earlier.',
    href: 'stablecoinExecutives2027',
    lane: 'Landscape',
  },
  {
    id: 'grayscale-2027-outlook',
    date: '2026-12-10',
    source: 'Tether Zone',
    title: 'Grayscale 2027 outlook: tokenised securities turn, AI agents pay in stablecoins',
    body: 'Grayscale\'s 2027 Digital Asset Outlook, published on 10 December, calls 2027 a turning point for tokenised securities, with 24/7 trading and near-instant settlement, and expects AI agents to become heavy users of on-chain finance, paying for small services in stablecoins. It estimates tokenised assets could grow to 50 to 100 times their current size within five years.',
    href: 'grayscale2027Outlook',
    lane: 'Landscape',
  },
  {
    id: 'stripe-stablecoin-payouts-51',
    date: '2026-12-09',
    source: 'Bitrue',
    title: 'Stripe expands stablecoin payouts from 9 to 51 currencies',
    body: 'Stripe expanded its stablecoin-funded bank payouts from nine to 51 currencies on 9 December, letting eligible US businesses pay from USDC or Open USD balances in Stripe Treasury straight into recipients\' local bank accounts. Recipients receive local currency with no crypto wallet needed; the service remains in private preview for invited US businesses.',
    href: 'stripeStablecoinPayouts51',
    lane: 'Landscape',
  },
  {
    id: 'boj-tokenised-deposits',
    date: '2026-12-09',
    source: 'Crypto News',
    title: 'Bank of Japan begins testing tokenised central-bank deposits',
    body: 'The Bank of Japan has begun technical trials testing whether commercial banks\' current-account balances at the central bank can be tokenised for instant blockchain transfers, Nikkei reported on 9 December. The trials cover domestic interbank payments, cross-border transfers and settlement of tokenised Japanese government bond trades, while 41 Japanese banks separately plan practical trials of tokenised customer deposits from January 2027.',
    href: 'bojTokenisedDeposits',
    lane: 'Landscape',
  },
  {
    id: 'fdic-genius-final-rules',
    date: '2026-12-10',
    source: 'FDIC',
    title: 'FDIC approves final GENIUS Act rule for bank-issued stablecoins',
    body: 'The FDIC board approved its final GENIUS Act rule on 10 December, setting the framework for FDIC-supervised institutions to issue payment stablecoins through subsidiaries, effective 18 January 2027. The rule confirms tokenised deposits that meet the statutory definition of "deposit" are treated like other deposits, while deposits held as stablecoin reserves are not insured to stablecoin holders on a pass-through basis.',
    href: 'fdicGeniusFinalRules',
    lane: 'Official',
  },
  {
    id: 'trusted-node',
    date: '2026-09-10',
    source: 'Quant Network',
    title: 'The Trusted Node Program: Who’s processing your transaction?',
    body: 'Official Quant perspective, 10 September 2026. KYC-verified operators and chosen jurisdictions for Fusion; DORA Article 28 is named as the compliance test. A company essay on who processes the transaction.',
    href: 'trustedNode',
    lane: 'Official',
  },
  {
    id: 'ukf-roadmap',
    date: '2026-09-08',
    source: 'UK Finance',
    title: 'UK Finance sets out roadmap to accelerate digital market adoption',
    body: 'UK Finance × Oliver Wyman, 8 September 2026. The report names the Great British Tokenised Deposit as UK innovation — the live pilot Quant is already in.',
    href: 'ukfDigitalMarketsPress',
    lane: 'Landscape',
  },
  {
    id: 'hmt-digit',
    date: '2026-09-08',
    source: 'GOV.UK',
    title: 'Economic Secretary to the Treasury speech at UK Finance',
    body: 'HMT speech at the report launch, 8 September 2026. DIGIT gilt in Q1 2027, wholesale digital markets. Landscape around the same week as the UK Finance note.',
    href: 'hmtUkfSpeech',
    lane: 'Landscape',
  },
  {
    id: 'ukf-report',
    date: '2026-09-07',
    source: 'UK Finance / Oliver Wyman',
    title: 'Building Digital Markets of the Future',
    body: 'Report dated 7 September 2026, published 8 September. Securities tokenisation roadmap. GBTD is cited as evidence the UK can lead while preserving stability.',
    href: 'ukfDigitalMarkets',
    lane: 'Landscape',
  },
  {
    id: 'sibos-miami-note',
    date: '2026-08-05',
    source: 'Quant',
    title: 'Quant at Sibos 2026 Miami — 28 September to 1 October, stand DISL51',
    body: 'Quant’s own Sibos 2026 page, posted from @quantnetwork on 5 August. Discover Stage 28 Sept 10:30 with Murex on programmable settlement. Welcome drinks 29 Sept 16:30–18:30. Conference stage 1 October. The event has now passed.',
    href: 'sibos2026',
    lane: 'Event',
  },
];

export const CALENDAR: CalendarEvent[] = [
  {
    id: 'ice-usdc-live',
    when: '2026-12-21',
    where: 'ICE Futures U.S.',
    title: 'USDC accepted as margin at ICE Futures U.S.',
    body: 'ICE’s CFTC filing takes effect 21 December unless the CFTC blocks it during its 10-business-day review. USDC becomes margin for designated crypto futures cleared through ICE Clear U.S., with a 2% haircut.',
    href: 'iceUsdcCoindesk',
    hrefLabel: 'CoinDesk',
  },
  {
    id: 'japan-41-banks-tokenised-deposits',
    when: '2027-01',
    where: 'Japan',
    title: '41 Japanese banks begin tokenised-deposit trials',
    body: '41 Japanese banks plan to enter the practical phase of tokenised customer-deposit trials in January 2027, led by DeCurret DCP, GMO Aozora Net Bank and ABeam Consulting. The government is also expected to publish a tokenised-deposits roadmap in January, and the Bank of Japan is separately testing tokenised central-bank reserves.',
    href: 'bojTokenisedDeposits',
    hrefLabel: 'Crypto News',
  },
  {
    id: 'digit-gilt',
    when: '2027-Q1',
    where: 'United Kingdom',
    title: 'DIGIT gilt — wholesale digital markets',
    body: 'Economic Secretary’s 8 September 2026 speech at UK Finance: DIGIT gilt in Q1 2027, wholesale digital markets.',
    href: 'hmtUkfSpeech',
    hrefLabel: 'HMT speech',
  },
  {
    id: 'nasdaq-latitude-q2-2027',
    when: '2027-Q2',
    where: 'Nasdaq (US)',
    title: 'Latitude ATS — Nasdaq tokenised-stock venue targeted Q2 2027',
    body: 'Nasdaq announced on 10 December 2026 it plans to launch Latitude ATS, a venue for issuer-sponsored tokenised US stocks with same-day settlement, in the second quarter of 2027, subject to regulatory approval. BNY and Payward, the parent of Kraken, are expected to be the initial settlement counterparties after a proof of concept on the Canton Network.',
    href: 'nasdaqLatitudeAts',
    hrefLabel: 'CoinDesk',
  },
  {
    id: 'tch-onchain-h1-2027',
    when: '2027-H1',
    where: 'The Clearing House (US)',
    title: 'On-Chain Money Initiative — network due in H1 2027',
    body: 'The Clearing House selected Quant on 24 September 2026 to provide the interoperability, orchestration and transaction-management layer for its tokenised-deposit network, connecting to RTP and CHIPS. The network is expected to be available to participating institutions in the first half of 2027.',
    href: 'tchQuant',
    hrefLabel: 'Quant press release',
  },
  {
    id: 'dtcc-proxy-h1-2027',
    when: '2027-H1',
    where: 'DTCC / Broadridge',
    title: 'On-chain proxy voting for tokenised equities — target H1 2027',
    body: 'DTCC and Broadridge announced on 7 December 2026 they will build on-chain proxy voting for equities tokenised through the DTCC Tokenization Service, targeting launch in the first half of 2027 pending regulatory review.',
    href: 'dtccBroadridge',
    hrefLabel: 'DTCC',
  },
  {
    id: 'fca-boe-central-bank-settlement-2028',
    when: '2028',
    where: 'FCA / Bank of England',
    title: 'Settlement in central bank money — 2028',
    body: 'The FCA and Bank of England tokenisation roadmap of 7 December 2026 sets out 18 initiatives, including settlement in central bank money in 2028 and the UK’s first digital gilt in Q1 2027. The roadmap does not name Quant.',
    href: 'fcaBoeRoadmap',
    hrefLabel: 'Bank of England / FCA',
  },
  {
    id: 'clearstream-euroclear-2028',
    when: '2028',
    where: 'Clearstream / Euroclear',
    title: 'Joint European digital assets network — first phase targeted 2028',
    body: 'Clearstream and Euroclear announced on 7 December 2026 they will jointly develop a DLT network for digitally native and tokenised assets. Tokenised Eurobonds are the first use case; the first phase is targeted for 2028, subject to approvals.',
    href: 'clearstreamEuroclear',
    hrefLabel: 'The TRADE',
  },
];

export const GBTD_BANKS = [
  'Barclays',
  'HSBC',
  'Lloyds Bank',
  'NatWest',
  'Nationwide',
  'Santander',
] as const;

/** The GBTD cohort as it stands now: the six banks UK Finance named on
 * 26 September 2025, plus Monzo, which joined as the seventh in January 2026.
 * The first live customer transactions ran across the seven on 24 September 2026. */
export const GBTD_BANKS_LIVE = [
  'Barclays',
  'HSBC',
  'Lloyds Bank',
  'Monzo',
  'NatWest',
  'Nationwide',
  'Santander',
] as const;

export const OFFICIAL_VOICES = [
  {
    handle: '@quantnetwork',
    name: 'Quant Network',
    href: 'https://x.com/quantnetwork',
    blurb: 'Official company account. Programmes, Sibos, the rooms Quant walks into.',
  },
  {
    handle: '@OverledgerDev',
    name: 'Overledger developers',
    href: 'https://x.com/OverledgerDev',
    blurb: 'Developer account named on Quant’s own profile. Builders of the gateway.',
  },
  {
    handle: '@gverdian',
    name: 'Gilbert Verdian',
    href: 'https://x.com/gverdian',
    blurb: 'Founder and CEO. Quant’s own posts tag this handle. The architecture in the first person.',
  },
] as const;

export const MONEY_LAYERS = [
  {
    n: '01',
    title: 'Wholesale CBDC / RTGS',
    body: 'Central-bank liability. Finality. Synchronisation Lab sits adjacent — experiment, not a digital pound.',
  },
  {
    n: '02',
    title: 'Tokenised deposits',
    body: 'Commercial-bank liability. GBTD lives here. Programmable M1, still a bank IOU.',
  },
  {
    n: '03',
    title: 'Stablecoins & public-chain RWAs',
    body: 'Private or protocol liability. Liquidity and DeFi. Not the subject of the UK pilot.',
  },
  {
    n: '—',
    title: 'Horizontal interoperability',
    body: 'Overledger. Talks to all three and to SWIFT, Faster Payments, Open Banking. Without it the layers silo.',
  },
] as const;

export const SATP_STAGES = [
  {
    n: '0',
    title: 'Pre-transfer verification',
    body: 'Applications share a context-ID. Originator and beneficiary identities may be checked (FATF travel rule). Out of SATP-core scope. Nothing is locked.',
    tags: 'Context-ID · identity / travel-rule checks',
  },
  {
    n: '1',
    title: 'Transfer initiation',
    body: 'Gateways G1 and G2 exchange claims: asset, originator, beneficiary, operators. They agree to commence. Still nothing locked.',
    tags: 'Transfer Proposal · Proposal Receipt · Transfer Commence · ACK Commence',
  },
  {
    n: '2',
    title: 'Lock assertion',
    body: 'Origin gateway G1 signs that the asset is immobilised in NW1. Required because NW1 may be private — G2 cannot read it. G1’s operator takes liability for that assertion.',
    tags: 'Lock-Assertion · Assertion Receipt',
  },
  {
    n: '3',
    title: 'Commitment (2PC)',
    body: 'Classic two-phase commit inside the transfer. Prepare, then burn-and-mint. Atomic: both commit or both abort. Crash recovery is a separate Belchior draft.',
    tags: 'commit-prepare · ack-prepare (mint assertion) · commit-final (burn) · ack-commit-final',
  },
] as const;
