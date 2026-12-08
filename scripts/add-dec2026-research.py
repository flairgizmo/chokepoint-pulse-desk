#!/usr/bin/env python3
"""Add the December 2026 research round to the QNT Desk site data.
Chapters, papers, sources, glossary, people, patent fixes.
Run from ~/workspace/qnt-desk/site-work/
"""
import json, sys

def load(p):
    with open(p) as f:
        return json.load(f)

def save(p, d):
    with open(p, 'w') as f:
        json.dump(d, f, indent=2, ensure_ascii=False)
        f.write('\n')

# ---------- CHAPTERS ----------
chapters = load('src/data/chapters.json')
by_id = {c['id']: c for c in chapters}

def insert_after(lst, anchor_id, new):
    for i, c in enumerate(lst):
        if c['id'] == anchor_id:
            lst.insert(i + 1, new)
            return
    raise SystemExit(f"anchor {anchor_id} not found")

def insert_at(lst, idx, new):
    lst.insert(idx, new)

NEW_CHAPTERS = [
    {
        "id": "internet-to-value",
        "kicker": "History",
        "title": "From ARPANET to the Fourth Industrial Revolution",
        "page": "vision",
        "body": "The internet did not start as the web. In October 1969 the first host-to-host message travelled from UCLA to Stanford on ARPANET, a packet-switching network built on ideas from Paul Baran at RAND and Donald Davies at the UK National Physical Laboratory. Vint Cerf and Bob Kahn published the internetworking design in 1974; ARPANET switched to TCP/IP on 1 January 1983. Tim Berners-Lee proposed the World Wide Web at CERN in March 1989, and CERN released it free to everyone on 30 April 1993. That internet moved information — words, images, video — instantly and nearly free. What it could not natively move was value. Money still travelled on pre-internet systems: correspondent banking, batch clearing, multi-day settlement. The missing piece was the double-spend problem: information can be copied freely, value must not be spent twice. Bitcoin (2008–09) showed a way to confirm transactions without a central operator, and Chris Larsen named the destination in 2014: an internet of value, where value moves as freely as information. Klaus Schwab and the World Economic Forum framed the next phase as the Fourth Industrial Revolution (2015–16): the fusion of physical, digital and biological technologies — AI, robotics, the internet of things, quantum computing, biotechnology and decentralised consensus. Tokenised financial infrastructure is the financial expression of that pattern: money, securities and settlement rebuilt as programmable, always-on and interoperable, rather than the paper form of the old system digitised. The Fourth Industrial Revolution is Schwab and the WEF's framing, not a settled classification — present it as such.",
    },
    {
        "id": "network-of-networks",
        "kicker": "Thesis",
        "title": "The network of networks, in Verdian's words",
        "page": "vision",
        "body": "Gilbert Verdian's most direct statement of the idea comes from his October 2019 interview with FF News: \u201cThe Overledger Network is the Network of Networks which allows for enterprises to safely host their own gateways to access all blockchains while complying to security and regulatory requirements and having access to new markets through the hyper-connected network.\u201d His historical analogy is the open internet itself: \u201cIt was only when close proprietary internet networks and walled gardens from the likes of Compuserve and AOL were opened, resulted in the internet of today which created the Google's and Amazons of the world. Society operates in open networks to communicate, transact and trade, this should be the same for blockchain.\u201d The 2018 whitepaper makes the same argument as engineering: four layers — transaction, messaging, filtering and ordering, and application — so an application can be written once and use several ledgers, the way TCP/IP sits over physical networks. Verdian's plainer image, from a March 2018 London seminar, is a travel adapter: it does not make electricity, it lets you plug in wherever you land. In a 2024 interview he puts the business case first: \u201cThe need for inter-operability is really business-driven. It's market access.\u201d What the network of networks enables: multi-chain applications written once; tokenisation without lock-in; CBDCs distributed through private-sector APIs, demonstrated in Project Rosalind; programmable money and tokenised deposits, live in GBTD and being built for The Clearing House; synchronised settlement, tested in the Bank of England Synchronisation Lab; and machine payments, through the x402 work and the agentic treasury demo with Capgemini. One distinction matters: TCP/IP is an open public standard. Overledger is commercial software — a gateway operating system run by Quant Network Ltd. The analogy is about the shape of the solution, not the ownership of it.",
    },
    {
        "id": "verdian-story",
        "kicker": "People",
        "title": "Gilbert Verdian — the story so far",
        "page": "vision",
        "body": "Gilbert Verdian was born and raised in Australia and earned his MBA from the University of Technology, Sydney. He has more than twenty years of cybersecurity experience: consultant at EY, security architect at DXC, Chief Security Officer and Deputy Chief Technology Officer at HM Treasury (2009–11), security lead at the UK Ministry of Justice, Director of Cybersecurity at PwC, CISO at eHealth NSW and interim CIO of NSW Ambulance, and CISO of Vocalink from July 2016 to June 2018 — responsible for the security of the UK's payment infrastructure for the Bank of England, covering BACS, Faster Payments, Link and Cheque & Credit. His origin story, in his own words, goes back to 2009, when working at HM Treasury he first came across Satoshi Nakamoto's Bitcoin white paper. In 2015 he established the Blockchain ISO Standard TC307 initiative and is convenor of its interoperability working group. The company was incorporated in London on 28 September 2015 as Remitt Ltd and renamed Quant Network Ltd on 2 June 2017; Quant's own biography dates the founding to 2018, the year of the token sale and product launch — use \u201cincorporated 2015, launched 2018\u201d rather than a single year. Overledger was announced on 7 December 2017; the whitepaper followed in January 2018, authored by Verdian, Colin Paterson, Paolo Tasca and Gaetano Mondelli; the QNT token sale ran March–April 2018 and the unsold tokens were burned on 14 September 2018. The milestones since: Project Rosalind with the BIS and the Bank of England (2023); the UK Regulated Liability Network with R3 (2024); ECB digital-euro pioneer partner (May 2025); QuantNet (September 2025); selection to build GBTD (September 2025) and its first live customer transactions (September 2026); Dentsu Soken in Japan (January 2026); the Bank of England Synchronisation Lab (February 2026); Murex (March 2026); the Fusion rollup on mainnet (June 2026); x402 (July 2026); The Clearing House On-Chain Money Initiative (September 2026); Sibos Miami (September–October 2026). Sources disagree on when Tasca and Paterson joined the company, so no join date is stated here.",
    },
    {
        "id": "dlt-platforms",
        "kicker": "Platforms",
        "title": "The ledgers, compared: Ethereum, Fabric, Canton, Stellar, Besu",
        "page": "technology",
        "body": "There is no single best chain for institutions; banks typically run two or three platforms at once for different jobs. Ethereum is the public, permissionless, proof-of-stake smart-contract network (since the Merge, 15 September 2022): open access, Solidity and the EVM, home to tokenised funds such as BlackRock's BUIDL, with ERC-3643 as the standard for permissioned securities tokens — but public execution and fees do not fit confidential workflows. Hyperledger Fabric is the permissioned ledger of known organisations, with private channels and chaincode in general-purpose languages; its role in financial institutions has declined since 2022–23 as IBM-led consortia closed or reorganised. Canton is the privacy-first network from Digital Asset: transactions happen only between pre-agreed parties, each node sees only its own portion, and a regulator can be added as an observer — the design DTCC chose for its tokenisation service. Stellar is the public payments network with native compliance: every asset is held through a trustline the issuer controls, and issuers can freeze accounts and claw back assets at the protocol level; DTCC scheduled Stellar for the first half of 2027. Hyperledger Besu is not a separate network but an Ethereum execution client (Java, Apache 2.0) that runs public Ethereum or private permissioned deployments — the path for teams that want Ethereum tooling on a private network, used by JPMorgan's Kinexys, Citi, HSBC's tokenised-deposit service and DTCC's own private Besu network. Corda (R3) is the permissioned platform that shares data only with the parties to a transaction. Overledger's claim is to sit above all of them: map the instruction once, settle it on whichever ledger the job needs.",
    },
    {
        "id": "money-kinds",
        "kicker": "Money",
        "title": "Tokenised deposits, stablecoins, CBDCs — who owes what",
        "page": "cbdc",
        "body": "The reliable way to decode any digital money is to start with the issuer — who owes you the money — not the technology. A tokenised deposit is an ordinary bank deposit recorded on a programmable ledger: still a claim on the issuing bank, with the same deposit protections as an ordinary account. What changes is how the money can move — 24/7, instantly, carrying conditions such as pay-on-delivery or escrow. GBTD is the live example: seven UK banks completed the first live customer transactions with tokenised sterling deposits on 24 September 2026. A fiat-backed stablecoin such as USDC or USDT is a claim on a private, usually non-bank issuer, backed by segregated reserves; holders rely on the issuer's reserves and management rather than deposit protection, and issuers can freeze tokens. The BIS argued in 2025 that stablecoins fall short of three tests for sound money — singleness, elasticity and integrity — and the Bank of England has said it would rather banks innovate with tokenised deposits than lose deposits to private stablecoins. A retail CBDC, the UK's proposed digital pound, would be a direct claim on the central bank — digital cash. It does not yet exist: as of July 2026 the Bank and HM Treasury were completing the design phase, with holding limits of £10,000–£20,000 under discussion. A wholesale CBDC is the same idea restricted to banks: tokenised central-bank reserves for interbank settlement, the risk-free anchor that makes delivery-versus-payment and payment-versus-payment final, with no Herstatt risk — the risk, named for a bank that collapsed mid-settlement in 1974, that one leg of a trade settles and the other does not.",
    },
    {
        "id": "rtgs",
        "kicker": "Payments",
        "title": "RTGS and CHAPS — the risk-free anchor",
        "page": "cbdc",
        "body": "RTGS — Real-Time Gross Settlement — means each payment is settled individually, in real time, in full, in central-bank money. Once settled it is final and irrevocable. The Bank of England's RTGS system was introduced in 1996; banks hold accounts at the Bank and settle what they owe each other across them. CHAPS, the UK's high-value payment system, runs on RTGS: about 0.5% of UK payment volumes but about 92% of total sterling payment values. In 2025 CHAPS settled £93.9 trillion, averaging £371.3 billion each working day, with an average payment of £1.8 million. Its core window is 06:00–18:00, Monday to Friday — it does not operate at weekends, one of the practical gaps tokenised settlement is designed to close. Tokenised systems do not replace RTGS; they need to connect to it, so the cash leg of a tokenised trade has the same finality. Quant's programmable-settlement paper makes this explicit: finality stays with the designated settlement rail, and programmable settlement works alongside RTGS rather than replacing it. The US equivalents are Fedwire (the Federal Reserve's RTGS) and CHIPS (The Clearing House's private-sector netting system); the euro area equivalent is T2, which migrated to ISO 20022 in 2023.",
    },
    {
        "id": "agora",
        "kicker": "Central banks",
        "title": "BIS Project Agorá and the unified ledger",
        "page": "cbdc",
        "body": "Project Agorá is the central-bank-led programme testing exactly what Quant, DTCC, The Clearing House and the UK banks are building commercially. Launched by the BIS Innovation Hub on 3 April 2024, it convenes seven central banks — the Federal Reserve Bank of New York, the Bank of England, Banque de France (for the Eurosystem), the Bank of Japan, the Bank of Korea, the Bank of Mexico and the Swiss National Bank — and around forty private firms, coordinated by the Institute of International Finance, to test whether tokenised commercial-bank deposits and tokenised wholesale central-bank money can live and settle together on one shared, programmable ledger. The idea comes from the BIS Annual Economic Report 2023, the \u201cBlueprint for the Future Monetary System\u201d: tokenisation could remove the traditional separation of messaging, reconciliation and settlement. The May 2026 prototype report settled on a two-layer architecture: tokenised commercial-bank deposits on a single shared unifying ledger, and tokenised central-bank reserves on one independent ledger per currency area, so reserves stay under domestic control. On 27 May 2026 the BIS announced the prototype had succeeded and the project was advancing to real-value testing, with the Bank of Canada joining as the eighth central bank. Agorá is not a CBDC takeover and does not replace correspondent banking outright: it preserves the two-tier banking system and re-plumbs the plumbing beneath it. The BIS's wider framing, the \u201cFinternet\u201d, extends the same idea to a whole financial system built on unified ledgers.",
    },
    {
        "id": "iso20022",
        "kicker": "Standards",
        "title": "ISO 20022 — the language of financial messages",
        "page": "standards",
        "body": "ISO 20022 is the international standard for the electronic messages financial institutions exchange — payment instructions, status reports, account statements, securities and FX confirmations. First published in 2004 (as UNIFI), it is published by ISO and maintained by SWIFT as the registration authority. It is not a single format but three things working together: a central data dictionary of reusable business components with agreed definitions, a catalogue of message definitions assembled from those components, and a syntax for putting messages on the wire — almost always XML. Because every message draws from the same dictionary, a given concept means the same thing whether it appears in a payment, a securities settlement or an FX confirmation. It replaced SWIFT MT messages, designed in the 1970s with strict character limits and unstructured free-text fields: an MT103 allows only 35 characters for an address. ISO 20022 messages carry structured fields for debtor and creditor identification, purpose codes, Legal Entity Identifiers and detailed remittance information that can link payments directly to invoices — better sanctions screening, faster reconciliation, higher straight-through processing. The names are readable once you know them: pacs.008 is a financial-institution credit transfer, pain.001 a customer credit-transfer initiation, camt.052 and camt.053 account reporting. The migration is now done in the places that matter: the Bank of England moved CHAPS to ISO 20022 in June 2023, TARGET2 in 2023, Fedwire began in 2024, and SWIFT ended its MT/MX coexistence period on 22 November 2025. A corporate paying a supplier abroad is the use case: under MT the remittance detail was a short free-text field a human had to read; under ISO 20022 the invoice number, LEI, purpose code and structured address travel as separate machine-readable fields.",
    },
    {
        "id": "clearing-houses",
        "kicker": "Infrastructure",
        "title": "Clearing houses — and why they matter",
        "page": "markets",
        "body": "A clearing house sits between a trade being agreed and it being finally settled, and does five jobs. Trade capture and matching: verifying both sides agree. Novation: the original buyer–seller contract is replaced by two contracts, one between the buyer and the clearing house and one between the seller and the clearing house — the clearing house becomes, in the BIS's words, \u201cthe buyer to every seller and the seller to every buyer\u201d. Netting: instead of settling every trade, each member's net obligation is calculated — if a firm bought 1,000 shares and sold 800 of the same stock, it nets to 200. Margining: members post initial margin upfront and variation margin daily as positions are marked to market. Settlement and default management: if a member defaults, losses are absorbed in a set order — the defaulter's margin first, then its default-fund contribution, then the clearing house's own capital, then surviving members' contributions. Clearing is the calculation; settlement is the final transfer. The contrast case is Lehman Brothers in September 2008: about $35 trillion in derivatives and over $600 billion in trades were frozen overnight, while CCP-cleared trades settled cleanly. The largest clearing houses are regulated as Systemically Important Financial Market Utilities under the Principles for Financial Market Infrastructures. The main ones: DTCC in the US (NSCC for equities, FICC for fixed income, DTC for custody — $3.7 quadrillion processed in 2024); LCH in London (SwapClear cleared a record $1,941 trillion notional in 2025); CME Clearing in the US; and The Clearing House, which is not a securities clearing house at all but a bank-owned payments company founded in 1853, operating CHIPS (about $2 trillion a day) and the RTP real-time payments network (launched November 2017). On 24 September 2026 The Clearing House selected Quant to provide the interoperability, orchestration and transaction-management layer for its On-Chain Money Initiative — a network to clear and settle tokenised deposits, connecting to RTP and CHIPS, due in the first half of 2027. DTCC's own tokenisation service went live in October 2026: a security held at DTC can be minted as a token, with 20 participants and 34 securities at launch, on the Canton Network and DTCC's private Besu network, under a three-year SEC no-action pilot. The honest framing: atomic settlement on a shared ledger can remove the settlement gap that creates counterparty risk. It does not automatically replace netting, margin, the default waterfall or the legal certainty of a regulated clearing house. The near-term picture, as DTCC and The Clearing House both show, is hybrid: existing clearing and settlement institutions operating tokenised rails, with interoperability layers connecting them.",
    },
    {
        "id": "securities-settlement",
        "kicker": "Infrastructure",
        "title": "Securities settlement — CSDs, Euroclear, Clearstream",
        "page": "markets",
        "body": "A Central Securities Depository is where securities are registered, safekept and delivered against payment. Securities exist as electronic book entries, not paper certificates. The CSD is the single source of truth for who owns what, processes corporate actions such as coupons, dividends and redemptions, and ensures delivery versus payment: you only get the security if the payment clears, and vice versa. A CSD is distinct from a CCP, which guarantees trades, and from an exchange, which matches buyers and sellers. In the US, DTC is the central securities depository and holds more than $114 trillion in assets under custody; its tokenisation service keeps the securities in custody and issues tokens representing entitlements to them, rather than moving the underlying securities. Euroclear, founded in Brussels in 1968 to settle Eurobonds, is Europe's largest post-trade provider and one of two International Central Securities Depositories; its group includes Euroclear Bank and national CSDs including CREST in the UK, which looks after an average of £5 trillion in assets. In the first nine months of 2025 the Euroclear group processed 267 million transactions and reported assets under custody above €41 trillion. Clearstream, the other ICSD, based in Luxembourg and owned by Deutsche Börse, holds around €19–21 trillion in custody across about 60 markets; a standing link between Euroclear and Clearstream — \u201cthe Bridge\u201d — lets a bond bought through one settle against a seller in the other. Settlement runs in four steps: the trade is agreed; it is sent to clearing; on settlement date the CSD moves the security by book entry at the same time as the cash moves; then the CSD handles the security's life. A cross-border bond trade is the use case: a UK asset manager buys a euro-denominated bond from a German bank, the bond is held at Euroclear or Clearstream, the cash leg settles in central-bank money, and delivery versus payment means neither side is exposed to the other failing mid-settlement. Tokenisation aims to do the same thing, but with the security and the cash as tokens on programmable ledgers, settling atomically and outside business hours — and in December 2026 Clearstream and Euroclear announced a joint European DLT network for tokenised Eurobonds, first phase 2028.",
    },
    {
        "id": "murex",
        "kicker": "Vendor",
        "title": "Murex — tokenised deposits inside MX.3",
        "page": "programmes",
        "body": "Murex is a French financial-software company, founded in Paris in 1986 by Laurent Néel and Salim Eddé, and still private — so no settled revenue figure is quoted here. It has more than 3,400 employees in about 20 locations. Its platform, MX.3, is the system a capital-markets bank or asset manager runs its trading book on: pricing and booking trades, measuring risk, managing treasury and collateral, and processing what happens after a trade. More than 60,000 people use MX.3 every day in 65 countries. On 25 March 2026 Murex and Quant announced a strategic partnership to embed Quant's programmable-money infrastructure into MX.3, so banks can issue, settle and manage tokenised deposits and digital bonds inside systems already operational, without building parallel infrastructure. The integration is built on Quant Flow and Overledger and is said to provide five things: universal interoperability across public and private blockchains; operational integration inside MX.3's existing workflows for trading, risk, position-keeping and reporting; programmable logic for automated corporate actions and conditional payments; regulatory-ready audit trails, privacy controls and KYC checks; and custody-agnostic interfaces for multiple custodians and wallet providers. Gilbert Verdian, on the announcement: \u201cThe next generation of capital markets infrastructure will not replace what works. It will make what works programmable.\u201d At Sibos 2026 in Miami the two firms demonstrated programmable settlement on the Discover Stage: a USD repo — a short-term loan secured against securities — against a tokenised US Treasury, with the cash leg in tokenised deposits, booked and operated entirely from MX.3. The first run took the repo from booking through to next-day recall; the second run was rejected mid-execution and rolled back in full, with no state change on any ledger, account or inventory. A joint white paper, published 23 September 2026, sets out synchronised delivery versus payment for tokenised assets inside the platform banks already run. A conference demonstration is not live operation: the announcement gives no go-live dates, licensing terms or first adopting clients. Do not present it as a production deployment.",
    },
    {
        "id": "capgemini",
        "kicker": "Vendor",
        "title": "Capgemini — the delivery half of tokenised deposits",
        "page": "programmes",
        "body": "Capgemini SE is a French-headquartered global business and technology transformation partner, founded in Grenoble in 1967. In 2025 it reported group revenue of €22,465 million, 423,400 employees worldwide and a presence in more than 50 countries; financial services is 22% of its revenue. Banks do not buy infrastructure alone — they buy delivery: architecture choice, integration, migration, testing and run. That is the role Quant's own summary assigns to Capgemini. In July 2026 Quant and Capgemini co-authored \u201cReimagining payment architecture for tokenised deposits and DLT-based funds transfer\u201d: Quant provides the orchestration and connectivity that make tokenised deposits work in production, proven as the infrastructure behind Great British Tokenised Deposits; Capgemini provides the integration capability, architecture strategy and delivery experience to embed it across a bank's existing estate. At Sibos 2026 in Miami the two firms jointly demonstrated agentic-AI treasury: an AI agent detecting a treasury liquidity shortfall — fixing a small one on its own, and recommending a funding action and waiting for human approval on a large one, before Quant moves the money using tokenised deposits. Capgemini's own Sibos page describes the solution as \u201cDeveloped in partnership with Quant Network\u201d. No press release was found announcing a formal Capgemini–Quant corporate partnership, joint venture, reseller agreement or investment, and this desk does not describe Capgemini as a Quant partner in the corporate sense. The accurate phrasing is: Quant and Capgemini co-authored a paper on tokenised-deposit payment architecture and jointly demonstrated an agentic-AI treasury solution at Sibos 2026.",
    },
    {
        "id": "partnerships",
        "kicker": "Index",
        "title": "Every Quant partnership — and what each one actually is",
        "page": "programmes",
        "body": "Partnership is the most inflated word in this industry, so this index classifies every item. Formal partnerships: AllianceBlock, Crowdz and AUCloud (2018); AX Trading and SIA (2019); SIMBA Chain and Constellation (2019); LACChain with the Inter-American Development Bank (2021); LCX and Unizen (2021); UST (2022); Dentsu Soken and Murex (2026); Oracle, whose Blockchain Platform certified the Overledger Gateway in December 2021; and AWS, which gave Quant Technology Partner status in the AWS Partner Network in 2019. Technology vendor or selected provider — Quant chosen to supply technology to a programme run by others, not a joint venture: Project Rosalind for the BIS Innovation Hub London Centre and the Bank of England (2023); the UK Regulated Liability Network with R3 (2024); Great British Tokenised Deposits for UK Finance (selected September 2025; first live customer transactions September 2026); and The Clearing House On-Chain Money Initiative (September 2026). Programme selection and testing roles: the European Central Bank's digital-euro pioneer programme (May 2025) and the Bank of England Synchronisation Lab (February 2026) — participation is experimentation, not endorsement or adoption. Memberships, not commercial partnerships: ISO/TC 307 standards leadership, founding member of the Digital Pound Foundation and of INATBA, Company Guarantor of Pay.UK, and Hyperledger member. Collaborations that are not formal partnerships: the Capgemini joint paper and Sibos demo, and the Sibos event itself. Rumours left out because they could not be verified: a direct Bank of Japan partnership (only Dentsu Soken, whose StreamR system is BOJ-NET compatible, is verified); DCJPY and DeCurret; Nvidia; Binance Chain; HCL white-label claims; and Visa, Mastercard, HSBC, Barclays and others as direct Quant partners — in the primary record they are participants in UK Finance programmes or members of bodies Quant belongs to, not bilateral partners. The banks in RLN and GBTD are programme participants on a Quant-built platform, not Quant partners. And a warning that applies to every item above: no announcement says participating banks hold, buy or use the QNT token.",
    },
]

