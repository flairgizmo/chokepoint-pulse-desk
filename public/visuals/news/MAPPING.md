# News thumbnails — article images (local files)

All images below are local files in this folder (`public/visuals/news/`),
downloaded from the linked article pages. Nothing is hotlinked. Each file is
a JPEG, max 720 px wide, quality ~80 (ffmpeg `-q:v 4` or Pillow q80).

As of 2026-12-12, **every news card uses its article's own image**, except
the ten flagged below (CoinDesk articles whose images are bot-blocked
everywhere, pages with no image at all, and pages whose thumbnail fetch
failed) — those ten use new AI-generated stand-ins, clearly marked, and must be replaced
with the real article image if it ever becomes fetchable (a live-browser
pass over the CoinDesk pages may recover the CoinDesk images).

## Mapped — real article images

| id | article URL | image URL used | local file |
|----|-------------|----------------|------------|
| dtcc-broadridge-vote | https://www.dtcc.com/press-releases/2026/DTCC-and-Broadridge-to-Enable-On-chain-Asset-Servicing-and-Governance | https://files.dtcc.com/images/assets/00478_Broadridge+PR+images_Thumbnail_640x426.jpg/Zz00YWVhOTBlMGYxZWMxMWYxOTA4Yzc2ZGZmNTNkMWIyYg== (og:image) | dtcc-broadridge-vote.jpg (640×426, 21,633 B) |
| clearstream-euroclear-network | https://www.thetradenews.com/clearstream-and-euroclear-partner-to-build-european-digital-assets-network/ | https://www.globalcustodian.com/wp-content/uploads/2024/09/iStock-1617383361-300x200.jpg (first lead img; page has no og:image) | clearstream-euroclear-network.jpg (300×200, 19,430 B) |
| lloyds-wallet | https://www.pymnts.com/news/banking/2026/lloyds-lets-clients-explore-tokenization-via-digital-wallet/ | https://www.pymnts.com/wp-content/uploads/2026/09/Lloyds-Visa-stablecoins-1.jpg (og:image) | lloyds-wallet.jpg (720×432, 26,583 B) |
| fca-boe-roadmap | https://www.bankofengland.co.uk/news/2026/december/fca-and-bank-of-england-set-out-path-to-tranform-uk-wholesale-markets-through-tokenisation | https://www.bankofengland.co.uk/-/media/boe/images/logo/boe-default (og:image) | fca-boe-roadmap.jpg (720×378, 29,141 B) |
| hmt-digit | https://www.gov.uk/government/speeches/economic-secretary-to-the-treasury-speech-at-uk-finance | https://assets.publishing.service.gov.uk/media/6ac623ed35adbc27761df976/EST2026.png (twitter:image — the og:image was generic gov.uk branding, so the speech photo was used instead) | hmt-digit.jpg (720×480, 29,626 B) |
| sibos-miami-note | https://myquantflow.com/event/sibos2026 | https://myquantflow.com/hs-fs/hubfs/Sibos%202026/IFGS%202022-1.png?width=600&height=400&name=IFGS%202022-1.png (first lead img; page has no og:image) | sibos-miami-note.jpg (600×400, 55,207 B) |
| patent-order | https://patents.google.com/patent/US11842335B2/en | https://patentimages.storage.googleapis.com/30/ce/ed/ff6afe93457161/US11842335-20231212-D00000.png (first lead img; page has no og:image) | patent-order.jpg (241×120, 6,341 B) |
| tasca-risk | https://www.frontiersin.org/journals/blockchain/articles/10.3389/fbloc.2020.00039/full | https://www.frontiersin.org/api/ipx/w=1200&f=png&v=5/https://www.frontiersin.org/files/Articles/541026/fbloc-03-00039-HTML/image_m/fbloc-03-00039-g001.jpg (og:image) | tasca-risk.jpg (529×546, 41,249 B) |
| rosalind-concluded | https://www.bis.org/about/bisih/topics/cbdc/rosalind.htm | https://www.bis.org/themes/custom/bis/src/assets/images/meta-default.jpg (og:image) | rosalind-concluded.jpg (720×376, 46,324 B) |
| bitcoin-post-quantum | https://www.tradingview.com/news/the_block:aa9f5062a094b:0-bitcoin-developers-detail-post-quantum-upgrade-as-industry-giants-pledge-support-for-security-efforts/ (The Block story, 7 Dec 2026) | article og:image via the news autopilot run, 2026-12-08 | bitcoin-post-quantum.jpg (720×405, 16,522 B) |
| grayscale-2027-outlook | https://tetherzone.com/2026/12/10/grayscales-2027-outlook-sees-a-role-for-stablecoins-in-ai-payments-and-faster-growth-for-tokenized-securities/ (Tether Zone, 10 Dec 2026, reporting Grayscale's 2027 Digital Asset Outlook) | article og:image via the news autopilot run, 2026-12-11 | grayscale-2027-outlook.jpg (720×444, 39,219 B) |
| http-402 | https://quant.network/news/how-quant-is-connecting-agentic-ai-payments-to-the-banking-system/ | og:image recovered from the Wayback Machine snapshot 20261115164742: https://quant.network/assets/uploads/2026/07/Fusion-x402-Payments-1.png | http-402.jpg (720×527, 27,875 B) |
| mcp-flows | https://quant.network/perspectives/flow-applications-build-once-deploy-everywhere/ | og:image recovered from the Wayback Machine snapshot 20261115164743: https://quant.network/assets/uploads/2026/05/connected-blockchains_image.png | mcp-flows.jpg (720×507, 28,240 B) |
| eu-digital-euro-deal | https://cointelegraph.com/news/eu-council-parliament-reach-deal-digital-euro-rules (Cointelegraph, 10 Dec 2026, EU Council and Parliament reach provisional agreement on the digital euro) | https://s3-images.ctmedia.io/media/article-covers/2026/11/01M74SWF2QW66F7C324VAAGKYJ/hi-european-union-moves-to-regulate-crypto-asset-market2-1.jpg (og:image) | eu-digital-euro-deal.jpg (720×480, 72,697 B) |
| seoul-deposit-token-pilot | https://paytribune.com/news/seoul-deposit-tokens-gift-certificates-bank-of-korea-pilot-2027/ (PayTribune, 7 Dec 2026, Seoul–Bank of Korea deposit-token pilot) | https://paytribune.com/og.png (og:image) | seoul-deposit-token-pilot.jpg (720×378, 18,054 B) |
| three-layer | https://quant.network/perspectives/the-three-layer-digital-money-architecture/ | og:image recovered from the Wayback Machine snapshot 20261115164743: https://quant.network/assets/uploads/2026/04/ThreeLayerDigital_hero.png | three-layer.jpg (720×507, 28,249 B) |
| trusted-node | https://quant.network/perspectives/the-trusted-node-program-whos-processing-your-transaction/ | og:image recovered from the Wayback Machine snapshot 20261115164341 (1280×937 variant): https://quant.network/assets/uploads/2026/10/TrustedNodeProgram_hero-image-1280x937.jpg | trusted-node.jpg (720×527, 66,090 B) |
| boe-lab-not-live | https://quant.network/press-releases/quant-selected-to-participate-in-the-bank-of-englands-synchronisation-lab/ | og:image recovered from the Wayback Machine snapshot 20260214083051: https://quant.network/assets/uploads/2026/02/BoE-Synchronisation-Lab_Hero-Image.png | boe-lab-not-live.jpg (720×505, 22,842 B) |
| ukf-roadmap | https://www.ukfinance.org.uk/news-and-insight/press-release/uk-finance-sets-out-roadmap-accelerate-digital-market-adoption | og:image recovered via the Google Translate proxy of the article page (direct fetch is 403): https://www.ukfinance.org.uk/sites/default/files/2024-03/DMP%20Block.png | ukf-roadmap.jpg (600×300, 32,992 B) |
| ukf-report | https://www.ukfinance.org.uk/policy-and-guidance/reports/building-digital-markets-future | og:image recovered from the Wayback Machine snapshot 20261112105301: https://www.ukfinance.org.uk/sites/default/files/2024-07/gettyimages-1770654774.jpg | ukf-report.jpg (720×405, 56,787 B) |
| rln-to-gbtd | https://www.ukfinance.org.uk/news-and-insight/press-release/uk-finance-announces-live-pilot-phase-deliver-tokenised-sterling | og:image recovered from the Wayback Machine snapshot 20261118142444: https://www.ukfinance.org.uk/sites/default/files/2024-10/GettyImages-2149585752.jpg | rln-to-gbtd.jpg (720×494, 40,944 B) |
| iso-decade | https://www.iso.org/standard/82098.html | No article og:image beyond the generic ISO logo. Used the standard's own cover thumbnail from the Wayback Machine snapshot 20260715124947: https://www.iso.org/modules/iso-jahia-service-module/img/iso-standard-cover-thumbnail.png — presented centred on a navy canvas (720×420) because the source is portrait 200×287. | iso-decade.jpg (720×420, 10,126 B) |
| cboe-ondo-tokenised-stocks | https://bitcoinist.com/ondo-finance-cboe-tokenized-stocks/ | https://bitcoinist.com/wp-content/uploads/2026/12/cboe-ondo-tokenized-stocks-featured.jpg (og:image) | cboe-ondo-tokenised-stocks.jpg (720×405, 54,417 B) |
| sec-selway-tokenisation-priorities | https://www.theblock.co/news/regulation/2026-12-09-sec-framework-for-self-custodial-wallets-453156 | https://www.tbstat.com/cdn-cgi/image/width=1600,height=900,fit=cover,format=jpeg,quality=80/wp/uploads/2026/12/selway-sec.png (og:image, recovered from the Wayback Machine snapshot 20261210131654 — the direct tbstat.com URL works) | sec-selway-tokenisation-priorities.jpg (720×405, 37,180 B) |
| oracle-fabric | https://blogs.oracle.com/blockchain/unveiling-oracle-blockchain-platform-digital-assets-edition-accelerate-innovation-in-finance-and-other-industries | og:image recovered from the Wayback Machine snapshot 20260416214702: https://blogs.oracle.com/blockchain/wp-content/uploads/sites/72/2025/10/Oracle-Blockchain-Platform-Digital-Assets-Edition.png | oracle-fabric.jpg (720×405, 72,627 B) |
| ice-clear-street-nyse-ats | https://www.tradingview.com/news/seekingalpha:e4967b56c094b:0-intercontinental-exchange-chooses-clear-street-as-clearing-broker-for-nyse-digital-ats/ (Seeking Alpha, 10 Dec 2026, ICE picks Clear Street as clearing broker for NYSE Digital ATS) | https://s.tradingview.com/static/images/illustrations/news-story.jpg (og:image — TradingView's generic news illustration; the article has no photo) | ice-clear-street-nyse-ats.jpg (720×378, 16,522 B) |
| kfw-dlt-bonds-2027 | https://www.kfw.de/About-KfW/Newsroom/Latest-News/Pressemitteilungen-Details_916736.html (KfW press release, 8 Dec 2026, at least €1bn of DLT bonds in 2027) | https://www.kfw.de/Techn-Medien/Logos/Social-Media/kfw_logo_1200-630_social_sharing_image_1200x630.png (og:image — KfW's social-sharing logo image) | kfw-dlt-bonds-2027.jpg (720×378, 25,652 B) |
| project-athena | https://www.gov.uk/government/news/britain-steps-up-push-to-lead-next-generation-of-global-financial-marke (GOV.UK, 7 Dec 2026, Project Athena launch) | https://www.gov.uk/assets/frontend/govuk-opengraph-image-4196a4d6333cf92aaf720047f56cfd91b3532d7635fc21ebcf0d5897df6b5f77.png (og:image — GOV.UK generic branding) | project-athena.jpg (720×378, 15,306 B) |

