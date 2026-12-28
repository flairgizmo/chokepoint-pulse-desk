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
    id: 'korea-fsc-post-quantum-financial-sector',
    date: '2026-12-28',
    source: 'MoneyToday',
    title: 'South Korea tells banks and exchanges to start the post-quantum move, with listing reviews to test quantum resilience from late 2027',
    body: 'South Korea\'s Financial Services Commission said on 28 December it will set up a public-private task force in January 2027 to write a post-quantum cryptography roadmap and guidelines for the financial sector, starting with shared infrastructure, internet banking and card payments, with old and new encryption run in parallel and a joint test bed before firms switch. Exchanges will also have to weigh quantum resilience in listing reviews from the second half of 2027 and virtual-asset firms start adopting post-quantum cryptography for customer-asset systems in the fourth quarter of 2027, so quantum safety becomes a listing and licensing question, not just an IT upgrade; the article does not name Quant.',
    href: 'koreaFscPostQuantumFinancialSector',
    lane: 'Market',
  },
  {
    id: 'bank-of-korea-hangang-february-2027-deposit-tokens',
    date: '2026-12-27',
    source: 'BSCN',
    title: 'Bank of Korea sets February for deposit tokens at nine banks, up to 500,000 people — and drops stablecoins from its 2027 plan',
    body: 'The Bank of Korea\'s 2027 policy direction, released 27 December, sets February 2027 for Project Hangang\'s follow-up live test: nine banks, up from seven, and up to 500,000 participants, five times the first test\'s cap, with wider places to spend bank-issued deposit tokens settled in wholesale central bank digital currency. The same plan never mentions stablecoins, unlike last year\'s — the central bank is putting its weight behind deposit tokens inside the banking system while stablecoin rules are still being written; the article does not name Quant.',
    href: 'bankOfKoreaHangangFebruary2027',
    lane: 'Market',
  },
  {
    id: 'algorand-post-quantum-enterprise-multichain',
    date: '2026-12-27',
    source: 'Algorand',
    title: 'Algorand takes post-quantum wallets to other networks after passing 6 million post-quantum transactions',
    body: 'Algorand said on 27 December it passed 6 million post-quantum transactions on mainnet in December and has opened sandboxes for multichain post-quantum enterprise wallets and asset issuance, so banks, custodians and issuers can test them without leaving the networks they already use. The point is portability: quantum-safe signing packaged for other chains, with ML-DSA and Falcon-512 due early in Q1 2027 and post-quantum consensus still to come by the end of 2027; the article does not name Quant.',
    href: 'algorandPostQuantumEnterpriseMultichain',
    lane: 'Market',
  },
  {
    id: 'stellar-passes-solana-tokenised-rwa',
    date: '2026-12-26',
    source: 'WhaleHub',
    title: 'Stellar passes Solana in tokenised real-world assets, $5.06bn to $4.74bn',
    body: 'rwa.xyz figures read on 26 December put distributed tokenised real-world assets at $5.06 billion on Stellar against $4.74 billion on Solana, third behind Ethereum and BNB Chain, with Spiko and Franklin Templeton together about 73% of Stellar\'s total. The lead is concentration, not breadth — about 24,900 holders against Solana\'s 1.15 million — so one large fund redemption could reverse it, and DTCC plans to connect its tokenisation service to Stellar in the first half of 2027; the article does not name Quant.',
    href: 'stellarPassesSolanaRwa',
    lane: 'Market',
  },
  {
    id: 'x402-base-payments-registered-agents',
    date: '2026-12-26',
    source: 'Agentic Finance Graph',
    title: 'x402 count finds 175,454 Base payments in 24 hours, but only 51 paying wallets tied to registered AI agents',
    body: 'Agentic Finance Graph counted 175,454 USDC payments on Base signed the way x402 signs them in the 24 hours to 11:52 UTC on 26 December, 87.3% of a sampled set sent by a known x402 facilitator, yet only 51 of the 8,075 paying wallets belonged to a registered AI agent. Agent payment rails are moving real volume at cents per request, but the count does not prove agents made most of those payments; the article does not name Quant.',
    href: 'x402BasePaymentsRegisteredAgents',
    lane: 'Market',
  },
  {
    id: 'sbi-jym-tokenised-yen-mmf',
    date: '2026-12-26',
    source: 'Tether Zone',
    title: 'SBI plans tokenised yen money market fund JYM in Singapore from 15 January, settled in USDC',
    body: 'SBI Global Asset Management said on 25 December two of its asset managers plan to launch JYM, a tokenised yen money market fund, in Singapore on 15 January 2027, trading around the clock on DigiFT for eligible investors and settling in USDC, with the underlying fund mainly in yen deposits and short-term government and corporate bonds. A yen fund that still settles in dollars shows the gap JPYSC is meant to close — SBI is evaluating JPYSC settlement and DeFi collateral use, neither confirmed; the article does not name Quant.',
    href: 'sbiJymTokenisedYenMmf',
    lane: 'Market',
  },
  {
    id: 'quant-quantmas-clearing-house-onchain-money',
    date: '2026-12-24',
    source: 'Quant',
    title: 'Quantmas final day: Quant is powering The Clearing House On-Chain Money Initiative',
    body: 'Quant closed its 12 Days of Quantmas on 24 December by saving The Clearing House On-Chain Money Initiative for last, saying Quant is powering the network. That puts the September selection back in front of banks: tokenised deposits need a shared network that still connects to the payment rails they already use, with the network due to participating institutions in the first half of 2027.',
    href: 'quantQuantmasClearingHouse',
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
    id: 'sbi-jpysc-ethereum-circulation-2027-01-06',
    when: '2027-01-06',
    where: 'SBI VC Trade / Ethereum',
    title: 'JPYSC opens to external wallets on Ethereum mainnet',
    body: 'SBI Holdings and Startale said on 25 December 2026 that JPYSC, issued by SBI Shinsei Trust Bank and confined to SBI VC Trade accounts since June 2026, will open to external wallets on Ethereum mainnet on 6 January 2027, with no deposit or withdrawal fees and supply of 32.5 billion yen as of 24 December including lending balances. The announcement does not name Quant.',
    href: 'sbiJpyscEthereumCirculation',
    hrefLabel: 'CryptoNews',
  },
  {
    id: 'sbi-jym-tokenised-yen-mmf-2027-01-15',
    when: '2027-01-15',
    where: 'Singapore / DigiFT',
    title: 'JYM tokenised yen money market fund planned to launch in Singapore',
    body: 'SBI Global Asset Management said on 25 December 2026 two of its asset managers plan to launch JYM, a tokenised yen money market fund, in Singapore on 15 January 2027, trading around the clock on DigiFT for eligible investors and settling in USDC, with JPYSC settlement and DeFi collateral use only under evaluation. The announcement does not name Quant.',
    href: 'sbiJymTokenisedYenMmf',
    hrefLabel: 'Tether Zone',
  },
  {
    id: 'coinbase-bitcoin-quantum-migration-2027-01-19',
    when: '2027-01-19',
    where: 'Coinbase',
    title: 'Coinbase targets completion of remaining Bitcoin quantum-protection migrations',
    body: 'Coinbase chief executive Brian Armstrong wrote on 23 December 2026 there is no immediate quantum threat but it is worth moving with urgency to upgrade. Chief security officer Jeff Lunglhofer reported on 21 December that 92% of Bitcoin stored on Coinbase had gained protection through addresses whose public keys had not been disclosed, with remaining Bitcoin wallet migrations due by 19 January 2027 and 76% coverage across all platform assets targeting 85% by the end of February.',
    href: 'coinbaseBitcoinQuantum92',
    hrefLabel: 'CryptoNews',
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
    id: 'india-meity-ai-agent-consultation-deadline',
    when: '2027-01-31',
    where: 'India / MeitY',
    title: 'Comments close on India AI-agent payment liability consultation',
    body: 'India\u2019s Ministry of Electronics and Information Technology opened a consultation on 24 December 2026 on AI agents that can initiate payments, share data and exercise consent for users, asking how responsibility is assigned when an agent exceeds its authority or is manipulated. Comments close on 31 January 2027; the safeguards under discussion include verifiable agent identity, restricted and revocable permissions, action logs and human approval for consequential actions.',
    href: 'indiaMeityAiAgentPaymentLiability',
    hrefLabel: 'Inc42',
  },
  {
    id: 'korea-hangang-phase-two-h1-2027',
    when: '2027-02',
    where: 'South Korea / Bank of Korea',
    title: 'Project Hangang phase two — deposit-token live test at nine banks in February 2027',
    body: 'The Bank of Korea\'s 2027 policy direction, released 27 December 2026, sets February 2027 for Project Hangang\'s follow-up live test: nine banks, up from seven, up to 500,000 participants, five times the first test\'s cap, and wider places to spend bank-issued deposit tokens settled in wholesale central bank digital currency. The plan lays groundwork for commercial use and never mentions stablecoins; it does not name Quant.',
    href: 'bankOfKoreaHangangFebruary2027',
    hrefLabel: 'BSCN',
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
    title: 'DIGIT gilt — issuance expected by Q1 2027, trading on Bloomberg and Tradeweb',
    body: 'HM Treasury said on 21 December 2026 Bloomberg and Tradeweb will facilitate trading in DIGIT, the UK Digital Gilt Instrument, with trades settling on either HSBC Orion or LSEG DSD linked so investors can access it through either, and pricing visible from the day of issuance. Issuance of the short-dated, digitally native gilt is still expected by Q1 2027 inside the Digital Securities Sandbox, outside the main debt management programme; the announcement does not name Quant.',
    href: 'digitBloombergTradewebTrading',
    hrefLabel: 'The MidPoint News',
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
    id: 'robinhood-post-quantum-hardening-q1-2027',
    when: '2027-Q1',
    where: 'Robinhood',
    title: 'Robinhood targets quantum hardening for ECDSA assets by end of Q1 2027',
    body: 'Robinhood said on 22 December 2026 every asset it stores that relies on ECDSA signatures, including Bitcoin and Ether, will be hardened against quantum attacks by the end of Q1 2027 by moving customer funds to addresses whose public keys have not been revealed. It expects 100% of assets on the platform to be quantum resistant by the end of 2027, a forecast that depends on each blockchain upgrading its own cryptography.',
    href: 'robinhoodPostQuantumQ12027',
    hrefLabel: 'CryptoNews',
  },
  {
    id: 'xrp-ledger-post-quantum-vote-q1-2027',
    when: '2027-Q1',
    where: 'XRP Ledger',
    title: 'XRP Ledger Foundation targets post-quantum validator vote by end of Q1 2027',
    body: 'The XRP Ledger Foundation said on 23 December 2026 it plans to present its post-quantum signature proposal to developers and validators for review in the first quarter of 2027, targeting voting by the end of the quarter and transition through 2027, with a migration toolkit for wallet providers, custodians, financial institutions and token issuers. Activation still needs more than 80% of trusted validators for two consecutive weeks, so the vote target is not a go-live date.',
    href: 'xrpLedgerPostQuantumVoteQ12027',
    hrefLabel: 'TradingView',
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