# extend the patents chapter (fix the 2024 grant date + full family list)
pat = by_id['patents']
pat['body'] = "Three patent families protect the architecture, with grants in the US, Europe, Japan and China (Quant, Fusion mainnet, June 2026). Family 1 — Blockchain communications and ordering — keeps one agreed record of the order in which transactions happened across different blockchains, with verification checkpoints written back onto the chains so the record can be audited and replayed if a chain forks. Its inventors are Gilbert Verdian, Colin Paterson, Gaetano Mondelli and Paolo Tasca — the same four authors of the 2018 Overledger whitepaper. Granted: JP7273053B2 (May 2023), US11842335B2 (6 February 2024), EP3493141B1 (24 July 2024), JP7657255B2, US12614167B2 (28 April 2026) and CN111433803B; EP4390821A3 and CN118967246A are pending. It is useful wherever the sequence of events across separate ledgers must be provable — which payment arrived first, audit trails for regulators, ordering in multi-ledger settlement — and its value may be under-recognised precisely because it is plumbing: every cross-ledger settlement quietly depends on ordering. Family 2 — Secure multi distributed ledger system — executes instructions across ledgers: an instruction posted on one ledger is verified and executed, with verification published back onto a ledger. Inventors Verdian, Luke Riley, Martin Hargreaves and Peter Marirosans. Granted: US12695634B2 (28 July 2026) and a Japanese grant reported in January 2026 protecting Fusion's rollup technology — the full Japanese grant number was not verified in the public record. Family 1 proves what happened and in what order; Family 2 proves an instruction was carried out correctly across ledgers. Family 3 — an API server for DLT interoperability, where a single API request triggers requests to multiple distributed ledgers — is described by Quant (February 2026) but no patent number was verified, so it is recorded descriptively with no number claimed. TrustTag (GB application 1621807.5, filed December 2016) is filed, not confirmed granted — do not call it a granted patent. The social-media figure of \u201c9 granted, 7 pending\u201d is unverified and is not used here. Patents are claims, not deployments."

