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
    year: '2026',
    title: 'GBTD goes live. Dentsu. Murex. The Clearing House.',
    body: '26 September 2025: Quant selected as GBTD technology partner with six UK banks. 24 September 2026: first live customer transactions across seven — Monzo the seventh. January: Dentsu Soken, Tokyo. February: Synchronisation Lab (simulated RT2). March: Murex MX.3. April: three-layer essay. ISO/TS 23516:2026 is the vocabulary the decade was for. 24 September 2026: The Clearing House selects Quant for its On-Chain Money Initiative. Sibos Miami, stand DISL51, 28 September–1 October.',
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
  lane: 'Official' | 'Market' | 'Event';
}

export const THIS_MONTH: MonthNote[] = [
  {
    id: 'efg-first-live-tokenised-trades',
    date: '2026-12-13',
    source: 'CryptoGazette',
    title: 'EFG Bank completes its first live tokenised trades, a structured note and a money market fund',
    body: 'Swiss private bank EFG completed its first live tokenised transactions on Solana, announced on 13 December: a tokenised structured note and a tokenised money market fund, both minted by SBI Digital Markets as counterparty. The tokens sit in EFG\'s own Fireblocks workspace and the bank keeps authority over later transfers, while trade values were not disclosed and no client rollout has been announced.',
    href: 'efgFirstLiveTokenisedTrades',
    lane: 'Market',
  },
  {
    id: 'citi-stablecoin-deposits-base',
    date: '2026-12-12',
    source: 'OnchainBeat',
    title: 'Citi has launched stablecoin deposits on Base, says Base head Jesse Pollak',
    body: 'Base head Jesse Pollak said on X on 12 December that Citi has launched stablecoin deposits on Base, Coinbase\'s Ethereum layer-2 network. Pollak\'s post is so far the only source for the launch itself: neither Citi nor Coinbase has published a launch notice, and the setup builds on the September partnership in which Citi\'s Virtual Account Wallet powers Coinbase Virtual Accounts.',
    href: 'citiBaseDeposits',
    lane: 'Market',
  },
  {
    id: 'sec-adviser-blockchain-records',
    date: '2026-12-11',
    source: 'OnchainBeat',
    title: 'SEC proposes letting investment advisers use blockchain data for records',
    body: 'The SEC proposed on 10 December that investment advisers may use blockchain data, including records for tokenised securities, to meet some recordkeeping requirements instead of keeping duplicate off-chain copies. The proposal is at the comment stage and has not taken effect; comments will be open for 60 days after it appears in the Federal Register.',
    href: 'secAdviserBlockchainRecords',
    lane: 'Official',
  },
  {
    id: 'neal-banks-more-important',
    date: '2026-12-11',
    source: 'American Banker',
    title: 'Moving money on-chain is making banks more important, not less',
    body: 'Fnality Group CEO Michelle Neal argues on-chain money makes banks more vital, not less: a September benchmark of 126 banks by WR Advisory found 31% already have digital asset capabilities live in production and 32% more have built but not yet launched them.',
    href: 'nealBanksOnchain',
    lane: 'Market',
  },
  {
    id: 'uae-post-quantum-finance',
    date: '2026-12-11',
    source: 'Fintech News Media',
    title: 'UAE central bank tells banks and payment firms to start post-quantum readiness now',
    body: 'The Central Bank of the UAE and the UAE Cyber Security Council announced on 11 December that every institution the central bank regulates, from banks to payment providers, should start inventorying its cryptographic assets and assessing quantum risk, with QuantumGate providing technical support and tools. No migration deadline was set, but the message is that the encryption under payments and digital banking has to be mapped years before quantum computers can break it.',
    href: 'uaePostQuantumFinance',
    lane: 'Official',
  },
  {
    id: 'ecb-pontes-34-participants',
    date: '2026-12-08',
    source: 'Cointelegraph',
    title: 'ECB Pontes reaches 34 participants, with testing set for 3 May 2027',
    body: 'The ECB said at an 8 December focus session that 16 more institutions have joined Pontes, taking the Eurosystem platform that settles tokenised transactions in central bank money to 34 participants from 18 at its 21 September launch, with more than 50 expected by early 2027. A testing campaign starts on 3 May 2027 ahead of a mid-2027 upgrade bringing on-ledger settlement finality and 21.5-hour settlement days, so Europe\'s central-bank-money rail for tokenised markets is scaling rather than staying a pilot.',
    href: 'ecbPontes34Participants',
    lane: 'Official',
  },
  {
    id: 'allunity-agentic-payments',
    date: '2026-12-07',
    source: 'AllUnity',
    title: 'AllUnity lets European businesses charge AI agents per request in regulated e-money tokens',
    body: 'AllUnity, a BaFin-licensed e-money institution, announced on 7 December an Agentic Paywall and Agentic Facilitator on the open x402 standard, letting European businesses price single articles, data queries and API calls for AI agents acting for users. Sellers are paid in AllUnity\'s MiCAR e-money tokens in euro, Swiss francs, Swedish kronor or dollars, a regulated European route into agent payments that US firms and dollar stablecoins have dominated so far.',
    href: 'allunityAgenticPayments',
    lane: 'Market',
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
    lane: 'Market',
  },
  {
    id: 'hmt-digit',
    date: '2026-09-08',
    source: 'GOV.UK',
    title: 'Economic Secretary to the Treasury speech at UK Finance',
    body: 'HMT speech at the report launch, 8 September 2026. DIGIT gilt in Q1 2027, wholesale digital markets. Landscape around the same week as the UK Finance note.',
    href: 'hmtUkfSpeech',
    lane: 'Market',
  },
  {
    id: 'ukf-report',
    date: '2026-09-07',
    source: 'UK Finance / Oliver Wyman',
    title: 'Building Digital Markets of the Future',
    body: 'Report dated 7 September 2026, published 8 September. Securities tokenisation roadmap. GBTD is cited as evidence the UK can lead while preserving stability.',
    href: 'ukfDigitalMarkets',
    lane: 'Market',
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
    id: 'ecb-pontes-testing-2027',
    when: '2027-05-03',
    where: 'Eurosystem',
    title: 'ECB Pontes testing campaign begins',
    body: 'The ECB will start a testing campaign for Pontes, its platform for settling tokenised transactions in central bank money, on 3 May 2027, ahead of a mid-2027 upgrade bringing on-ledger settlement finality and 21.5-hour settlement days. Pontes reached 34 participants in December 2026, with more than 50 expected by early 2027.',
    href: 'ecbPontes34Participants',
    hrefLabel: 'Cointelegraph',
  },
  {
    id: 'seoul-deposit-token-pilot',
    when: '2027-06',
    where: 'Seoul / Bank of Korea',
    title: 'Seoul deposit-token pilot — next-day merchant settlement',
    body: 'Seoul signed an agreement with the Bank of Korea on 7 December 2026 to link Seoul Pay+ with deposit tokens in phase two of Project Hangang. A pilot with selected merchants runs from June to December 2027 and aims to pay merchants the day after a transaction, against two days for domestic payments and four for overseas payments today.',
    href: 'seoulDepositTokenPilot',
    hrefLabel: 'PayTribune',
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
    id: 'digital-euro-pilot-h2-2027',
    when: '2027-H2',
    where: 'European Central Bank',
    title: 'Digital euro pilot — 12-month test from H2 2027',
    body: 'The ECB expects to begin a 12-month digital euro pilot in the second half of 2027, involving central bank employees, selected merchants and payment service providers. The Council and the European Parliament reached a provisional agreement on the digital euro legal framework on 10 December 2026; formal approval is still needed before the ECB decides whether to issue.',
    href: 'euDigitalEuroDeal',
    hrefLabel: 'Cointelegraph',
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
