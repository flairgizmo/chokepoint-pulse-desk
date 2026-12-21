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
    id: 'hkma-quantum-finance-expert-group',
    date: '2026-12-21',
    source: 'Hong Kong Monetary Authority',
    title: 'Hong Kong sets up a Quantum Finance Expert Group and opens its post-quantum toolkit',
    body: 'The Hong Kong Monetary Authority announced on 21 December it has established a Quantum Finance Expert Group covering post-quantum cryptography phase-in and cryptographic agility, quantum key distribution pilots, and quantum computing for risk modelling and portfolio optimisation, and opened its post-quantum toolkit under an open licence beyond banks. A regulator is treating algorithm-switching as an industry-wide programme rather than a bank-by-bank upgrade, which is the same migration tokenised money will need — the release does not name Quant.',
    href: 'hkmaQuantumFinanceExpertGroup',
    lane: 'Market',
  },
  {
    id: 'ice-usdc-margin-live-98-cents',
    date: '2026-12-21',
    source: 'CryptoNews',
    title: 'USDC margin goes live at ICE Futures U.S., at 98 cents on the dollar',
    body: 'ICE Futures U.S. Rule 5.03(j) amendment took effect on 21 December, letting carrying members accept USDC from customers as margin for exchange-designated contracts cleared at ICE Clear U.S., valued at the lower of its dollar equivalent less a 2% haircut or fair market value less the firm\'s own haircut, CryptoNews reported from the CFTC filing. It is permission, not an obligation — no broker has to accept it and the clearinghouse is not taking stablecoins directly — so stablecoin collateral has entered a regulated futures rulebook before it has entered the clearinghouse itself; the article does not name Quant.',
    href: 'iceUsdcMarginLive',
    lane: 'Market',
  },
  {
    id: 'quant-quantmas-sibos-takeaways',
    date: '2026-12-20',
    source: 'Quant',
    title: 'Quantmas day eight: five Sibos takeaways, from pilots to production',
    body: 'Quant\'s day eight of Quantmas post on 20 December points back to its five takeaways from the Sibos 2026 panel Gilbert Verdian moderated with Lloyds, UK Finance, The Clearing House, TD Bank and SMBC, rather than announcing a new launch. The panel\'s line was wholesale first, programmability as the commercial case, and interoperability defining the next five years — tokenised deposits moving from pilots to production planning, with national systems still needing a compatible rulebook.',
    href: 'quantQuantmasSibosTakeaways',
    lane: 'Official',
  },
  {
    id: 'canton-post-quantum-signing-live-mainnet',
    date: '2026-12-19',
    source: 'CantonNews',
    title: 'Post-quantum signing is live on Canton MainNet, 11 days after the roadmap',
    body: 'Canton switched on NIST-standardised ML-DSA-65 signing for production use on MainNet on 19 December, 11 days after the Canton Foundation accelerated its post-quantum roadmap following the NSA advisory, CantonNews reported. Available is not adopted: each wallet, custodian and key provider still has to support ML-DSA-65 and migrate keys, and the encryption layer follows through July 2027 — the article does not name Quant.',
    href: 'cantonPostQuantumSigningLiveMainnet',
    lane: 'Market',
  },
  {
    id: 'tokenised-money-market-funds-3bn-sec',
    date: '2026-12-19',
    source: 'OnchainBeat',
    title: 'Tokenised money market funds pass 3 billion dollars in SEC data',
    body: 'SEC-registered tokenised money market funds held 3.01 billion dollars at the end of November, their first month above 3 billion and 20.4% up on October, OnchainBeat reported from the SEC money market fund statistics on 19 December, with BlackRock, BNY Dreyfus, Fidelity, Franklin Templeton, JPMorgan and WisdomTree among the nine funds. It is still roughly 0.035% of the 8.55 trillion dollars in all registered money market funds, so the record is about direction and who is issuing, not yet scale — the article does not name Quant.',
    href: 'tokenisedMoneyMarketFunds3bnSec',
    lane: 'Market',
  },
  {
    id: 'quant-quantmas-programmable-settlement-murex',
    date: '2026-12-19',
    source: 'Quant',
    title: 'Quantmas day seven: the Quant and Murex programmable settlement whitepaper',
    body: 'Quant\'s day seven of Quantmas post on 19 December points back to its joint programmable settlement whitepaper with Murex, first published in September 2026, rather than announcing a new launch. The paper\'s model keeps trade capture, risk, compliance and post-trade processing inside Murex MX.3 while Quant coordinates the cash and asset exchange across token ledgers, core banking ledgers and counterparty infrastructure, so both legs settle as one conditional outcome instead of sequentially.',
    href: 'quantQuantmasProgrammableSettlementMurex',
    lane: 'Official',
  },
  {
    id: 'tokenised-funds-40bn-token-terminal',
    date: '2026-12-19',
    source: 'CryptoBriefing',
    title: 'Tokenised funds reach 40.1 billion dollars, with Treasuries and credit at 62%',
    body: 'Token Terminal data put the combined market value of tokenised funds at 40.1 billion dollars on 19 December, up from about 35.1 billion in October and roughly 2.3 billion three years ago, CryptoBriefing reported, with US Treasury funds at 14.9 billion dollars and credit funds at 10 billion. The growth is in familiar instruments rather than exotic ones, and whitelist restrictions still keep much of the Treasury exposure outside permissionless DeFi, so the record shows demand for onchain record-keeping more than freely moving shares — the article does not name Quant.',
    href: 'tokenisedFunds40bnTokenTerminal',
    lane: 'Market',
  },
  {
    id: 'bis-central-banks-tokenised-wholesale-money',
    date: '2026-12-18',
    source: 'BIS',
    title: '82 of 104 central banks are exploring tokenised money, BIS survey finds',
    body: 'The BIS published its 2025 survey of 104 central banks on 18 December: 82 of them, 79%, were exploring tokenised wholesale central bank money, retail CBDC or both, and the work is shifting beyond retail CBDCs towards tokenised wholesale money for settlement between institutions. Tokenised assets still settle mainly in traditional commercial bank deposits and central bank money, and stablecoin use for payments remained limited — so the settlement layer, not the asset token, is where central banks are now building, and the brief does not name Quant.',
    href: 'bisCentralBanksTokenisedMoneySurvey',
    lane: 'Market',
  },
  {
    id: 'microsoft-post-quantum-target-end-2027',
    date: '2026-12-18',
    source: 'Microsoft',
    title: 'Microsoft brings its post-quantum transition target forward to the end of 2027',
    body: 'Microsoft said on 18 December it is moving its target for transitioning critical products and services to hybrid cryptography with post-quantum cryptography two years earlier, from 2029 to the end of 2027, citing frontier AI labs speeding up research into the mathematics behind today\'s cryptography. The reason matters for tokenised money: the deadline is being pulled in by AI-assisted cryptanalysis, not only by quantum computers, and Microsoft is telling organisations to inventory where they use cryptography now — the announcement does not name Quant.',
    href: 'microsoftPostQuantumTargetEnd2027',
    lane: 'Market',
  },
  {
    id: 'raiffeisen-usdc-cross-border-pilot-infobip',
    date: '2026-12-18',
    source: 'Raiffeisen Bank International',
    title: 'Raiffeisen pilots live USDC-settled corporate payments to Canada and Poland',
    body: 'Raiffeisen Bank International said on 18 December it had piloted live cross-border payments with corporate customer Infobip, denominated in US dollars and delivered locally in Canadian dollars and Polish zloty, using USDC as the intermediary settlement instrument. Customers initiate and receive in traditional currencies and never hold or manage digital assets, so the stablecoin is bank plumbing aimed at settlement beyond traditional cut-off times rather than a customer product — the release does not name Quant.',
    href: 'raiffeisenUsdcCrossBorderPilotInfobip',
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
    body: 'Canton switched on ML-DSA-65 post-quantum signing for production use on MainNet on 19 December 2026, through a Logical Synchronizer Upgrade coordinated with Splice 0.10.6, 11 days after the Canton Foundation accelerated roadmap. Participants opt in by moving assets to a compatible wallet, each wallet and custodian still has to add support and migrate keys, and switching existing wallets and validators is planned for Q1 2027.',
    href: 'cantonPostQuantumSigningLiveMainnet',
    hrefLabel: 'CantonNews',
  },
  {
    id: 'ice-usdc-live',
    when: '2026-12-21',
    where: 'ICE Futures U.S.',
    title: 'USDC accepted as margin at ICE Futures U.S.',
    body: 'ICE Futures U.S. Rule 5.03(j) amendment took effect on 21 December 2026, confirmed in reporting of the CFTC filing (Submission 26-172, certified 18 December, no stay listed). Carrying members may accept USDC from customers as margin for exchange-designated contracts cleared at ICE Clear U.S., valued at the lower of its dollar equivalent less a 2% haircut or fair market value less the firm’s own haircut; acceptance is optional for each firm.',
    href: 'iceUsdcMarginLive',
    hrefLabel: 'CryptoNews',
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
    id: 'bullish-equiniti-digital-share-bridge-early-2027',
    when: '2027-Q1',
    where: 'United States',
    title: 'Digital Share Bridge expected operational in early 2027',
    body: 'Bullish and Equiniti said on 18 December 2026 that US SEC staff granted no-action relief for converting shares between traditional and blockchain-based formats in real time, around the clock, with the Digital Share Bridge expected to become operational in early 2027. No additional shares are created and shareholder rights including voting and dividends are preserved.',
    href: 'bullishEquinitiDigitalShareBridgeSecRelief',
    hrefLabel: 'CoinDesk',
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
    id: 'canton-post-quantum-full-set-july-2027',
    when: '2027-07',
    where: 'Canton Network',
    title: 'Canton aims to have its full post-quantum set live by July 2027',
    body: 'The Canton Foundation roadmap of 18 December 2026 plans post-quantum key switching on existing wallets and validators in Q1 2027, additional signing methods including ML-DSA-87 and SLH-DSA plus post-quantum encryption in H1 2027, and the full planned signing and encryption set on the live network by July 2027.',
    href: 'cantonPostQuantumRoadmapJuly2027',
    hrefLabel: 'Canton Foundation',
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
    id: 'microsoft-post-quantum-end-2027',
    when: '2027-12',
    where: 'Microsoft',
    title: 'Microsoft targets hybrid post-quantum cryptography for critical products by end of 2027',
    body: 'Microsoft said on 18 December 2026 it is bringing its target for transitioning critical products and services to hybrid cryptography with post-quantum cryptography forward two years, from 2029 to the end of 2027, citing frontier AI labs speeding up research into the mathematics behind today\'s cryptography. The announcement does not name Quant.',
    href: 'microsoftPostQuantumTargetEnd2027',
    hrefLabel: 'Microsoft',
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