# apply insertions (in reverse order of index to keep positions stable)
# vision: internet-to-value first, then network-of-networks + verdian-story after thesis
chapters.insert(0, NEW_CHAPTERS[0])
idx = next(i for i, c in enumerate(chapters) if c['id'] == 'thesis')
chapters.insert(idx + 1, NEW_CHAPTERS[1])
chapters.insert(idx + 2, NEW_CHAPTERS[2])
# technology: dlt-platforms after hyperledger
insert_after(chapters, 'hyperledger', NEW_CHAPTERS[3])
# cbdc: money-kinds + rtgs after liability; agora after ecb
insert_after(chapters, 'liability', NEW_CHAPTERS[5])
insert_after(chapters, 'liability', NEW_CHAPTERS[4])
insert_after(chapters, 'ecb', NEW_CHAPTERS[6])
# standards: iso20022 after iso
insert_after(chapters, 'iso', NEW_CHAPTERS[7])
# markets: append clearing-houses + securities-settlement
chapters.append(NEW_CHAPTERS[8])
chapters.append(NEW_CHAPTERS[9])
# programmes: murex + capgemini after dentsu; partnerships at end
insert_after(chapters, 'dentsu', NEW_CHAPTERS[11])
insert_after(chapters, 'dentsu', NEW_CHAPTERS[10])
chapters.append(NEW_CHAPTERS[12])