### Quality flags (kept, but parent may want to drop)

- **fca-boe-roadmap**: the BoE page's og:image is the Bank's generic article banner
  (banknote photo + BoE mark), not roadmap-specific — it is the only image on the page.
- **rosalind-concluded**: the BIS og:image is BIS's generic default social image
  (BIS logo + BIS tower/flags), not Rosalind-specific — it is the only image on the page.
- **patent-order**: genuine patent figure, but low resolution (241×120 source).
- **clearstream-euroclear-network**: stock-style puzzle/circuit image; it is the article
  page's lead image (hosted on sister site globalcustodian.com), not a logo.
- **iso-decade**: the cover thumbnail is small (200×287) and presented on a navy
  canvas; better than the generic ISO logo, but low resolution.

## AI-GENERATED STAND-INS — replace with the real article image if it becomes fetchable

- **ice-usdc-margin** — CoinDesk returned HTTP 429 on every fetch attempt
  (curl, two rounds, Google Translate proxy, Jina reader, Wayback — no
  snapshot exists). Stand-in (regenerated 2026-12-12): Kling promo image,
  free, 2K, 3:2 — grand empty exchange hall at dawn, gold coin on a dark
  pedestal, no people, no text, no logos.
  Article: https://www.coindesk.com/markets/2026/12/07/nyse-owner-ice-turns-to-circle-s-usdc-for-futures-collateral-as-wall-street-embraces-longer-hours
