# News thumbnails — article images (local files)

All images below are local files in this folder (`public/visuals/news/`), downloaded
from the linked article pages on 2026-12-08. Nothing is hotlinked. Each file is a
JPEG, max 720 px wide, quality ~80 (ffmpeg `-q:v 4`).

## Mapped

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

### Quality flags (kept, but parent may want to drop)

- **fca-boe-roadmap**: the BoE page's og:image is the Bank's generic article banner
  (banknote photo + BoE mark), not roadmap-specific — it is the only image on the page.
- **rosalind-concluded**: the BIS og:image is BIS's generic default social image
  (BIS logo + BIS tower/flags), not Rosalind-specific — it is the only image on the page.
- **patent-order**: genuine patent figure, but low resolution (241×120 source).
- **clearstream-euroclear-network**: stock-style puzzle/circuit image; it is the article
  page's lead image (hosted on sister site globalcustodian.com), not a logo.

## FAILED — no local file (generated `note-<id>.jpg` should stay in place)

- **ice-usdc-margin** — CoinDesk returned HTTP 429 (rate-limited) on every fetch
  attempt (urllib and curl, two rounds). Article:
  https://www.coindesk.com/markets/2026/12/07/nyse-owner-ice-turns-to-circle-s-usdc-for-futures-collateral-as-wall-street-embraces-longer-hours
- **trusted-node** — quant.network returns HTTP 403 via Cloudflare JS challenge
  ("One moment, please"); wp-json also blocked; no Wayback Machine snapshot.
- **http-402** — quant.network, same Cloudflare 403; no Wayback snapshot.
- **mcp-flows** — quant.network, same Cloudflare 403; no Wayback snapshot.
- **three-layer** — quant.network, same Cloudflare 403; no Wayback snapshot.
- **boe-lab-not-live** — quant.network, same Cloudflare 403; no Wayback snapshot.
- **ukf-roadmap** — ukfinance.org.uk returns HTTP 403 (bot block); no Wayback snapshot.
- **ukf-report** — ukfinance.org.uk returns HTTP 403 (bot block); no Wayback snapshot.
- **rln-to-gbtd** — ukfinance.org.uk returns HTTP 403 (bot block); no Wayback snapshot.
- **iso-decade** — iso.org returns HTTP 403 (bot block); no Wayback snapshot.
- **oracle-fabric** — blogs.oracle.com returns HTTP 403 (bot block); no Wayback snapshot.
- **mondelli-thesis** — page fetched (HTTP 200) but contains no real image: no
  og:image/twitter:image, and the only `<img>` is a 23×30 UI icon. Nothing usable
  on the page. Article: https://webthesis.biblio.polito.it/id/eprint/6575

Note: the blocked pages (quant.network, ukfinance.org.uk, iso.org, blogs.oracle.com,
CoinDesk 429) may be fetchable from a real browser session — a live-browser retry
could recover those 11. Do not substitute random images for them.