save('src/data/chapters.json', chapters)
print("chapters:", len(chapters))

# ---------- PAPERS ----------
papers = load('src/data/library.json')
existing = {p['id'] for p in papers}
NEW_PAPERS = [
    {"id": "tch-quant", "title": "The Clearing House partners with Quant on the On-Chain Money Initiative", "year": "2026", "venue": "Quant press release", "kind": "primary", "hrefKey": "tchQuant", "authors": ["Quant Network"], "lede": "The Clearing House selects Quant for the interoperability, orchestration and transaction-management layer of its tokenised-deposit network; available to participating institutions in H1 2027."},
    {"id": "capgemini-quant", "title": "Reimagining payment architecture for tokenised deposits and DLT-based funds transfer", "year": "2026", "venue": "Quant × Capgemini", "kind": "primary", "hrefKey": "capgeminiQuant", "authors": ["Quant Network", "Capgemini"], "lede": "Joint paper: Quant's orchestration plus Capgemini's integration and delivery, embedding tokenised deposits across a bank's existing estate."},
    {"id": "dentsu-quant", "title": "Quant and Dentsu Soken partner on tokenised deposits in Japan", "year": "2026", "venue": "Quant press release", "kind": "primary", "hrefKey": "dentsuQuant", "authors": ["Quant Network"], "lede": "Strategic partnership for tokenised deposits, institutional stablecoins and programmable settlement in Japan; Dentsu Soken's StreamR is BOJ-NET compatible."},
    {"id": "quantnet", "title": "QuantNet — the world's first programmable settlement network", "year": "2025", "venue": "Quant", "kind": "primary", "hrefKey": "quantnetLaunch", "authors": ["Quant Network"], "lede": "Unified orchestration layer connecting tokenised money rails, tokenised asset platforms and traditional systems; DvP, PvP, atomic settlement and rollback."},
    {"id": "fusion-mainnet", "title": "Fusion rollup live on mainnet", "year": "2026", "venue": "Quant", "kind": "primary", "hrefKey": "fusionMainnet", "authors": ["Quant Network"], "lede": "Multi-ledger rollup live on mainnet, connected to 74 networks; architecture protected by three patent families with grants in the US, Europe and Japan."},
    {"id": "dtcc-tokenization", "title": "DTCC Tokenization Service goes live", "year": "2026", "venue": "DTCC", "kind": "primary", "hrefKey": "dtccTokenization", "authors": ["DTCC"], "lede": "DTC-held securities minted as tokens; 20 participants and 34 securities at launch, on Canton and DTCC's private Besu network, Stellar to follow."},
    {"id": "bis-agora", "title": "Project Agorá — tokenised deposits and central-bank money on a shared ledger", "year": "2024", "venue": "BIS Innovation Hub", "kind": "primary", "hrefKey": "bisAgora", "authors": ["BIS"], "lede": "Seven central banks and around forty firms testing a unified ledger; prototype succeeded May 2026, Bank of Canada joining as the eighth central bank."},
    {"id": "ecb-pioneer", "title": "Quant selected as pioneer partner, ECB digital euro project", "year": "2025", "venue": "ECB / Quant", "kind": "primary", "hrefKey": "ecbPioneer", "authors": ["Quant Network"], "lede": "Innovation-platform testing role for programmable payments and conditional payments; participation is not a production decision."},
    {"id": "verdian-ffnews", "title": "Fintech Connects with Gilbert Verdian", "year": "2019", "venue": "FF News", "kind": "primary", "hrefKey": "verdianFfnews", "authors": ["Gilbert Verdian"], "lede": "The 'network of networks' interview: open networks, the operating-system claim, and why interoperability is market access."},
    {"id": "patent-ep", "title": "Blockchain communications and ordering (EP3493141B1)", "year": "2024", "venue": "Google Patents", "kind": "primary", "hrefKey": "patentEp", "authors": ["Gilbert Verdian", "Colin Paterson", "Gaetano Mondelli", "Paolo Tasca"], "lede": "European grant in the ordering family; the inventors are the four authors of the 2018 Overledger whitepaper."},
    {"id": "patent-us-multi", "title": "Secure multi distributed ledger system (US12695634B2)", "year": "2026", "venue": "Google Patents", "kind": "primary", "hrefKey": "patentUsMulti", "authors": ["Gilbert Verdian", "Luke Riley", "Martin Hargreaves", "Peter Marirosans"], "lede": "US grant in the execution family; the Fusion rollup claim, with a Japanese grant reported in January 2026."},
]
for p in NEW_PAPERS:
    if p['id'] not in existing:
        papers.append(p)
    else:
        print("paper already exists, skipped:", p['id'])