- **chainalysis-gen-labs** — same CoinDesk 429 block, no Wayback snapshot.
  Stand-in (regenerated 2026-12-12): Kling promo image, free, 2K, 3:2 —
  two glowing gold orbs exchanging a ring of plain gold tokens over a teal
  circuit-board landscape, no people, no text, no logos.
  Article: https://www.coindesk.com/business/2026/12/07/chainalysis-acquires-ai-agent-crypto-payments-startup-gen-labs-in-usd100-million-deal
- **nyse-tokenised-securities-platform** — the ICE press release page is
  text-only (no og:image; direct fetch is Cloudflare 403, no usable Wayback
  snapshot). Stand-in (regenerated 2026-12-12): Kling promo image, free,
  2K, 3:2 — modern glass exchange building at dusk, golden grid of light
  across the facade, dark polished plaza, no people, no text, no logos.
  Article: https://ir.theice.com/press/news-details/2026/The-New-York-Stock-Exchange-Develops-Tokenized-Securities-Platform
- **broadridge-tokenised-shares** — CoinDesk 429-blocked and no Wayback
  snapshot exists. Stand-in (regenerated 2026-12-12): Kling promo image,
  free, 2K, 3:2 — open bank vault door, warm golden light, neat stacks of
  plain gold bars inside, teal accent lighting, no people, no text, no logos.
  Article: https://www.coindesk.com/business/2026/12/08/wall-street-heavyweight-broadridge-tokenizes-its-own-stock-as-it-builds-out-blockchain-business
