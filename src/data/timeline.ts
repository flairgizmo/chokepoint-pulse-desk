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
    id: 'quant-quantmas-fusion-mainnet',
    date: '2026-12-18',
    source: 'Quant',
    title: 'Quantmas day five: Quant Fusion going live on mainnet as a multi-ledger rollup',
    body: 'Quant\'s 12 Days of Quantmas reached day five on 18 December, highlighting the moment Quant Fusion went live on mainnet, which Quant calls the world\'s first multi-ledger rollup. It is a recap rather than a new launch, but it is the core interoperability claim in one line: assets and balances spanning several ledgers handled as one, instead of a separate bridge and balance for every network.',
    href: 'quantQuantmasFusionMainnet',
    lane: 'Official',
  },
  {
    id: 'korea-hangang-deposit-token-phase-two',
    date: '2026-12-18',
    source: 'CHOSUNBIZ',
    title: 'Korea widens its deposit-token trial to nine banks and 500,000 wallets for H1 2027',
    body: 'Bank of Korea Project Hangang phase two is in final preparation for real-world public transactions in the first half of 2027, CHOSUNBIZ reported on 18 December, with nine banks, a wallet limit raised from 100,000 to 500,000 and a per-wallet holding limit raised from 1 million to 10 million won, plus person-to-person transfers and biometric authentication. The expansion is a direct answer to phase one, which opened 81,000 wallets but saw only 114,880 transactions: deposit tokens settled between banks in central bank money still need a reason for consumers and merchants to choose them over cards. The article does not name Quant.',
    href: 'koreaHangangDepositTokenPhaseTwo',
    lane: 'Market',
  },
  {
    id: 'quant-quantmas-agentic-ai-payments',
    date: '2026-12-18',
    source: 'Quant',
    title: 'Quantmas day six: connecting agentic AI payments to the banking system',
    body: 'Quant\'s 12 Days of Quantmas reached day six on 18 December, highlighting how it is connecting agentic AI payments to the banking system through the x402 Foundation, which Quant joined to bring machine-to-machine payments onto regulated bank rails. It is a recap rather than a new launch, but the argument is the interoperability one in a new place: agents should settle in tokenised bank money with bank authorisation and safeguards, not only in stablecoins outside the banking perimeter, and Quant says Fusion already supports x402 payments.',
    href: 'quantQuantmasAgenticAiPayments',
    lane: 'Official',
  },
  {
    id: 'jpmorgan-post-quantum-encryption-july-2027',
    date: '2026-12-18',
    source: 'Reuters',
    title: 'JPMorgan races to post-quantum encryption by 1 July 2027, Dimon tells bank CEOs',
    body: 'Reuters reported on 18 December that Jamie Dimon told fellow bank CEOs JPMorgan is racing to approach post-quantum encryption by 1 July 2027, with certain areas adopting the new encryption by then rather than the whole estate finished, and vendors being worked with so they are ready too. Bank of America Securities analysts wrote this week that December warnings from the NSA and a coalition of US tech companies have pulled bank timelines in from 2030 or beyond, which turns quantum readiness from a research topic into a dated infrastructure deadline for the systems tokenised money will run on. The article does not name Quant.',
    href: 'jpmorganPostQuantumJuly2027',
    lane: 'Market',
  },
  {
    id: 'claireline-tokenised-deposits-six-banks',
    date: '2026-12-17',
    source: 'Chainwire',
    title: 'Six banks now sell tokenised deposits — the next fight is connecting them',
    body: 'Claireline\'s 2026 Stablecoin Year End Report, published 17 December, counts six banks selling tokenised deposits to clients as of 10 December — BNY, Citi, HSBC, JPMorgan, Lloyds and Standard Chartered — alongside the seven UK banks that completed live customer transactions on one shared platform in September, and puts The Clearing House\'s tokenised-deposit network launch target in the second quarter of 2027. The survey behind it is small (23 of 56 respondents expect the biggest 2027 progress in corporate treasury, collateral and settlement), but the direction is the point: the deposit token is now a product banks sell, so interoperability between bank networks, not the token itself, is the bottleneck. The release does not name Quant.',
    href: 'clairelineTokenisedDepositsReport',
    lane: 'Market',
  },
  {
    id: 'moneygram-crossmint-post-quantum-stellar',
    date: '2026-12-17',
    source: 'PR Newswire',
    title: 'MoneyGram signs a Stellar mainnet transaction with a post-quantum key',
    body: 'MoneyGram and Crossmint announced on 17 December that MoneyGram signed a transaction on Stellar mainnet using a post-quantum signature through a Crossmint Wallet, with post-quantum signers now available for Crossmint Wallets on Stellar. Because those wallets separate the account from its keys, existing wallets can add a post-quantum signer and remove classical ones without moving funds — the wallet layer upgrading, not just the chain — while support for classic Stellar accounts is planned for Stage 2 of Stellar\'s Quantum Preparedness Plan in Q1 2027. The release does not name Quant.',
    href: 'moneygramCrossmintPostQuantum',
    lane: 'Market',
  },
  {
    id: 'sui-agent-payments-public-beta',
    date: '2026-12-17',
    source: 'Sui',
    title: 'Sui opens Agent Payments on mainnet: agents pay for 50-plus APIs inside onchain limits',
    body: 'Sui announced on 17 December that Sui Agent Payments has launched on mainnet in public beta, letting AI agents discover and pay for more than fifty API services autonomously through the x402 payment standard, with USDC held in a self-custodied vault. The control model is the point: users set a total budget, a per-payment limit and an expiry, and a smart contract enforces those rules at the moment of payment instead of the user approving every transaction or handing the agent a card. The announcement does not name Quant.',
    href: 'suiAgentPaymentsPublicBeta',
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
    id: 'canton-ml-dsa-mainnet',
    when: '2026-12-19',
    where: 'Canton Network',
    title: 'Canton switches on ML-DSA-65 post-quantum signatures on MainNet',
    body: 'The Canton Foundation schedule of 8 December 2026 activates ML-DSA-65 on DevNet on 14 December, TestNet on 15 December and MainNet on 19 December, through an extraordinary Logical Synchronizer Upgrade with a 24-hour topology freeze. Nodes must run Splice 0.10.6, and each validator, wallet provider and custodian still has to rotate its own keys.',
    href: 'cantonPostQuantumMlDsa',
    hrefLabel: 'BSCN',
  },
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
    id: 'uk-treasury-committee-evidence-deadline',
    when: '2027-01-25',
    where: 'House of Commons Treasury Committee',
    title: 'Written evidence closes for the stablecoins, digital pound and tokenisation inquiry',
    body: 'The Treasury Committee opened its inquiry on 14 December 2026 with 13 questions on stablecoins, the digital pound and tokenisation. Written evidence closes at 22:00 on 25 January 2027, ahead of the new UK cryptoasset regime taking effect in October 2027.',
    href: 'ukTreasuryCommitteeInquiry',
    hrefLabel: 'OnchainBeat',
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
    id: 'stellar-post-quantum-stage2-q1-2027',
    when: '2027-Q1',
    where: 'Stellar Network',
    title: 'Stellar Stage 2 — post-quantum support for classic accounts targeted Q1 2027',
    body: 'MoneyGram and Crossmint announced on 17 December 2026 that MoneyGram signed a Stellar mainnet transaction with a post-quantum signature through a Crossmint Wallet, building on Stage 1 of Stellar’s Quantum Preparedness Plan, which lets smart contracts verify post-quantum signatures. Support for classic Stellar accounts is planned for Stage 2 in Q1 2027.',
    href: 'moneygramCrossmintPostQuantum',
    hrefLabel: 'PR Newswire',
  },
  {
    id: 'circle-post-quantum-keys-2027',
    when: '2027-03-31',
    where: 'Circle',
    title: 'Circle targets post-quantum hardening for its most sensitive keys',
    body: 'Circle published readiness targets on 14 December 2026, aiming to harden keys for high-value administration, minting and custody by 31 March 2027 across USDC, EURC, Arc, CCTP, Gateway, Circle Mint, cirBTC and USYC. Migrating all USDC to post-quantum-safe keys is a further goal with no date attached.',
    href: 'circlePostQuantumTargets',
    hrefLabel: 'Circle',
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
    id: 'jpmorgan-post-quantum-encryption-2027-07-01',
    when: '2027-07-01',
    where: 'JPMorgan Chase (US)',
    title: 'JPMorgan targets post-quantum encryption in certain areas by 1 July 2027',
    body: 'Reuters reported on 18 December 2026 that Jamie Dimon told fellow bank CEOs JPMorgan is racing to approach post-quantum encryption by 1 July 2027, with certain areas adopting the new encryption by then rather than all work finished, and vendors being worked with so they are ready too. Bank of America Securities analysts wrote that December NSA and tech-industry warnings had pulled bank timelines in from 2030 or beyond.',
    href: 'jpmorganPostQuantumJuly2027',
    hrefLabel: 'Reuters',
  },
  {
    id: 'korea-hangang-phase-two-h1-2027',
    when: '2027-H1',
    where: 'South Korea / Bank of Korea',
    title: 'Project Hangang phase two — public deposit-token transactions in H1 2027',
    body: 'CHOSUNBIZ reported on 18 December 2026 that nine banks are in final preparation with the Bank of Korea for phase-two real-world public deposit-token transactions in the first half of 2027, with the wallet limit raised to 500,000 and the per-wallet holding limit to 10 million won. Deposit tokens are issued by banks against institutional central bank digital currency and settled between banks in central bank money.',
    href: 'koreaHangangDepositTokenPhaseTwo',
    hrefLabel: 'CHOSUNBIZ',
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
