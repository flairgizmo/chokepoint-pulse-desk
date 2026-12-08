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
    id: 'sec-broker-custody',
    date: '2026-12-08',
    source: 'SEC',
    title: 'SEC proposes broker-dealers hold crypto for customers',
    body: 'The SEC proposed amendments to its broker-dealer financial responsibility rules that would let one registered broker-dealer hold a customer’s traditional securities, tokenised securities and non-security crypto assets — with a 2% haircut for GENIUS Act payment stablecoins and a proposed Rule 15c3-6 for possession and control. A proposal, not a final rule: 60 days of public comment follow Federal Register publication.',
    href: 'secBrokerCustody',
    lane: 'Official',
  },
  {
    id: 'bitcoin-post-quantum',
    date: '2026-12-07',
    source: 'The Block',
    title: 'Bitcoin developers publish post-quantum upgrade design',
    body: 'Bitcoin developers published a design for a new post-quantum output type built around the SHRINCS hash-based signature scheme, with the P-521 curve as an option to ease adoption. The Bitcoin Security Consortium, including BlackRock, Fidelity Digital Assets, Coinbase and Strategy, pledged support the same day.',
    href: 'bitcoinPostQuantum',
    lane: 'Landscape',
  },
  {
    id: 'chainalysis-gen-labs',
    date: '2026-12-07',
    source: 'CoinDesk',
    title: 'Chainalysis acquires AI-agent payments startup Gen Labs in reported $100m deal',
    body: 'Chainalysis acquired Gen Labs, a startup building crypto payment infrastructure for AI agents, in an all-stock deal reported at about $100 million. More than 30 Gen Labs staff join Chainalysis, with its three founders taking chief strategy, technology and product roles.',
    href: 'chainalysisGenLabs',
    lane: 'Landscape',
  },
  {
    id: 'ice-usdc-margin',
    date: '2026-12-07',
    source: 'CoinDesk',
    title: 'NYSE owner ICE turns to Circle’s USDC for futures collateral',
    body: 'ICE Futures U.S. filed with the CFTC on 6 December to let firms accept USDC as customer margin for crypto futures, effective 21 December unless the CFTC blocks it. A 2% haircut applies; the stablecoin must keep meeting the CFTC payment-stablecoin definition or the GENIUS Act.',
    href: 'iceUsdcCoindesk',
    lane: 'Landscape',
  },
  {
    id: 'dtcc-broadridge-vote',
    date: '2026-12-07',
    source: 'DTCC',
    title: 'DTCC and Broadridge to put proxy voting onchain for tokenised equities',
    body: 'DTCC and Broadridge announced on 7 December they will build on-chain proxy voting for equities tokenised through the DTCC Tokenization Service, targeting launch in the first half of 2027 pending regulatory review. Shareholders keep the same rights, via ProxyVote and ProxyEdge.',
    href: 'dtccBroadridge',
    lane: 'Landscape',
  },
  {
    id: 'clearstream-euroclear-network',
    date: '2026-12-07',
    source: 'The TRADE',
    title: 'Clearstream and Euroclear to build a joint European digital assets network',
    body: 'Europe’s two international central securities depositories announced on 7 December they will jointly develop a DLT network for digitally native and tokenised assets. Tokenised Eurobonds — a market the pair put at more than €16 trillion — are the first use case; the first phase is targeted for 2028, subject to approvals.',
    href: 'clearstreamEuroclear',
    lane: 'Landscape',
  },
  {
    id: 'lloyds-wallet',
    date: '2026-12-07',
    source: 'PYMNTS',
    title: 'Lloyds launches a private digital asset wallet for tokenised deposits',
    body: 'Lloyds announced on 7 December the first private digital asset wallet from a UK bank on a public blockchain. Corporate and institutional clients can move deposits into the wallet as tokenised deposits and use them to buy and sell tokenised money market funds. A select group gets access first.',
    href: 'lloydsWallet',
    lane: 'Landscape',
  },
  {
    id: 'fca-boe-roadmap',
    date: '2026-12-07',
    source: 'Bank of England / FCA',
    title: 'FCA and Bank of England set out 18 initiatives to tokenise UK wholesale markets',
    body: 'The FCA and the Bank of England published a tokenisation roadmap on 7 December: 18 initiatives, including a permanent regime for issuing and settling tokenised securities, settlement in central bank money in 2028, and the UK’s first digital gilt in Q1 2027. The roadmap does not name Quant.',
    href: 'fcaBoeRoadmap',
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