- **quant-unified-assets** — the Quant article page has no og:image or
  twitter:image (add-news-item.mjs thumbnail fetch FAILED, 2026-12-10).
  Stand-in (regenerated 2026-12-12): Kling promo image, free, 2K, 3:2 —
  glowing gold sphere with thin teal orbit rings, dark ledger blocks
  orbiting like planets, no people, no text, no logos. Replace with the
  real article image if Quant ever adds one.
- **uk-stablecoins-emoney-exit** — the Trade Finance Global article page
  has no og:image or twitter:image (add-news-item.mjs thumbnail fetch
  FAILED, 2026-12-12). Stand-in: Kling promo image, free, 2K, 3:2 — gold
  line-art shield holding a plain gold coin beside an open ledger book
  with a quill, on deep navy, no people, no text, no logos. Replace with
  the real article image if the publisher ever adds one.
  Article: https://www.tradefinanceglobal.com/posts/stablecoins-are-no-longer-covered-by-e-money-regulation-in-the-uk/
  Article: https://quant.network/perspectives/unified-assets-issue-once-reach-every-network
- **stablecoin-executives-2027-outlook** — the ETH Navigator article page
  has no og:image or twitter:image (add-news-item.mjs thumbnail fetch
  FAILED, 2026-12-11). Stand-in (regenerated 2026-12-12): Kling promo
  image, free, 2K, 3:2 — giant clock with a completely blank dial over a
  night city skyline, long gold hands, no people, no text, no logos.
  Replace with the real article image if the publisher ever adds one.
  Article: https://ethnavigator.com/2026/12/10/executives-see-a-role-for-stablecoins-in-longer-trading-hours-corporate-treasuries-and-ai-payments/
