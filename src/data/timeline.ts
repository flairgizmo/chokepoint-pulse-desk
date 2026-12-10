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
    id: 'sec-selway-tokenisation-priorities',
    date: '2026-12-09',
    source: 'The Block',
    title: 'SEC trading chief sets out five tokenisation priorities',
    body: 'Jamie Selway, director of the SEC\'s Division of Trading and Markets, said on 9 December the division will develop recommendations for a framework separating self-custodial wallet functions from brokerage activity, first of five tokenisation priorities for the next two years. The others cover Regulation ATS and the exchange definition, secondary trading under proposed Regulation Crypto Assets, rule changes for registrants, and keeping core technology outside the regulatory perimeter.',
    href: 'secSelwayPriorities',
    lane: 'Official',
  },
  {
    id: 'nyse-tokenised-securities-platform',
    date: '2026-12-09',
    source: 'ICE',
    title: 'NYSE to build 24/7 platform for tokenised securities trading and settlement',
    body: 'The New York Stock Exchange announced on 9 December it is developing a platform for 24/7 trading and on-chain settlement of US-listed stocks and ETFs, with multi-chain settlement, stablecoin funding and fractional shares, pending regulatory approval. ICE is also working with BNY and Citi to bring tokenised deposits to its clearinghouses for margin and collateral outside banking hours.',
    href: 'nyseTokenisedPlatformIce',
    lane: 'Landscape',
  },
  {
    id: 'broadridge-tokenised-shares',
    date: '2026-12-08',
    source: 'CoinDesk',
    title: 'Broadridge tokenises its own shares in a first for US large-caps',
    body: 'Broadridge said on 8 December it has tokenised its own common stock in a pilot for eligible employees, calling itself the first S&P 500 company to do so. Its own transfer agency minted the tokens, each representing a registered share with voting and dividend rights, and the programme is planned to extend to all registered shareholders.',
    href: 'broadridgeTokenisedShares',
    lane: 'Landscape',
  },
  {
    id: 'cboe-ondo-tokenised-stocks',
    date: '2026-12-09',
    source: 'Bitcoinist',
    title: 'Cboe and Ondo to explore tokenised stocks and a US trading venue',
    body: 'Cboe Global Markets and Ondo Finance signed a memorandum of understanding on 9 December to explore tokenised stocks and ETFs, including international distribution and a possible US trading venue. No products, fees or launch date were announced.',
    href: 'cboeOndoBitcoinist',
    lane: 'Landscape',
  },
  {
    id: 'qivalis-eurqi',
    date: '2026-12-08',
    source: 'Cointelegraph',
    title: '37 European banks begin issuing euro stablecoin EURqi on Ethereum',
    body: 'Qivalis, jointly owned by 37 European banks, began issuing its euro stablecoin EURqi on Ethereum on 8 December, initially to selected partners. Public listings are planned for early 2027, after the Dutch central bank authorised Qivalis as an electronic money institution in October.',
    href: 'qivalisEurqiCointelegraph',
    lane: 'Landscape',
  },
  {
    id: 'circle-usdc-eurc-sandbox',
    date: '2026-12-08',
    source: 'Circle',
    title: 'Bank of England and FCA clear USDC and EURC for sandbox securities settlement',
    body: 'Circle said on 8 December the Bank of England and the FCA have approved USDC and EURC as settlement assets for participants in the UK\'s Digital Securities Sandbox, with approvals granted case by case. Sandbox firms can now apply to settle tokenised securities trades in the two stablecoins, giving tokenised markets a regulated cash leg while settlement in central bank money is targeted for 2028.',
    href: 'circleUsdcEurcSandbox',
    lane: 'Landscape',
  },
  {
    id: 'openzeppelin-bitmine-tokenisation',
    date: '2026-12-07',
    source: 'OpenZeppelin',
    title: 'OpenZeppelin and Bitmine to build open-source tokenisation tools on Ethereum',
    body: 'OpenZeppelin, now part of S&P Global, and Bitmine Immersion Technologies announced on 7 December they will build open-source institutional tokenisation solutions on Ethereum, starting with tokenised deposits and tokenised money market funds. Institutions run the tools under their own governance and custody, on mainnet or a layer 2, with core banking systems remaining the system of record.',
    href: 'openzeppelinBitmine',
    lane: 'Landscape',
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
    id: 'digit-gilt',
    when: '2027-Q1',
    where: 'United Kingdom',
    title: 'DIGIT gilt — wholesale digital markets',
    body: 'Economic Secretary’s 8 September 2026 speech at UK Finance: DIGIT gilt in Q1 2027, wholesale digital markets.',
    href: 'hmtUkfSpeech',
    hrefLabel: 'HMT speech',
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