# fix patent-us year (verified grant: 6 Feb 2024, not 2023)
for p in papers:
    if p['id'] == 'patent-us' and p['year'] == '2023':
        p['year'] = '2024'
        print("fixed patent-us year 2023 -> 2024")
save('src/data/library.json', papers)
print("papers:", len(papers))

# ---------- SOURCES ----------
sources = load('src/data/sources.json')
NEW_SOURCES = {
    "tchQuant": "https://quant.network/press-releases/the-clearing-house-partners-with-quant-to-advance-the-on-chain-money-initiative/",
    "capgeminiQuant": "https://quant.network/perspectives/reimagining-payment-architecture-for-tokenised-deposits-and-dlt-based-funds-transfer/",
    "dentsuQuant": "https://quant.network/press-releases/quant-and-dentsu-soken-partner-to-support-japans-adoption-of-tokenised-deposits/",
    "quantnetLaunch": "https://quant.network/news/quant-launches-quantnet-the-worlds-first-programmable-settlement-network-revolutionising-banking-infrastructure/",
    "fusionMainnet": "https://quant.network/news/a-new-category-of-infrastructure-the-fusion-rollup-is-live-on-mainnet/",
    "dtccTokenization": "https://unchainedcrypto.com/dtcc-turns-on-its-tokenized-securities-service-for-20-clients-meeting-its-october-target/",
    "bisAgora": "https://flow.db.com/Topics/cash-management/project-agora-and-cross-border-payments",
    "ecbPioneer": "https://quant.network/news/quant-selected-as-a-pioneer-partner-in-the-european-central-banks-digital-euro-project/",
    "verdianFfnews": "https://ffnews.com/news/fintech-connects-with-gilbert-verdian-ceo-and-founder-quant-network",
    "patentEp": "https://patents.google.com/patent/EP3493141A1",
    "patentUsMulti": "https://patents.google.com/patent/US12695634B2",
}
for k, v in NEW_SOURCES.items():
    if k in sources:
        print("source already exists, skipped:", k)
    else:
        sources[k] = v