- **nasdaq-latitude-ats** — the CoinDesk article page has no og:image or
  twitter:image (add-news-item.mjs thumbnail fetch FAILED, 2026-12-11).
  Stand-in (regenerated 2026-12-12): Kling promo image, free, 2K, 3:2 —
  glowing wireframe globe with golden latitude lines, tall golden bar
  towers rising from its surface like a skyline, teal oceans, no people,
  no text, no logos. Replace with the real article image if the publisher
  ever adds one.
  Article: https://www.coindesk.com/tokenization/2026/12/10/nasdaq-s-tokenized-stock-market-gets-2027-launch-target-with-bny-kraken-parent-on-board
- **nyse-clear-street-avalanche** — the CoinDesk article page has no
  og:image or twitter:image (add-news-item.mjs thumbnail fetch FAILED,
  2026-12-11). Stand-in (regenerated 2026-12-12): Kling promo image, free,
  2K, 3:2 — snow-capped mountain peak at sunrise, winding road through a
  pine forest valley, no people, no text, no logos. Replace with the real
  article image if the publisher ever adds one.
  Article: https://www.coindesk.com/tokenization/2026/12/10/nyse-picks-clear-street-to-handle-tokenized-stock-trades-in-race-with-nasdaq
- **mondelli-thesis** — page fetched (HTTP 200) but contains no real image: no
  og:image/twitter:image, and the only `<img>` is a 23×30 UI icon. There is
  no article image to recover. Stand-in (regenerated 2026-12-12): Kling
  promo image, free, 2K, 3:2 — old university library reading room, open
  blank book on a wooden desk under a warm brass lamp, no people, no text,
  no logos.
  Article: https://webthesis.biblio.polito.it/id/eprint/6575

## Other thumbnails (not news cards)

- Film / desk-note / podcast thumbnails (`public/visuals/thumbs/`,
  `public/podcast/stills/`) were regenerated 2026-12-08 as distinct scenes:
  each has a unique palette + motif + gold-Q placement, no baked-in text
  (the card HTML already shows the title). Verified by perceptual hash:
  zero near-duplicate pairs across all 152 site images. The 4 film
  thumbnails that are real YouTube thumbnails were left untouched.
- `public/visuals/stills/hero.jpg` was replaced 2026-12-08 with a new golden
  gateway-arch scene (it was previously byte-different but visually
  identical to `public/brand/qntdesk-og.jpg`).
- `public/brand/qntdesk-logo.png` was deleted 2026-12-08: it was
  byte-identical to `qntdesk-icon.png` and referenced nowhere.
- Original template thumbnails are backed up in `.thumbs-backup-v2/`
  (not committed).

- `sbi-jym-tokenised-yen-mmf.jpg` — generated gold line-art stand-in (yen coin into fund certificates, Singapore skyline, clock; visually checked, no text) 2026-12-27, article had no og:image. Article: https://tetherzone.com/2026/12/26/sbi-plans-singapore-launch-of-tokenized-yen-money-market-fund-with-usdc-settlement/
- `cubs-x402-agent-computer.jpg` — article og:image fetched 2026-12-27. Article: https://www.usecubs.com/news/x402/
- `china-banks-post-quantum-cybersecurity-spending-2027.jpg` — generated gold line-art stand-in (three bank buildings, shield with quantum atom and padlock on navy; visually checked, no text) 2026-12-28, Reuters article had no og:image. Article: https://www.reuters.com/world/chinese-banks-raise-cybersecurity-spending-2027-ai-hacking-fears-mount-sources-2026-12-28/
- `dfsa-token-definitions-in-force-2027.jpg` — generated gold line-art stand-in (scales with coin and reserve vault, hybrid certificate; visually checked, no text) 2027-01-01, DFSA page had no og:image. Article: https://www.dfsa.ae/news/dfsa-publishes-amendments-crypto-and-investment-token-definitions
- `nydfs-post-quantum-alert-2026-12-31.jpg` — generated gold line-art stand-in (bank, shield, old key to lattice key, magnifying glass; visually checked, no text) 2027-01-01, DFS page thumbnail fetch failed. Article: https://www.dfs.ny.gov/industry_guidance/industry_letters/il20261231-Accelerated-Migration-of-Specific-Cryptographic-Algorithms-to-Post-Quantum-Cryptography
