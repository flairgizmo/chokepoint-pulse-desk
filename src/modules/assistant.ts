import { chapters, papers, quotes, didYouKnow, sourceUrl, type Quote } from '../data/catalog';
import { PEOPLE } from '../data/people';
import { GLOSSARY } from '../data/glossary';
import { GBTD_BANKS } from '../data/timeline';

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatReply {
  text: string;
  cites: Array<{ label: string; href: string }>;
  mode: 'sourced' | 'live';
}

const HARD =
  'QntDesk is a research desk on Quant, Overledger and programmable money. Overledger is a gateway operating system. GBTD is tokenised commercial-bank sterling. QNT is a utility token. Answer from the record. Do not invent prices, headlines, mandates or faces.';

const STOP = new Set([
  'the', 'and', 'for', 'what', 'does', 'mean', 'means', 'how', 'why', 'when',
  'with', 'about', 'this', 'that', 'from', 'into', 'your', 'you', 'are', 'was',
  'were', 'been', 'being', 'have', 'has', 'had', 'will', 'would', 'can',
  'could', 'should', 'which', 'who', 'whom', 'whose', 'where', 'then', 'than',
  'also', 'just', 'like', 'over', 'under', 'per', 'via', 'its', 'his', 'her',
  'they', 'them', 'their', 'there', 'here', 'isnt', 'doesnt', 'dont', 'not',
  'but', 'a', 'an', 'of', 'to', 'in', 'on', 'at', 'by', 'as',
]);

function score(hay: string, q: string): number {
  const words = q
    .toLowerCase()
    .split(/\W+/)
    .filter((w) => w.length > 2 && !STOP.has(w));
  const h = hay.toLowerCase();
  let n = 0;
  for (const w of words) if (h.includes(w)) n += 1;
  if (h.includes(q.toLowerCase())) n += 3;
  return n;
}