save('src/data/sources.json', sources)
print("sources:", len(sources))

# ---------- GLOSSARY ----------
g = open('src/data/glossary.ts').read()
NEW_TERMS = [
    ("  { id: 'ccp', letter: 'C', term: 'Central counterparty (CCP)', body: 'A clearing house that becomes the buyer to every seller and the seller to every buyer (novation). DTCC\\'s NSCC/FICC and LCH are CCPs. The Clearing House is not one — it runs payment networks.' },",
     "ccp"),
    ("  { id: 'clearing-house', letter: 'C', term: 'Clearing house', body: 'Sits between trade and settlement: matching, novation, netting, margin, default management. Clearing is the calculation; settlement is the final transfer.' },",
     "clearing-house"),
    ("  { id: 'csd', letter: 'C', term: 'CSD', body: 'Central Securities Depository — the single source of truth for who owns a security, by book entry; handles corporate actions and delivery versus payment. DTC (US), Euroclear and Clearstream (Europe).' },",
     "csd"),
    ("  { id: 'chips', letter: 'C', term: 'CHIPS', body: 'Clearing House Interbank Payments System — The Clearing House\\'s private-sector US-dollar network, about $2 trillion a day, multilateral netting. The private counterpart to Fedwire.' },",
     "chips"),
    ("  { id: 'rtp', letter: 'R', term: 'RTP network', body: 'The Clearing House\\'s real-time payments network (launched November 2017): settles individually and irrevocably within seconds, 24/7/365. Quant\\'s On-Chain Money work connects to RTP and CHIPS.' },",
     "rtp"),
    ("  { id: 'murex', letter: 'M', term: 'Murex', body: 'French capital-markets software firm (founded 1986, Paris). MX.3 is its trading, risk and post-trade platform: 60,000+ daily users, 65 countries. Strategic partnership with Quant, 25 March 2026.' },",
     "murex"),
    ("  { id: 'capgemini', letter: 'C', term: 'Capgemini', body: 'French global technology and transformation partner (founded 1967). Co-authored the tokenised-deposit payment-architecture paper with Quant and jointly demonstrated agentic-AI treasury at Sibos 2026. Not a formal corporate partnership.' },",
     "capgemini"),
    ("  { id: 'rtgs', letter: 'R', term: 'RTGS', body: 'Real-Time Gross Settlement — each payment settled individually, in full, in central-bank money, final. Bank of England RTGS since 1996; CHAPS runs on it.' },",
     "rtgs"),
    ("  { id: 'iso20022', letter: 'I', term: 'ISO 20022', body: 'The standard for financial messages (dictionary, message definitions, syntax). CHAPS migrated June 2023; SWIFT ended MT/MX coexistence 22 November 2025.' },",
     "iso20022"),
    ("  { id: 'agora', letter: 'A', term: 'Project Agorá', body: 'BIS Innovation Hub project (launched April 2024): seven central banks and around forty firms testing tokenised commercial-bank deposits and tokenised central-bank money on a shared programmable ledger. Prototype succeeded May 2026.' },",
     "agora"),
]
added = 0
for line, tid in NEW_TERMS:
    if f"id: '{tid}'" in g:
        print("glossary term exists, skipped:", tid)
        continue
    # insert before the closing "];" of the GLOSSARY array
    idx = g.rindex("];")
    g = g[:idx] + line + "\n" + g[idx:]
    added += 1
# fix fusion glossary line (Japanese patent now verified granted)
g = g.replace("A 2026 Japanese patent is claimed against the multi-DLT token method.",
              "A Japanese patent granted in January 2026 protects the multi-DLT token method.")
open('src/data/glossary.ts', 'w').write(g)
print("glossary terms added:", added)

# ---------- PEOPLE: Verdian bio ----------
p = 'src/data/people.ts'
s = open(p).read()
old_bio = "Left the CISO chair at Vocalink — Mastercard’s UK payments infrastructure — to build a gateway OS instead of another chain. Two decades securing government and bank rails; the person who put blockchain on the ISO agenda. CISO of the Year in 2017. Left that chair in May 2018. ISO/TC 307 is that refusal written as a standard. Quant is that refusal written as a company."
new_bio = old_bio + " First came across the Bitcoin white paper in 2009 while at HM Treasury. The company was incorporated as Remitt Ltd in September 2015 and renamed Quant Network in June 2017; Quant's own bio dates the founding to 2018, the token and product launch year."
assert old_bio in s
s = s.replace(old_bio, new_bio)
open(p, 'w').write(s)
print("verdian bio extended")
print("ALL DONE")