export function answerFromDesk(question: string): ChatReply {
  const q = question.trim();
  if (!q) {
    return {
      text: `${HARD}\n\nAsk about Overledger, GBTD, SATP, Fusion, PayScript, QNT, people or papers.`,
      cites: [],
      mode: 'sourced',
    };
  }
  const lower = q.toLowerCase();
  const cites: ChatReply['cites'] = [];
  const bits: string[] = [];

  if (/\b(cbdc|digital pound|gbtd)\b/.test(lower)) {
    const quote = quotes.find((q) => q.id === 'ukf-definition') ?? quotes.find((q) => q.id === 'verdian-gbtd');
    return {
      text: [
        `GBTD tokens are liabilities of ${GBTD_BANKS.join(', ')}. UK Finance selected Quant on 26 September 2025 to supply Overledger and PayScript. The six banks issue the deposits.`,
        quote ? `“${quote.text}” — ${quote.who}, ${quote.role}` : '',
      ]
        .filter(Boolean)
        .join('\n\n'),
      cites: [
        { label: 'Programmes', href: '/programmes#gbtd' },
        { label: 'Liability test', href: '/cbdc' },
      ],
      mode: 'sourced',
    };
  }
  if (/\b(overledger|blockchain|l1|twelfth)\b/.test(lower)) {
    const quote = quotes.find((q) => q.id === 'whitepaper-abstract-overledger');
    return {
      text: [
        'Overledger is a gateway operating system. It maps applications onto ledgers and bank cores — Fabric, Ethereum, Corda, RTGS, SWIFT, Faster Payments.',
        quote ? `“${quote.text}” — ${quote.who}, ${quote.role}` : '',
      ]
        .filter(Boolean)
        .join('\n\n'),
      cites: [{ label: 'The stack', href: '/technology' }],
      mode: 'sourced',
    };
  }
  if (/\bqnt\b|tokenomics|contract/.test(lower)) {
    return {
      text: 'QNT is an ERC-20 utility token. Overledger licences settle in it. Live price on this desk comes from Coinbase, Kraken or Binance. Check the Ethereum contract on Markets before sending anything.',
      cites: [{ label: 'Markets', href: '/markets' }],
      mode: 'sourced',
    };
  }

  // "What is X?" goes to the glossary next: one sourced definition beats a
  // keyword pile-up, and the answer stays on the record. The three handlers
  // above keep their canonical answers for the desk's core topics.
  const whatIs = lower.match(/^(?:what is|what's|what are|define|meaning of)\s+(.+?)[?.!]?$/);
  if (whatIs) {
    const term = whatIs[1].trim();
    const hit = GLOSSARY.find(
      (t) => t.term.toLowerCase() === term || t.term.toLowerCase().replace(/^the /, '') === term,
    );
    if (hit) {
      return {
        text: `${hit.term}: ${hit.body}`,
        cites: [{ label: hit.term, href: `/glossary#${hit.id}` }],
        mode: 'sourced',
      };
    }
  }

  const chHits = chapters
    .map((c) => ({ c, s: score(`${c.title} ${c.body} ${c.kicker}`, q) }))
    .filter((x) => x.s >= 2)
    .sort((a, b) => b.s - a.s)
    .slice(0, 3);
  for (const { c } of chHits) {
    bits.push(`${c.title}: ${c.body.slice(0, 320)}${c.body.length > 320 ? '…' : ''}`);
    cites.push({ label: c.title, href: `/${c.page}#${c.id}` });
  }

  const pHits = papers
    .map((p) => ({ p, s: score(`${p.title} ${p.lede} ${p.authors.join(' ')} ${p.venue}`, q) }))
    .filter((x) => x.s >= 2)
    .sort((a, b) => b.s - a.s)
    .slice(0, 3);
  for (const { p } of pHits) {
    bits.push(`${p.year} · ${p.title} (${p.venue}). ${p.lede}`);
    cites.push({ label: p.title, href: `/read/${p.id}` });
  }

  const people = PEOPLE.map((p) => ({ p, s: score(`${p.name} ${p.role} ${p.bio}`, q) }))
    .filter((x) => x.s >= 2)
    .sort((a, b) => b.s - a.s)
    .slice(0, 2);
  for (const { p } of people) {
    bits.push(`${p.name}, ${p.role}: ${p.bio.slice(0, 240)}`);
    cites.push({ label: p.name, href: `/people#${p.id}` });
  }

  const terms = GLOSSARY.map((t) => ({ t, s: score(`${t.term} ${t.body}`, q) }))
    .filter((x) => x.s >= 2)
    .sort((a, b) => b.s - a.s)
    .slice(0, 2);
  for (const { t } of terms) {
    bits.push(`${t.term}: ${t.body}`);
    cites.push({ label: t.term, href: `/glossary#${t.id}` });
  }

  const qs = quotes
    .map((quote) => ({ quote, s: score(`${quote.who} ${quote.text} ${quote.role}`, q) }))
    .filter((x) => x.s >= 2)
    .sort((a, b) => b.s - a.s)
    .slice(0, 2);
  for (const { quote } of qs) {
    bits.push(`“${quote.text}” — ${quote.who}, ${quote.role}`);
    cites.push({ label: quote.who, href: sourceUrl(quote.href) });
  }

  const dyk = didYouKnow
    .map((d) => ({ d, s: score(`${d.q} ${d.a}`, q) }))
    .filter((x) => x.s >= 2)
    .sort((a, b) => b.s - a.s)
    .slice(0, 1);
  for (const { d } of dyk) {
    bits.push(`${d.q} ${d.a}`);
    cites.push({ label: d.cta, href: d.to });
  }

  if (!bits.length) {
    return {
      text: `${HARD}\n\nNothing in the sourced encyclopedia matched that closely. Try one of the topics below — every answer comes only from the record. I will not invent an answer.`,
      cites: [
        { label: 'Overledger — the stack', href: '/technology' },
        { label: 'GBTD — Programmes', href: '/programmes#gbtd' },
        { label: 'SATP — Standards', href: '/standards#satp-method' },
        { label: 'Glossary', href: '/glossary' },
        { label: 'Library', href: '/research' },
      ],
      mode: 'sourced',
    };
  }

  const seen = new Set<string>();
  const uniq = cites.filter((c) => {
    if (seen.has(c.href)) return false;
    seen.add(c.href);
    return true;
  });

  return {
    text: `${bits.slice(0, 6).join('\n\n')}\n\n${HARD}`,
    cites: uniq.slice(0, 6),
    mode: 'sourced',
  };
}

export function formatQuote(q: Quote): string {
  return `“${q.text}” — ${q.who}, ${q.role}`;
}
