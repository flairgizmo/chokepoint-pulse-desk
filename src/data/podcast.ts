import { ACT3 } from './podcast-act3';
import { CODA } from './podcast-coda';

export type HostId = 'adam';

export interface EpisodeQuote {
  who: string;
  role: string;
  text: string;
}

export interface Episode {
  id: string;
  n: number;
  title: string;
  lede: string;
  host: HostId;
  hostName: string;
  hostTitle: string;
  minutes: number;
  published: string;
  related: string;
  bed: 'london' | 'gateway' | 'sterling' | 'future';
  audioSrc: string;
  videoSrc: string;
  posterSrc: string;
  quotes: EpisodeQuote[];
  script: string;
}

// One speaker for the whole series: Adam. One voice throughout — Fretful Oak,
// the same voice as the QNT Desk YouTube narration.
export const HOSTS: Record<HostId, { name: string; title: string; voice: string }> = {
  adam: {
    name: 'Adam',
    title: 'QNT Desk narrator',
    voice: 'avocado_v2:vd2_quivering_oak',
  },
};

// One narrator voice for every episode — Fretful Oak, the same voice as the
// QNT Desk YouTube narration. Durations are the real re-voiced lengths
// (December 2026), rounded to the nearest minute.
// Durations are the real lengths (December 2026) after the QNT Desk intro was
// prepended to every episode, rounded to the nearest minute.
const EPISODE_MINUTES: Record<number, number> = {
  1: 8, 2: 7, 3: 7, 4: 6, 5: 7, 6: 6, 7: 6, 8: 7, 9: 6, 10: 6,
  11: 6, 12: 6, 13: 6, 14: 6, 15: 6, 16: 5, 17: 5, 18: 6, 19: 5, 20: 8,
  21: 7, 22: 7, 23: 7, 24: 7, 25: 7, 26: 7, 27: 17, 28: 7, 29: 7, 30: 18,
};

export interface TalkLine {
  who: HostId;
  text: string;
}

type Memory = { open: [string, string]; close: [string, string] };

const MEMORY: Record<number, Memory> = {
  1: {
    open: [
      'We start at the beginning because everything later — GBTD, SATP, Fusion — hangs off this one sentence.',
      'And I want the people on it. Tasca wrote the destination. Verdian built a company that treats it as an engineering problem, not a slogan.',
    ],
    close: [
      'That is the map: a gateway, a utility token, and a standard that moves an asset once.',
      'Next we open the object itself. Overledger. Not a twelfth chain. The gate.',
    ],
  },
  2: {
    open: [
      'Last conversation we filed Tasca’s risky necessity. Today the object itself.',
      'Overledger. A gateway operating system. If you remember one thing from this series, remember that it is not a twelfth blockchain.',
    ],
    close: [
      'Fusion, PayScript, Flow, QuantNet — they sit on that sentence. We will get to each of them.',
      'First, the token that licences the network. QNT. Utility, not equity.',
    ],
  },
  3: {
    open: [
      'If Overledger is the gate, QNT is why the gate has a token.',
      'Utility, not equity. We will say that every time someone asks us to blur it. The contract is on Ethereum. You can read it yourself.',
    ],
    close: [
      'The 2018 burn retired the unsold allocation. Two supply figures sit on the record. Today’s circulating print comes from CoinGecko.',
      'Next is something older than the token. ISO. Verdian’s standards life — the reason a gateway company sounds like a standards company.',
    ],
  },
  4: {
    open: [
      'Before there was a product page, there was a committee. ISO Technical Committee 307.',
      'I love this chapter because it explains the voice. Quant talks like people who have already sat in the room where the language is written down.',
    ],
    close: [
      'Standards first, then Latin America. LACChain is the first big public programme on this map.',
      'Same founder. Same instinct: connect what already exists. Do not ask a continent to move house.',
    ],
  },
  5: {
    open: [
      'LACChain, 2021. IDB Lab. The first time this desk can point at a public interoperability programme with Quant inside it.',
      'I keep this next to ISO on purpose. The committee writes the language. The development bank tries it in the wild.',
    ],
    close: [
      'From a regional chain of chains to a London API experiment. Rosalind — and it has already concluded.',
      'Concluded matters. We do not leave a 2023 lab sounding like it is still warm.',
    ],
  },
  6: {
    open: [
      'Project Rosalind. BIS Innovation Hub London and the Bank of England. An API experiment. Concluded in 2023.',
      'Quant says it supplied technology as a vendor. That is a precise sentence. Vendor, not issuer. API, not a live digital pound.',
    ],
    close: [
      'The next step in the UK is not a CBDC. It is commercial-bank sterling learning to take an instruction.',
      'RLN, then GBTD. The liability stays with the banks. Hold that — we will need it every week.',
    ],
  },
  7: {
    open: [
      'The Regulated Liability Network is the rehearsal. GBTD is the live show.',
      'I like the humility of a rehearsal. The UK tried the idea among banks before it asked sterling to move for real.',
    ],
    close: [
      'Twenty twenty-five names the technology partner. Quant. Overledger and PayScript.',
      'And then it names the six banks. That is the sentence this series has been walking toward.',
    ],
  },
  8: {
    open: [
      'Twenty-sixth of September, twenty twenty-five. UK Finance selects Quant. Live tokenised sterling deposits.',
      'I still get a lift from that date. Not because it is a victory lap — because it is specific. A partner. A product. A liability that is not the central bank’s.',
    ],
    close: [
      'GBTD is not a CBDC. Say it kindly, and say it every time.',
      'Next we sit with the six names. GBTD is live. Now the six names behind it: Barclays, HSBC, Lloyds, NatWest, Nationwide, Santander. The banks owe the holder.',
    ],
  },
  9: {
    open: [
      'Six commercial banks. I want them said out loud, the way a roll-call is said out loud.',
      'Barclays. HSBC. Lloyds Bank. NatWest. Nationwide. Santander. Those are the issuers. Quant is the technology partner.',
    ],
    close: [
      'Sterling that can take an instruction, still owed by a bank you already know.',
      'Next is not a bank. It is a protocol. SATP. How an asset moves once, and only once.',
    ],
  },
  10: {
    open: [
      'Secure Asset Transfer Protocol. IETF work. Not a Quant SKU. Quant helps write it.',
      'I care about that distinction. A company can sit in a working group without owning the standard. That is how grown-up rails get built.',
    ],
    close: [
      'Stage three is burn-and-mint under two-phase commit. The asset lives in one place when the transfer ends.',
      'If SATP is how value moves between networks, Fusion is how Quant rolls many ledgers into one operating hour. Layer 2.5.',
    ],
  },
  11: {
    open: [
      'Fusion. Layer 2.5. Assets can move once. Now how many ledgers settle in one operating hour: a multi-ledger rollup. Trusted Node is who processes it.',
      'Last conversation we had a protocol. Today we have an operating model. Someone has to run the node. Quant is naming who.',
    ],
    close: [
      'A rollup is interesting. A named operator is what makes a bank comfortable.',
      'Then the language at the account. PayScript. Programmability with a name you can put in a stack diagram.',
    ],
  },
  12: {
    open: [
      'PayScript is the sentence GBTD actually uses. Programmability at the account.',
      'I have been waiting to say this since episode eight. The banks did not buy a slogan. They bought a way to write an instruction on a deposit.',
    ],
    close: [
      'Overledger maps. PayScript writes. Fusion settles the hour. The stack is starting to feel like a stack.',
      'Agents come next. Flow Applications. The same steps a human runs, an agent can call.',
    ],
  },
  13: {
    open: [
      'Flow Applications. MCP-callable workflows. Build once, deploy everywhere — Quant’s own line.',
      'This is where the series stops being only a banking story and becomes a story about who is allowed to move value.',
    ],
    close: [
      'If an agent can call a workflow, the settlement still wants bank money. That is the optimistic Quant read, and it is on their pages.',
      'x402 is the payment rail the Linux Foundation is carrying. Quant is a general member. We will keep those ranks honest.',
    ],
  },
  14: {
    open: [
      'x402. A Linux Foundation project. Quant is a general member — not the steward, not the owner.',
      'I like a company that can sit in a room without pretending the room is theirs. That is the same instinct as SATP.',
    ],
    close: [
      'Agent payments still want a bank on the other side. Layer 2 again. Deposits.',
      'Oracle is the next named platform. Overledger as the orchestration layer on Fabric. New York is the pin.',
    ],
  },
  15: {
    open: [
      'Oracle’s own blog names Overledger. February 2025. Cross-ledger, two-phase workflows on Hyperledger Fabric.',
      'When a platform that size writes your product into their sentence, the gateway stops being a whitepaper object.',
    ],
    close: [
      'Fabric underneath. Overledger across. The same map we have been drawing since episode two.',
      'Paris next. Murex. Tokenised deposits inside MX.3 — a platform more than three hundred institutions already run.',
    ],
  },
  16: {
    open: [
      'Murex, twenty-fifth of March, twenty twenty-six. Tokenised deposits and digital-bond settlement inside MX.3.',
      'This is my favourite vendor sentence in the series. Not a new chain. A named integration in a system the industry already trusts.',
    ],
    close: [
      'Verdian, on that newsroom page: the next generation will not replace what works. It will make what works programmable.',
      'Tokyo after Paris. Dentsu Soken. The same architecture, a different working day.',
    ],
  },
  17: {
    open: [
      'Dentsu Soken. Japan’s tokenised-deposit conversation, with Quant named as a partner.',
      'I keep GBTD in one hand when I read this. London is live. Tokyo is a second market practising the same idea.',
    ],
    close: [
      'Programmable deposits are not a UK curiosity. They are a design other markets can pick up.',
      'Home again. The Bank of England Synchronisation Lab. Simulated RT2. A different liability from GBTD. Stay kind, and stay precise.',
    ],
  },
  18: {
    open: [
      'February twenty twenty-six. The Synchronisation Lab. Simulated RT2. Quant as a Synchronisation Operator.',
      'I want the word simulated said clearly. This is practice beside RTGS, not a live digital pound, and not GBTD.',
    ],
    close: [
      'Layer one in Verdian’s diagram. Wholesale central-bank money. GBTD remains layer two. Different who-owes-it.',
      'Then trust. Trusted Node: who processes the transaction — and who a bank is comfortable with.',
    ],
  },
  19: {
    open: [
      'Tenth of September, twenty twenty-six. Quant publishes Trusted Node: who is processing your transaction?',
      'If Fusion is a multi-ledger rollup, someone has to run the node. Naming the operator is how you earn a bank’s afternoon.',
    ],
    close: [
      'A named operator is what makes a bank comfortable. Trust is not a slogan here — it is a job, with a name on it.',
      'The next episode is the decade ahead. DIGIT. Deposits. A gateway that already exists.',
    ],
  },
  20: {
    open: [
      'We pause where the calendar is still warm. The Economic Secretary, eighth of September, twenty twenty-six, at UK Finance.',
      'A DIGIT gilt in the first quarter of twenty twenty-seven. The speech does not name Quant. It is the same week’s landscape, and we will not invent a credit.',
    ],
    close: [
      'The people named, the titles attached, the dates on the page. The Internet of Value is already here.',
      'QNT meters the network. Overledger lets the networks speak. The banks still owe the holder. The instruction is new. And the story continues.',
    ],
  },  21: {
    open: [
      'Tokenisation is a simple idea with a long tail. Take something real, and give it a digital twin that can move.',
      'That twin is called a token. The asset stays where it is. The token is what travels.',
    ],
    close: [
      'A token is a claim you can move at the speed of software.',
      'The claim that matters next is the one your bank already owes you. A deposit.',
    ],
  },
  22: {
    open: [
      'A tokenised deposit is still a deposit. The bank still owes you the money.',
      'What changes is what the deposit can do: take an instruction, and settle in seconds.',
    ],
    close: [
      'Sterling that can take an instruction, still owed by a bank you already know.',
      'The next step is the instruction itself. Money that does what you tell it.',
    ],
  },
  23: {
    open: [
      'Programmable money is money with an instruction attached.',
      'Pay when the delivery arrives. Release the deposit when the work is done. No phone calls, no waiting.',
    ],
    close: [
      'The instruction is the product. The money is just the thing that obeys it.',
      'The next step is who gives the instruction. Sometimes it is not a person at all.',
    ],
  },
  24: {
    open: [
      'An agent is software that acts for you. When it needs to pay, it needs money that software can use.',
      'That is the machine-native economy: programs paying programs, inside rules a human wrote.',
    ],
    close: [
      'The agent is only as good as its authority. Auditable, limited, and yours to revoke.',
      'The next step is the institution that already moves the money. The clearing house.',
    ],
  },
  25: {
    open: [
      'A clearing house stands between a trade and its settlement, and makes sure one failure does not freeze the market.',
      'The Clearing House chose Quant to carry tokenised deposits on top of rails from the last century.',
    ],
    close: [
      'Old rails, new money, same job: make sure the payment arrives.',
      'The next step is the stage. Why Quant is suddenly on all of them.',
    ],
  },
  26: {
    open: [
      'Sibos, the Future of Finance, the Innovate Finance summit. Quant is on stages it was not on five years ago.',
      'A stage is not a prize. It is where a bank decides whether to take you seriously.',
    ],
    close: [
      'Presence is earned in public, one dated announcement at a time.',
      'The next step is the person who built the company in the first place.',
    ],
  },
  27: {
    open: [
      'Gilbert Verdian read the Bitcoin white paper while working at HM Treasury, and asked a different question from everyone else.',
      'Not what is Bitcoin worth. What would it take for banks to use this safely?',
    ],
    close: [
      'A career in security, a standard at ISO, and a company built like an engineering problem.',
      'The next step is the idea that career points at. A network of networks.',
    ],
  },
  28: {
    open: [
      'The internet connects networks to networks. Verdian’s argument is that money should work the same way.',
      'No single chain wins. The gateway is the product.',
    ],
    close: [
      'One gate, many ledgers, and the same rails underneath.',
      'The next step is the market itself, and how all of this lands in it.',
    ],
  },
  29: {
    open: [
      'Every payment you make crosses plumbing you never see. RTGS, clearing, settlement, custody.',
      'This episode walks the pipes, and shows what tokenisation changes inside them.',
    ],
    close: [
      'The plumbing does not disappear. It learns a new instruction.',
      'That is the series. Quant, tokenisation, programmable money, AI and tech — simply, from the record.',
    ],
  },
};

const BRIDGES = [
  'That line still gets me.',
  'Hold that — this is why the banks walked in.',
  'You can hear the 2018 paper in that sentence.',
  'I keep a map: gate, token, standard.',
  'Optimistic, yes — because the names are on the record.',
  'Same architecture. Different liability.',
  'And this is where sterling stops being a thought experiment.',
  'Right. The filing actually says it.',
  'Stay with the title on the quote. It earns the next step.',
  'That is the through-line, and it is a kind one.',
  'I can feel the decade connecting here.',
  'The banks still owe the holder. The instruction is new.',
];

export function talkTrack(script: string, opener: HostId = 'adam', n = 1): TalkLine[] {
  const cleaned = script
    .replace(/This is QntDesk\.\s*/g, '')
    .replace(/Twenty short films\. Five minutes each\.\s*/gi, '')
    .replace(/Twenty films\. Five minutes\.\s*/gi, '')
    .replace(/Twenty films\./gi, 'Twenty conversations.')
    .replace(/, and for watching\.?/gi, '.')
    .replace(/and for watching\.?/gi, '');
  const sentences = cleaned
    .split(/(?<=[.!?])\s+(?=[A-Z“"‘])/)
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter((s) => s.length > 6);
  const lines: TalkLine[] = [];
  const memory = MEMORY[n];
  const who: HostId = opener;
  if (memory) {
    lines.push({ who, text: memory.open[0] });
    lines.push({ who, text: memory.open[1] });
  }
  let cue = 0;
  for (let i = 0; i < sentences.length; i += 2) {
    const chunk = sentences.slice(i, i + 2).join(' ');
    if (!chunk) continue;
    const useBridge = lines.length > 1 && i > 0 && i % 6 === 0;
    lines.push({
      who,
      text: useBridge ? `${BRIDGES[cue % BRIDGES.length]} ${chunk}` : chunk,
    });
    if (useBridge) cue += 1;
  }
  if (memory) {
    lines.push({ who, text: memory.close[0] });
    lines.push({ who, text: memory.close[1] });
  } else if (lines.length === 1) {
    lines.push({
      who,
      text: 'And the next conversation takes the next step — same network, same record.',
    });
  }
  return lines;
}

export function dialogueScript(lines: TalkLine[]): string {
  // Single narrator: the transcript is plain paragraphs, no speaker labels.
  return lines.map((l) => l.text).join('\n\n');
}

function ep(
  n: number,
  id: string,
  title: string,
  lede: string,
  host: HostId,
  published: string,
  related: string,
  bed: Episode['bed'],
  quotes: EpisodeQuote[],
  script: string,
): Episode {
  const h = HOSTS[host];
  return {
    id,
    n,
    title,
    lede,
    host,
    hostName: h.name,
    hostTitle: h.title,
    minutes: EPISODE_MINUTES[n] ?? 6,
    published,
    related,
    bed,
    audioSrc: `/podcast/audio/ep-${String(n).padStart(2, '0')}.mp3`,
    videoSrc: `/podcast/beds/${bed}.mp4`,
    posterSrc: `/podcast/stills/ep-${String(n).padStart(2, '0')}.jpg`,
    quotes,
    script: dialogueScript(
      talkTrack(
        `${script.trim()}\n\n${(CODA[n] ?? '').trim()}\n\n${(ACT3[n] ?? '').trim()}`.trim(),
        host,
        n,
      ),
    ),
  };
}

export const EPISODES: Episode[] = [
  ep(
    1,
    'internet-of-value',
    'The Internet of Value',
    'Paolo Tasca called it a risky necessity. Quant built a company on that sentence.',
    'adam',
    '2026-09-12',
    '/vision',
    'future',
    [
      {
        who: 'Paolo Tasca',
        role: 'Frontiers in Blockchain, 15 September 2020',
        text: 'Internet of Value: A Risky Necessity',
      },
      {
        who: 'Quant',
        role: 'About Quant',
        text: 'Leading pioneers in unlocking the power of programmable money.',
      },
    ],
    `This is QNT Desk. Adam explains the Quant story from the beginning — the rails, and the people who built the gateway. The story of Quant Network, Overledger, and the future of money, told from the record.

Paolo Tasca, writing in Frontiers in Blockchain on the fifteenth of September, twenty twenty, titled his essay with four words that still set the temperature of this industry: Internet of Value: A Risky Necessity. He pictured an information society of digital things and digital citizens, a world where value is exchanged as freely and easily as information. That is the destination. The road is the work.

Tasca named the four currents underneath it: datafication, dematerialization, platformization, and a new awareness of social and resource value. He also named the risks: systemic, governance, privacy, social welfare. He invited every operator building the digital economy to work together on an open, accessible, and secure Internet of Value.

Quant puts the same idea on the company page in a single line. Quant, About Quant: Leading pioneers in unlocking the power of programmable money. Another line from the same house: The foundation of digital finance.

Gilbert Verdian’s career is the industrial version of Tasca’s sentence. Vocalink. Mastercard. UK government CISO work. The proposal that became ISO Technical Committee three hundred and seven. Then a company whose product claim is not another ledger. It is the layer that lets ledgers, bank cores, and payment rails speak.

Overledger, in the twenty eighteen whitepaper archived at UCL Discovery, is introduced as a technology for the design, deployment and execution of multi-ledger decentralized applications. The authors are Gilbert Verdian, Paolo Tasca, Colin Paterson, and Gaetano Mondelli. Their abstract is the cold open of this entire series: applications have been trapped on a single ledger. Overledger is the proposed way out.

This desk files that argument as journalism. QNT is the utility token of the network. Six UK commercial banks are already programming sterling deposits on the architecture. The episodes ahead walk the decade: the burn, the standards, Latin America, Rosalind, the Regulated Liability Network, GBTD, SATP, Fusion, PayScript, agents, Oracle, Murex, Tokyo, the Bank of England lab, Sibos 2026, and the Treasury’s DIGIT gilt.

Stay with us. The Internet of Value is no longer a slogan. It is a set of named standards, programmes and banks.`,
  ),
  ep(
    2,
    'overledger-gateway',
    'Overledger — the gateway',
    'The destination is set. Now the object: the twenty eighteen whitepaper files a gateway operating system.',
    'adam',
    '2026-09-12',
    '/technology',
    'gateway',
    [
      {
        who: 'Verdian, Tasca, Paterson, Mondelli',
        role: 'Overledger whitepaper v0.1, 2018 — UCL Discovery abstract',
        text: 'This paper proposes a solution to the problem of single-ledger dependency, by introducing a new technology for the design, deployment and execution of multi-ledger decentralized applications. This technology is called Overledger.',
      },
      {
        who: 'Dr Luke Riley',
        role: 'Head of Innovation — DLT interoperability options note, 11 November 2021',
        text: 'Quant’s Overledger is the pre-eminent instance of API gateway categorisation.',
      },
    ],
    `If you remember one object from this series, remember this one. Overledger is a gateway operating system. It maps a request onto the settlement domains it is connected to — Ethereum, Hyperledger Fabric, Corda, a bank core, Faster Payments, SWIFT.

The twenty eighteen whitepaper, version zero point one, sits at UCL Discovery. Verdian, Tasca, Paterson, Mondelli, Overledger whitepaper v0.1, twenty eighteen, UCL Discovery abstract: This paper proposes a solution to the problem of single-ledger dependency, by introducing a new technology for the design, deployment and execution of multi-ledger decentralized applications. This technology is called Overledger.

They had already named the trap. The same authors, same abstract: This limitation forces distributed applications to be single-ledger-dependent, i.e. limited to be only executed on a single ledger.

Quant’s product page says it in the voice of a vendor. Quant, Overledger product page: Overledger is a universal API connector that ensures secure interoperability between traditional financial systems and blockchain networks. And again: How? With Overledger, the world’s first API-based blockchain gateway.

Dr Luke Riley, Head of Innovation, writing the DLT interoperability options note on the eleventh of November, twenty twenty one: The future of Distributed Ledger Technology is interoperability. But at the moment, most DLT implementations don’t work together, presenting a huge barrier to adoption. He places Overledger in a taxonomy — nodes, proxies, gateways — and then he chooses. Dr Luke Riley, Head of Innovation: Quant’s Overledger is the pre-eminent instance of API gateway categorisation.

The twenty twenty three ACM paper — Belchior, Riley, Hardjono, Vasconcelos, Correia — gives the academy the same grid: modes of data, asset transfer, asset exchange; infrastructure of nodes, proxies, gateways. Quant’s shipped claim occupies the gateway cell.

That is why this desk keeps saying gateway. The scarce resource, if money is going to live on many ledgers, is a layer that already knows how to talk to the ones that exist. Fusion, PayScript, Flow Applications, QuantNet — they sit on that sentence. We will get to each of them. First, the token that licences the network.`,
  ),
  ep(
    3,
    'qnt-utility',
    'QNT — the token of the network',
    'The gateway is filed. Now the token that licences it: an ERC-20, burned in twenty eighteen. Overledger licences settle in it.',
    'adam',
    '2026-09-12',
    '/markets',
    'gateway',
    [
      {
        who: 'Quant',
        role: 'About Quant',
        text: 'The foundation of digital finance.',
      },
      {
        who: 'Gilbert Verdian',
        role: 'The three-layer digital money architecture, 23 April 2026',
        text: 'Quant is the horizontal interoperability layer connecting all three tiers of the digital money architecture.',
      },
    ],
    `QNT is an ERC-20 on Ethereum. The contract is zero x four a two two zero E six zero nine six B two five E A D b eight eight three five eight c b four four zero six eight A three two four eight two five four six seven five. Check it yourself on Etherscan before you send anything.

On the fourteenth of September, twenty eighteen, Quant burned unsold QNT. The transaction is on the chain: zero x seven six three f three two a zero. Quant’s own post records a post-burn total of fourteen million, six hundred and twelve thousand, four hundred and ninety three point zero eight QNT. Public allocation nine million, nine hundred and sixty four thousand. Company four million, six hundred and forty eight thousand.

Bitstamp’s MiCA whitepaper, dated the thirteenth of May, twenty twenty six, records a TGE split of sixty eight point one nine percent market and thirty one point eight one percent company, an initialised contract of forty five million, four hundred and sixty seven thousand, and a post-burn maximum they cite as fourteen million, eight hundred and eighty one thousand, three hundred and sixty four. Those two supply figures sit together on the record. Today’s circulating supply and the live price come from CoinGecko. This desk does not invent a print.

Licences for Overledger can lock QNT for the term of the licence — that is in the MiCA filing. QNT is the utility token of Quant Network. It is distinct from equity in Quant Network Limited.

Why does a gateway need a token. Because the network has to be paid for in a unit the software already understands. Overledger licences settle in QNT. That is the industrial reason it trades. Quant, on the company page: The foundation of digital finance.

Hold that next to Gilbert Verdian’s twenty twenty six architecture essay. He writes that Quant is the horizontal interoperability layer connecting all three tiers of the digital money architecture. The token is how that layer is licensed. The banks we will name in episode eight do not issue QNT. They issue sterling deposits. The gateway in the middle is Overledger. The unit of that gateway is QNT.

If you came here for a price target, leave with a contract address and two supply notes. If you came here for the future of money, stay. The token is the metering of a network of networks.`,
  ),
  ep(
    4,
    'iso-decade',
    'A decade at ISO',
    'The token is licensed. Now the standards work behind the gateway: from Technical Committee three hundred and seven to ISO/TS 23516.',
    'adam',
    '2026-09-12',
    '/standards',
    'london',
    [
      {
        who: 'Gilbert Verdian',
        role: 'The three-layer digital money architecture, 23 April 2026',
        text: 'A framework every bank needs to understand before building tokenisation infrastructure.',
      },
      {
        who: 'Dr Luke Riley',
        role: 'Head of Innovation — DLT interoperability options note, 11 November 2021',
        text: 'The future of Distributed Ledger Technology (DLT) is interoperability.',
      },
    ],
    `Standards are slow on purpose. In twenty fifteen Gilbert Verdian put a blockchain committee in front of ISO. That proposal became ISO Technical Committee three hundred and seven. A decade later the interoperability framework is ISO/TS 23516, project eighty two thousand and ninety eight: DLT to DLT, and DLT to the world outside the ledger.

That is the vocabulary the decade was for. Quant’s product bet is that a gateway can ship while the vocabulary is still being written down in Geneva.

Gilbert Verdian, The three-layer digital money architecture, twenty third of April, twenty twenty six: A framework every bank needs to understand before building tokenisation infrastructure. He is speaking about money layers. The ISO work is the twin sentence: a framework every rail needs before it pretends to be a universe.

SATP, which we film in episode ten, is IETF work. ISO 23516 is the committee vocabulary. They are cousins, not the same object. Hyperledger Cacti, where Rafael Belchior is a maintainer, is the Linux Foundation’s enterprise interoperability project — again a cousin.

The people in those committees have names. Martin Hargreaves and Alex Chiriac appear on SATP drafts from Quant. Thomas Hardjono writes from MIT. Belchior writes from Técnico Lisboa. The protocol is larger than any one vendor. That is what a standard is.

When this desk pins Geneva, Sydney, Brussels, Cambridge and Boston on the globe, those pins are places where interoperability is written down. They are documents, and the people who sign them.

The enthusiasm here is not for a committee number. It is for the moment a bank can say: we connected once, and the other networks already have a word for what we just did. ISO gave them the word. Overledger gave them the gate.`,
  ),
  ep(
    5,
    'lacchain',
    'LACChain, twenty twenty one',
    'Standards are written. Now the first public programme that tried them: Quant and IDB Lab announce Overledger for Latin America and the Caribbean.',
    'adam',
    '2026-09-12',
    '/programmes',
    'london',
    [
      {
        who: 'Quant',
        role: 'QuantNet product page',
        text: 'QuantNet: The Infrastructure of Money.',
      },
      {
        who: 'Kirat Rawel',
        role: 'Head of Sales — 9 July 2026',
        text: 'Synchronised settlement across jurisdictions is technically achievable today. The reason it is not the default is a coordination problem, not a capability problem.',
      },
    ],
    `First of February, twenty twenty one. Quant and LACChain, the IDB Lab programme, announce Overledger interoperability and tokenised cross-border payments for Latin America and the Caribbean. The grade on this desk is announced. It is a named programme in twenty twenty one.

That announcement matters because the Internet of Value was never going to be a London-only story. Cross-border value is where single-ledger dependency hurts first. A payment that has to become a message, then a correspondent, then another message, is the old internet of value — slow, expensive, and full of reconciliation.

Kirat Rawel, Head of Sales, ninth of July, twenty twenty six: Synchronised settlement across jurisdictions is technically achievable today. The reason it is not the default is a coordination problem, not a capability problem. And again, Kirat Rawel, Head of Sales: When a payment message moves seamlessly between institutions across jurisdictions using ISO 20022, that is real progress. But message delivery is not the same as settlement finality, it is just the communication of a transfer instruction.

LACChain is an early public attempt to put a gateway under that coordination problem. IDB Lab’s programme, Overledger as the interoperability layer, tokenised cross-border payments as the use case. We file the date. We file the partners. We do not inflate it into a twenty twenty six mandate.

QuantNet, on Quant’s product page, is the later bank-facing name for the same architecture. Quant, QuantNet product page: QuantNet: The Infrastructure of Money. And: QuantNet connects banks to tokenised money and digital assets through a single programmable gateway, enabling value movement across public and private networks, payment systems, and asset platforms with certainty and control.

From an announced corridor in twenty twenty one to a bank-facing gateway in twenty twenty five is one company’s walk. The next episodes name the labs and the live sterling.`,
  ),
  ep(
    6,
    'rosalind',
    'Project Rosalind',
    'A regional programme is live. Now the London lab: BIS Innovation Hub London and the Bank of England, twenty twenty three.',
    'adam',
    '2026-09-12',
    '/cbdc',
    'london',
    [
      {
        who: 'Gilbert Verdian',
        role: 'CEO and Founder — Oracle Blockchain blog, 12 February 2025',
        text: 'And for institutional clients, this is key, as it addresses the challenge of securely connecting, orchestrating and programming the movement of money and assets across multiple networks of value.',
      },
    ],
    `Project Rosalind is a twenty twenty three experiment. The Bank for International Settlements Innovation Hub in London, with the Bank of England, tested APIs for a retail central-bank digital currency. Quant says it was on the vendor team with UST. The BIS page records a concluded experiment.

That sentence has three jobs. It names the experiment. It names Quant’s own claim. It keeps Rosalind in twenty twenty three, where it lives.

A central-bank digital currency is a liability of the central bank. GBTD tokens, which we reach in episode eight, are liabilities of commercial banks. Rosalind sat on the CBDC side of that line. The Synchronisation Lab of February twenty twenty six, later in this series, sits adjacent to wholesale RTGS. Different objects. Same company walking through the places where the future of money is being designed.

Gilbert Verdian, CEO and Founder, Oracle Blockchain blog, twelfth of February, twenty twenty five: And for institutional clients, this is key, as it addresses the challenge of securely connecting, orchestrating and programming the movement of money and assets across multiple networks of value.

Rosalind was an API experiment for retail CBDC. The skill Quant says it brought is orchestration — connecting, programming, moving value across networks. That skill is the Overledger claim, reused wherever the client is a central bank, a commercial bank, or a market infrastructure.

Basel appears on our globe as bibliography: Project Agora, speeches on the singleness of money, wholesale CBDC research. London is where Rosalind happened, and Quant’s home. The pins mean places. The papers mean dates. The future of money is being written in both.`,
  ),
  ep(
    7,
    'rln',
    'The Regulated Liability Network',
    'An API experiment concludes. Now the rehearsal for live sterling: the twenty twenty four dress rehearsal GBTD sits on.',
    'adam',
    '2026-09-12',
    '/programmes',
    'sterling',
    [
      {
        who: 'Gilbert Verdian',
        role: 'CEO and Founder — Oracle Blockchain blog, 12 February 2025',
        text: 'We have partnered with Oracle not only to bring the concept of a unified ledger to life, but also to enable seamless interoperability for Oracle’s platform for implementations of assets and regulated networks such the Regulated Liability Network (RLN).',
      },
    ],
    `Before the Great British Tokenised Deposit, there was the Regulated Liability Network. UK Finance’s RLN phase in twenty twenty four is the dress rehearsal. Same problem: the singleness of commercial-bank money across institutions. Can a deposit at one bank be programmed, moved, and recognised at another, without becoming a different kind of money.

Gilbert Verdian, CEO and Founder, Oracle Blockchain blog, twelfth of February, twenty twenty five: Quant is delighted with the launch of Oracle’s Blockchain Platform Digital Assets Edition. We have partnered with Oracle not only to bring the concept of a unified ledger to life, but also to enable seamless interoperability for Oracle’s platform for implementations of assets and regulated networks such the Regulated Liability Network.

That is Verdian placing Overledger under RLN-shaped work on an Oracle, Hyperledger Fabric platform. The date is February twenty twenty five. GBTD, the live UK Finance selection, arrives in September the same year.

The idea is older than both. Commercial-bank money is already digital. What it has not been, at scale, is programmable across institutions with atomic settlement and a shared instruction. RLN is the industry attempt to keep the liability where it is — on the bank balance sheet — and still let the software run.

Quant, QuantNet product page: Built on the proven architecture underpinning GB Tokenised Deposits, UK RLN, it is seamless, compliant, and ready for global adoption.

So the company’s own product page draws a straight line: RLN, GBTD, QuantNet. Episode eight is that line arriving in public, with six bank names attached.`,
  ),
  ep(
    8,
    'gbtd',
    'GBTD — live sterling, programmed',
    'The rehearsal is done. Now the live show: twenty sixth of September, twenty twenty five. Six banks. Quant as technology partner.',
    'adam',
    '2026-09-12',
    '/programmes',
    'sterling',
    [
      {
        who: 'Gilbert Verdian',
        role: 'CEO of Quant — UK Finance GBTD announcement, 26 September 2025',
        text: 'Being selected for this project marks a pivotal step in the UK’s financial evolution. This milestone goes beyond improving payments, it’s about enabling new forms of programmable money that will fundamentally transform how value is moved and managed.',
      },
      {
        who: 'Gilbert Verdian',
        role: 'The three-layer digital money architecture, 23 April 2026',
        text: 'Tokenised deposits are ordinary commercial bank money, the M1/M2 deposits that fund the overwhelming majority of global economic activity, made programmable through distributed ledger technology.',
      },
      {
        who: 'UK Finance',
        role: 'GBTD live-pilot announcement, 26 September 2025',
        text: 'These tokenised deposits are a digital representation of traditional sterling commercial bank money.',
      },
      {
        who: 'Jana Mackintosh',
        role: 'Managing Director, UK Finance — 26 September 2025',
        text: 'This project is a powerful example of industry collaboration to deliver next generation payments for the benefit of customers and businesses - and an opportunity for the UK to lead globally in setting standards for tokenised money.',
      },
    ],
    `This is the live one. Twenty sixth of September, twenty twenty five. UK Finance selects Quant to provide the technology for live tokenised sterling deposits with Barclays, HSBC, Lloyds Bank, NatWest, Nationwide and Santander. EY and Linklaters support. Overledger and PayScript are named as the foundation.

The tokens are liabilities of those six commercial banks. The holder is owed by the bank. Quant supplies Overledger and PayScript. That is the partnership.

Gilbert Verdian, CEO of Quant, UK Finance GBTD announcement, twenty sixth of September, twenty twenty five: Being selected for this project marks a pivotal step in the UK’s financial evolution. This milestone goes beyond improving payments, it’s about enabling new forms of programmable money that will fundamentally transform how value is moved and managed. Our involvement underscores Quant’s leadership in digital finance, as we work alongside the UK’s leading institutions to build the infrastructure powering tomorrow’s economy.

Seven months later he writes the architecture essay. Gilbert Verdian, The three-layer digital money architecture, twenty third of April, twenty twenty six: Tokenised deposits are ordinary commercial bank money, the M1/M2 deposits that fund the overwhelming majority of global economic activity, made programmable through distributed ledger technology. And: Start at Layer 2. Tokenised deposits are the most mature, most deployed, and most regulatory-clear component. They are where institutional use cases live today.

That is the future of money stated as a starting point. Not a new coin. The deposits that already fund the economy, programmed.

UK Finance’s digital markets report of September twenty twenty six names GBTD as UK innovation. The Economic Secretary’s speech the same week names a DIGIT gilt in the first quarter of twenty twenty seven. We will film that landscape in episode twenty.

If you have been waiting for the moment programmable money left the whitepaper, this is the date. Six banks. One gateway. Sterling that can take an instruction.`,
  ),
  ep(
    9,
    'six-banks',
    'The six banks',
    'Barclays, HSBC, Lloyds, NatWest, Nationwide, Santander.',
    'adam',
    '2026-09-12',
    '/programmes',
    'sterling',
    [
      {
        who: 'Gilbert Verdian',
        role: 'CEO of Quant — UK Finance GBTD announcement, 26 September 2025',
        text: 'Our involvement underscores Quant’s leadership in digital finance, as we work alongside the UK’s leading institutions to build the infrastructure powering tomorrow’s economy.',
      },
    ],
    `Say the names the way UK Finance said them. Barclays. HSBC. Lloyds Bank. NatWest. Nationwide. Santander.

Those six are the GBTD cohort. Each token is that bank’s liability. The holder does not become a customer of Quant. The holder remains a customer of the bank that issued the deposit.

That is the design that lets a regulated system move. Programmability arrives without asking a supervisor to pretend a new issuer has appeared. The issuer is the bank you already know.

Around the cohort sit the institutions this desk also files. UK Finance convened the selection. The Bank of England runs the Synchronisation Lab we reach later. The BIS holds the Rosalind page. Murex puts tokenised deposits inside MX.3. Oracle names Overledger on a Fabric platform.

Gilbert Verdian, CEO of Quant, twenty sixth of September, twenty twenty five: Our involvement underscores Quant’s leadership in digital finance, as we work alongside the UK’s leading institutions to build the infrastructure powering tomorrow’s economy.

Working alongside is the correct verb. Technology partner. Overledger plus PayScript. EY and Linklaters in support.

When this desk prints letter tiles — B, H, L, N, N, S — those are the banks. When the live QNT chip moves in the header, that is the utility token of the gateway, priced by the market, licensed by the software. Two different objects on one page, because the future of money is a system, not a ticker.

Episode ten is how an asset is supposed to move from one network to another without being in two places at once.`,
  ),
  ep(
    10,
    'satp',
    'SATP — how assets move',
    'The banks are named. Now how the asset moves between networks: Secure Asset Transfer Protocol. IETF work. Two-phase commit inside stage three.',
    'adam',
    '2026-09-12',
    '/standards',
    'gateway',
    [
      {
        who: 'Dr Luke Riley',
        role: 'Head of Innovation — DLT interoperability options note, 11 November 2021',
        text: 'The future of Distributed Ledger Technology (DLT) is interoperability.',
      },
    ],
    `SATP is the Secure Asset Transfer Protocol. It is an IETF work item. ODAP was the twenty twenty name. Martin Hargreaves and Alex Chiriac appear as Quant authors. Others on the drafts include Thomas Hardjono of MIT, Rafael Belchior of Técnico Lisboa, and Ramakrishna of IBM Research.

Stage zero is pre-transfer verification — a context ID, identity checks, the FATF travel rule. Out of the core spec. Stage one is initiation. Gateways exchange claims and agree to commence. Stage two is lock assertion. The origin gateway signs that the asset is immobilised, because the other side may not be able to read a private ledger. Stage three is commitment. Classic two-phase commit lives here: prepare, then burn and mint. Both sides commit, or both abort.

Dr Luke Riley, Head of Innovation, twenty twenty one: The future of Distributed Ledger Technology is interoperability.

SATP is how interoperability becomes a protocol instead of a hope. Overledger can implement a SATP-shaped gateway. The protocol remains an IETF document.

Atomicity: the transfer commits on both networks or fails with no state change. Consistency: when it ends, the asset lives in exactly one network. Isolation: origin state is not modified by anyone else while locked. Durability: once committed, a gateway crash does not undo it.

That is the sound of the future of money when it is being careful. Not a bridge that hopes. A commit.

Crash recovery is a separate Belchior draft. Read the architecture before the core. Then read the core. Then look at Fusion, which is how Quant now ships a multi-ledger execution environment on top of the gateway.`,
  ),
  ep(
    11,
    'fusion',
    'Fusion — Layer 2.5',
    'A multi-ledger rollup. Trusted Node is who processes it.',
    'adam',
    '2026-09-12',
    '/technology',
    'gateway',
    [
      {
        who: 'Dr Luke Riley',
        role: 'Head of Innovation — Flow Applications, 21 May 2026',
        text: 'Overledger is Quant’s enterprise blockchain platform, the connectivity and orchestration layer that sits across public and private distributed ledger networks.',
      },
    ],
    `Fusion is Quant’s multi-ledger rollup. The company calls it Layer 2.5 — an execution environment that connects many networks at once. A twenty twenty six Japanese patent, Quant says, protects the multi-DLT token method behind it.

Trusted Node, in Quant’s tenth of September twenty twenty six essay, is the question of who processes the transaction. KYC-verified operators. Chosen jurisdictions. DORA Article twenty eight as the compliance test.

Dr Luke Riley, Head of Innovation, Flow Applications, twenty first of May, twenty twenty six: Overledger is Quant’s enterprise blockchain platform, the connectivity and orchestration layer that sits across public and private distributed ledger networks.

Fusion sits on that connectivity. Flow Applications are the workflows. PayScript is the language of the instruction. QuantNet is the bank-facing door.

The excitement — and I will use the word — is that a rollup across ledgers is how you stop asking every application to become a native citizen of every chain. You execute once. You settle where the liability lives.

Gilbert Verdian, The three-layer digital money architecture, twenty twenty six: Quant’s Overledger platform is the horizontal interoperability layer, a universal API gateway that any institution can connect to once, gaining the ability to transact across any distributed ledger and any legacy rail in the three-layer architecture.

Connect once. Transact across. That is Fusion’s job description in motion. Episode twelve is the language those transactions speak.`,
  ),
  ep(
    12,
    'payscript',
    'PayScript — money that takes an instruction',
    'The rollup is filed. Now the language at the account: Martin Hargreaves puts programmability at the account.',
    'adam',
    '2026-09-12',
    '/technology',
    'sterling',
    [
      {
        who: 'Martin Hargreaves',
        role: 'Chief Product Officer, Financial Services — 2 May 2025',
        text: 'Programmable payments present a transformative opportunity for financial transactions – enabling automation, customisation and greater control beyond the traditional payment mechanisms we have today.',
      },
      {
        who: 'Martin Hargreaves',
        role: 'Chief Product Officer, Financial Services — 2 May 2025',
        text: 'PayScript, our fully customisable, open standard language enables businesses to develop programmable workflows that improve the efficiency of payment processes by removing repetitive manual tasks.',
      },
    ],
    `Martin Hargreaves is Chief Product Officer, Financial Services. On the second of May, twenty twenty five, he writes the programmable payments note that this desk keeps next to the whitepaper.

Martin Hargreaves, Chief Product Officer, Financial Services: Programmable payments present a transformative opportunity for financial transactions – enabling automation, customisation and greater control beyond the traditional payment mechanisms we have today.

He makes it simple. Martin Hargreaves: In simple terms, programmable payments are automated payments that are triggered when certain conditions are met.

Then he moves the intelligence. Martin Hargreaves: We’re proposing a new model where programmability is embedded at the account level, regardless of the type of funds, allowing for greater flexibility and enabling customers to select payment methods on a per-transaction basis, without being constrained by predefined functionality.

And he names the language. Martin Hargreaves: PayScript, our fully customisable, open standard language enables businesses to develop programmable workflows that improve the efficiency of payment processes by removing repetitive manual tasks.

GBTD names PayScript as foundation beside Overledger. That is why this film sits after the six banks. The deposits are the liability. The gateway is the path. PayScript is the instruction.

The future of money, in this telling, is an account that can take a condition. Invoice paid when goods scan. Margin called when a price prints. A treasury moving at the speed of the rule, not the speed of the email.

That is worth a British reporter raising her voice a little. The banks already hold the money. The software is catching up.`,
  ),
  ep(
    13,
    'flow-agents',
    'Flow Applications — humans and agents, same steps',
    'Money takes an instruction. Now who can call the steps: Dr Luke Riley’s workflows, callable by a person or a model.',
    'adam',
    '2026-09-12',
    '/technology',
    'future',
    [
      {
        who: 'Dr Luke Riley',
        role: 'Head of Innovation — Flow Applications, 21 May 2026',
        text: 'Flow Applications are where Overledger’s network connectivity becomes something you can ship: pre-built, reusable workflows that any interface can consume from day one.',
      },
    ],
    `Twenty first of May, twenty twenty six. Dr Luke Riley, Head of Innovation, publishes Flow Applications.

Dr Luke Riley, Head of Innovation: Flow Applications are where Overledger’s network connectivity becomes something you can ship: pre-built, reusable workflows that any interface can consume from day one.

And: A Flow Application is a complete business workflow, bridging assets, executing payments, deploying contracts, managing permissions, hosted on Overledger and ready to consume.

Every Overledger workflow, in that note, auto-exposes MCP tool definitions — natural-language hints, risk flags, idempotency. Claude Desktop, Cursor, or a headless agent can execute the same steps as Quant Connect.

That is the sentence where the future of money meets the future of software. The bank does not write the workflow twice. The agent does not get a secret second API. The instruction is the same.

Thomas Hardjono’s work on authenticated delegation — including the ICML twenty twenty five position that AI agents need authenticated delegation — is the constraint beside that excitement. An agent that pays must carry an auditable authority, not a key in a prompt.

MIT SERC, the Social and Ethical Responsibilities of Computing, sits in the landscape of that argument. This desk files it as landscape. The constraint still applies to Flow and to x402.

Riley again, twenty twenty one, on why the gateway category: We explain why we think that the API gateway categorisation is the best approach, and why Quant’s Overledger is the leading solution in this category.

Ship the workflow. Let the interface be a human or a model. Keep the audit. That is episode thirteen.`,
  ),
  ep(
    14,
    'x402',
    'x402 — Payment Required, twenty twenty six',
    'Agents can call workflows. Now how software pays software: HTTP 402, reserved since nineteen ninety seven, revived for software that pays software.',
    'adam',
    '2026-09-12',
    '/technology',
    'future',
    [
      {
        who: 'Quant',
        role: 'About Quant',
        text: 'Ready to redefine how money works for you?',
      },
    ],
    `HTTP 402, Payment Required, has been reserved since nineteen ninety seven. It sat unused in the web stack for a generation. x402, hosted at the Linux Foundation, revives it so software can pay software. Quant is a general member.

Quant’s published claim is that Fusion Layer 2.5 is x402-ready from day one, and that the missing piece is settling those agent payments in tokenised bank money rather than only in unregulated tokens.

Listen to that twice. Agents will pay. The open question is what they pay in. Quant’s answer is the middle band of Verdian’s diagram: commercial-bank money, programmed.

Quant, About Quant: Ready to redefine how money works for you?

The company page is allowed a slogan. This desk translates it. Money that works is money that can answer a machine without leaving the regulated perimeter.

Hardjono’s delegation papers are again the brake pedal. An agent with a payment method and no authentic delegation is a story we already know the ending of. Flow Applications plus x402 plus tokenised deposits is the stack Quant is arguing for: the workflow, the web status code, the bank liability.

That is a vision of the future of money I can say with energy, because the pieces are named. Linux Foundation for the code. IETF for SATP. UK Finance for the deposits. Overledger for the gate.`,
  ),
  ep(
    15,
    'oracle-fabric',
    'Oracle, Fabric, a unified ledger',
    'Payment rails are named. Now a platform that size writing Overledger into its own sentence: February twenty twenty five. Oracle names Overledger on a Hyperledger Fabric platform.',
    'adam',
    '2026-09-12',
    '/programmes',
    'gateway',
    [
      {
        who: 'Gilbert Verdian',
        role: 'CEO and Founder — Oracle Blockchain blog, 12 February 2025',
        text: 'Quant is delighted with the launch of Oracle’s Blockchain Platform Digital Assets Edition.',
      },
    ],
    `February twenty twenty five. Oracle Blockchain Platform Digital Assets Edition. Fabric underneath. Besu also in the family. Oracle’s own blog names Quant Overledger as the orchestration layer for cross-ledger, two-phase workflows.

Gilbert Verdian, CEO and Founder, Oracle Blockchain blog, twelfth of February, twenty twenty five: Quant is delighted with the launch of Oracle’s Blockchain Platform Digital Assets Edition. We have partnered with Oracle not only to bring the concept of a unified ledger to life, but also to enable seamless interoperability for Oracle’s platform for implementations of assets and regulated networks such the Regulated Liability Network.

Linux Foundation software underneath. Quant gateway across. New York is the markets pin on our globe.

Two-phase workflows on that blog are the same family of idea as SATP’s stage three. Prepare. Commit. The asset in one place when you are done.

This is how an enterprise stack actually looks. Not a new chain for Oracle’s clients. A Fabric platform they already understand, and a gateway that can talk to the other networks those clients still have to live with.

Episode sixteen is the capital-markets twin. Paris. Murex. MX.3.`,
  ),
  ep(
    16,
    'murex',
    'Murex — programmable markets',
    'Oracle is the operations plane. Now Paris: twenty fifth of March, twenty twenty six. Tokenised deposits inside MX.3.',
    'adam',
    '2026-09-12',
    '/programmes',
    'sterling',
    [
      {
        who: 'Gilbert Verdian',
        role: 'Founder and CEO — Murex newsroom, 25 March 2026',
        text: 'The next generation of capital markets infrastructure will not replace what works. It will make what works programmable.',
      },
    ],
    `Twenty fifth of March, twenty twenty six. Murex and Quant announce a partnership to put tokenised deposits and digital-bond settlement inside MX.3, the cross-asset platform used by more than three hundred institutions.

Gilbert Verdian, Founder and CEO, Murex newsroom, twenty fifth of March, twenty twenty six: Banks and capital markets firms know tokenization is happening. The question they are working through is how to operationalize it without compromising the risk management, compliance and operational resilience they have spent decades building.

Then the line this series could be named after. Gilbert Verdian, Founder and CEO: The next generation of capital markets infrastructure will not replace what works. It will make what works programmable.

That is the whole Quant vision in one breath. Keep the system that already has the risk book, the compliance desk, the sixty thousand users. Teach it an instruction.

Alex Chiriac’s public bio lists connectors under Overledger including Hyperledger Fabric, Corda, Polkadot and the XRP Ledger. Murex is the named capital-markets integration: one connector, many ledgers, inside a system the industry already runs.

Sibos 2026 puts Quant and Murex on a Discover Stage, talking programmable settlement. The next episode is about trust: who processes the transaction.

If you want to know whether the future of money is a demo or a desk, look at MX.3. That is a desk.`,
  ),
  ep(
    17,
    'dentsu',
    'Dentsu Soken, Tokyo',
    'Paris is live. Now Tokyo: fourteenth of January, twenty twenty six. A named programme in Japan.',
    'adam',
    '2026-09-12',
    '/programmes',
    'future',
    [
      {
        who: 'Quant',
        role: 'Company value — Ambition',
        text: 'The scale of a task won’t deter us when we believe it will take us closer to our vision.',
      },
    ],
    `Fourteenth of January, twenty twenty six. Dentsu Soken, Tokyo. A named Quant programme in Japan. On this globe Tokyo is a programme, the way London is a programme and Paris is a programme.

Quant’s own note on that announcement lists prior regulated pilots. We file Quant’s sentence as Quant’s sentence. The pin means a named partner on a named date.

Quant, Company value — Ambition: The scale of a task won’t deter us when we believe it will take us closer to our vision. Every problem is an opportunity. Every obstacle is a chance to take a calculated risk and question assumptions. In short, we’re not afraid to think big.

The Internet of Value has to be a multi-city story or it is a pamphlet. Tokyo is how this desk remembers that. Dentsu Soken is the fourteenth of January. Murex is the twenty fifth of March. The Bank of England lab is February. Sibos 2026 is the last week of September.

Dentsu, Murex, Oracle, LACChain, Sibos — these are sourced programme arcs. They are how a gateway company looks when it is walking.

Episode eighteen is the lab next to RTGS.`,
  ),
  ep(
    18,
    'sync-lab',
    'The Synchronisation Lab',
    'Tokyo practises the same design. Now home: February twenty twenty six. Simulated RT2. Quant as a Synchronisation Operator.',
    'adam',
    '2026-09-12',
    '/cbdc',
    'london',
    [
      {
        who: 'Gilbert Verdian',
        role: 'The three-layer digital money architecture, 23 April 2026',
        text: 'The Bank of England’s Synchronisation Lab, in which Quant participates as a Synchronisation Operator, is testing atomic multi-party settlement over the existing RTGS synchronisation capability, where QuantNet coordinates cross-ledger transactions with the GBP leg settling through RTGS.',
      },
    ],
    `February twenty twenty six. The Bank of England’s Synchronisation Lab. Simulated RT2. Quant’s own note files the participation.

Gilbert Verdian, The three-layer digital money architecture, twenty third of April, twenty twenty six: The Bank of England’s Synchronisation Lab, in which Quant participates as a Synchronisation Operator, is testing atomic multi-party settlement over the existing RTGS synchronisation capability, where QuantNet coordinates cross-ledger transactions with the GBP leg settling through RTGS.

That is a long sentence and every clause earns its keep. Synchronisation Operator. Atomic multi-party settlement. Existing RTGS capability. QuantNet coordinating. Sterling leg through RTGS.

Layer one in Verdian’s diagram is wholesale central-bank money and RTGS finality. The lab sits against that layer. GBTD sits in layer two, commercial-bank deposits. Different liabilities. One conversation.

Verdian again, same essay: The three-layer architecture functions as a coherent system only when all three layers can communicate with each other and with the legacy infrastructure, including RTGS, SWIFT, Faster Payments, and Open Banking, that will continue to process the majority of financial transactions for years alongside the new architecture.

The majority of financial transactions will still run on the rails we already have. The future of money is those rails, speaking. The lab is where a gateway practises the accent.`,
  ),
  ep(
    19,
    'sibos-trusted',
    'Trusted Node: Who Processes Your Transaction',
    'The lab is simulated. Now the real question: who processes your transaction — and how do you know you can trust them?',
    'adam',
    '2026-09-12',
    '/news',
    'london',
    [
      {
        who: 'Quant',
        role: 'Company value — Trust',
        text: 'We trust each other, we engineer trust into our solutions, and we work hard every day to earn the trust of our clients and partners.',
      },
    ],
    `Tenth of September, twenty twenty six. Quant publishes The Trusted Node Program: Who’s processing your transaction? KYC-verified operators. Chosen jurisdictions for Fusion. DORA Article twenty eight as the compliance test. A company essay on who processes the transaction.

Quant, Company value — Trust: Fundamental to a prosperous economy, trust also lies at the heart of our company. Indeed, we believe it is the bedrock of a healthy society committed to equality and fairness. We trust each other, we engineer trust into our solutions, and we work hard every day to earn the trust of our clients and partners.

Trusted Node is that value turned into an operating model. If Fusion is a multi-ledger rollup, someone has to run the node. Quant is naming who, and under which rule.

Here is why that matters. A transaction on a rollup is only as trustworthy as the operator running it. So Quant names the operators, checks them — know your customer, chosen jurisdictions — and tests them against DORA Article twenty eight, the European rule on third-party risk. Trust, in this episode, is not a feeling. It is a checklist with names on it.

That is the whole point of this episode. Not the fair, not the stand, not the calendar. Who processes your transaction — and how do you know you can trust them?

This desk will be reading the wire the way we read it every week: headlines that name Quant, Overledger, or QNT. Official voices: at quantnetwork, at OverledgerDev, at gverdian.

Episode twenty is the decade ahead — DIGIT, deposits, and the sentence Verdian already wrote.`,
  ),
  ep(
    20,
    'future-money',
    'The decade ahead',
    'Now the decade ahead: DIGIT in twenty twenty seven. Deposits that take an instruction. A gateway that already exists.',
    'adam',
    '2026-09-12',
    '/vision',
    'future',
    [
      {
        who: 'Gilbert Verdian',
        role: 'The three-layer digital money architecture, 23 April 2026',
        text: 'Start at Layer 2. Tokenised deposits are the most mature, most deployed, and most regulatory-clear component. They are where institutional use cases live today.',
      },
      {
        who: 'Gilbert Verdian',
        role: 'Founder and CEO — Murex newsroom, 25 March 2026',
        text: 'The next generation of capital markets infrastructure will not replace what works. It will make what works programmable.',
      },
      {
        who: 'Paolo Tasca',
        role: 'Frontiers in Blockchain, 2020',
        text: 'I, therefore, invite all the operators and stakeholders who are building the new digital economy to work together to build an open, accessible, and secure IoV for an equitable global economy.',
      },
      {
        who: 'UK Finance',
        role: 'GBTD live-pilot announcement, 26 September 2025',
        text: 'These tokenised deposits are a digital representation of traditional sterling commercial bank money. They retain the trust and regulatory protections of conventional deposits, while offering benefits such as enhanced speed and fraud protection.',
      },
      {
        who: 'Jana Mackintosh',
        role: 'Managing Director, UK Finance — 26 September 2025',
        text: 'This project is a powerful example of industry collaboration to deliver next generation payments for the benefit of customers and businesses - and an opportunity for the UK to lead globally in setting standards for tokenised money.',
      },
    ],
    `We end where the calendar is still warm. On the eighth of September, twenty twenty six, the Economic Secretary to the Treasury speaks at UK Finance. The speech names a DIGIT gilt in the first quarter of twenty twenty seven, and wholesale digital markets. UK Finance’s report the same week names GBTD as UK innovation.

Gilbert Verdian, The three-layer digital money architecture, twenty third of April, twenty twenty six: Start at Layer 2. Tokenised deposits are the most mature, most deployed, and most regulatory-clear component. They are where institutional use cases live today.

Gilbert Verdian, Founder and CEO, Murex newsroom, twenty fifth of March, twenty twenty six: The next generation of capital markets infrastructure will not replace what works. It will make what works programmable.

Paolo Tasca, Frontiers in Blockchain, twenty twenty: I, therefore, invite all the operators and stakeholders who are building the new digital economy to work together to build an open, accessible, and secure IoV for an equitable global economy.

That is the future of money as this desk can state it from the record. Commercial-bank sterling, programmed, at six UK banks. A gateway operating system archived in twenty eighteen. A utility token burned down and licensed. An IETF protocol for moving an asset once. A Layer 2.5 rollup. A language called PayScript. Workflows an agent can call. Oracle on Fabric. Murex in MX.3. A lab beside RTGS.

QNT is how the network is metered. Overledger is how the networks speak. The banks still owe the holder. The instruction is new.

The people named, the titles attached, the dates on the page. This is QNT Desk. The Internet of Value is already here. The next episodes explain the pieces one by one — tokenisation, tokenised deposits, programmable money, agents, the clearing house, the big stages, the founder, and the markets themselves.`,
  ),
  ep(
    21,
    'tokenisation',
    'Tokenisation, explained simply',
    'What tokenisation actually is: a digital twin of something real, that can move at the speed of software.',
    'adam',
    '2026-12-08',
    '/technology',
    'gateway',
    [
      {
        who: 'Quant',
        role: 'About Quant',
        text: 'Leading pioneers in unlocking the power of programmable money.',
      },
    ],
    `Tokenisation is one of those words that sounds complicated and turns out to be simple. It means taking something real, something that already has value, and representing it as a digital token on a ledger. That is the whole idea. The token is not the thing itself. It is a digital record that says who owns the thing, and it can be moved, split, and settled like a digital file.

Think of a house. Today, owning a share of a house means paperwork, solicitors, a land registry entry, and weeks of waiting. Tokenisation does not change who owns the house. It changes how ownership is recorded and moved. The house is valued, the ownership is recorded as tokens on a ledger, and those tokens can be transferred to someone else. The record is the point. If the record is trustworthy, the transfer is trustworthy.

So how does it work, step by step? There are four steps, and they always happen in the same order. First, the asset. That can be almost anything with value: a bond, a fund, a deposit, a shareholding, a piece of real estate, a carbon credit, even a currency. Second, the token. A digital token is created to represent that asset, or a share of it. The token carries the rules: who can hold it, what rights it gives, and what has to happen before it can move. Third, the ledger. The token lives on a ledger, a shared record that the parties involved can all see and check. The ledger is what stops the same token being spent twice, and it keeps a full history of every move. Fourth, the transfer. The token moves from one account to another, and when it moves, ownership moves with it. If money is part of the deal, the money can move at the same moment, so neither side is left waiting on the other.

Why does any of this matter? Start with institutions, the banks, asset managers and market firms. For them, tokenisation is about speed, cost and access. A bond that takes days to settle can settle in minutes. A fund that only large investors could buy can be split into smaller pieces, so more people can invest. Records that had to be reconciled between five different systems can sit on one shared record instead.

For normal, everyday people, the benefits are quieter but just as real. You probably will not notice tokenisation happening, and that is the point. A remortgage that used to take weeks of chasing paperwork can complete with funds released automatically once the transfer is confirmed. That is not a guess about the future. It is what happened in the first live tokenised deposit transactions in the UK, which the episode on tokenised deposits covers in detail. Buying a share of something expensive, a property fund or a bond, can become possible in smaller amounts. Sending money or settling a purchase can happen at the weekend, not just on a weekday between six in the morning and six in the evening.

None of this is automatic, and it is worth being honest about the limits. A token is only as good as the legal rights behind it. If the token says you own part of a building, the law has to agree, and the building has to actually exist. A ledger does not fix a bad asset. And tokenisation on its own does not connect one ledger to another. That is a separate problem, interoperability, and it is the reason this series keeps coming back to it. A token trapped on one ledger is just a newer version of a walled garden.

So how does global adoption start? It starts the way it has started: with the institutions that already move the most value. In October twenty twenty six, the DTCC, the American company that clears and settles most United States equity and bond trades, opened its tokenisation service to clients. Twenty participants signed up at launch, with thirty four securities eligible. A security held at the DTCC can be minted as a token and delivered to a wallet the client picks, and the token keeps the legal and economic rights of the security behind it. The DTCC did not throw its old system away. It kept the securities in custody and added token mobility on top. That is the pattern everywhere: the big market firms adopt tokenisation by adding it to what already works, not by replacing everything at once.

The same pattern shows up in the numbers. By early twenty twenty six, tokenised real world assets had crossed one hundred billion dollars in value. That is still small next to the whole financial system, but it is no longer an experiment. It is a market, growing one use case at a time: a fund here, a bond there, a deposit somewhere else.

Here is the simple version to carry with you. Tokenisation takes something real and gives it a digital twin that can move like information. The asset comes first, the token represents it, the ledger records it, and the transfer moves it.

Thanks for listening. More from QNT Desk soon.`,
  ),
  ep(
    22,
    'tokenised-deposits',
    'Tokenised deposits, explained simply',
    'A tokenised deposit is still a deposit. The bank still owes you the money — what changes is what it can do.',
    'adam',
    '2026-12-08',
    '/vision',
    'sterling',
    [
      {
        who: 'Jana Mackintosh',
        role: 'Managing Director, UK Finance — 26 September 2025',
        text: 'This project is a powerful example of industry collaboration to deliver next generation payments for the benefit of customers and businesses - and an opportunity for the UK to lead globally in setting standards for tokenised money.',
      },
    ],
    `A tokenised deposit is the most ordinary thing in this whole series, and that is exactly why it matters. It is your bank deposit, the money already sitting in your account, recorded as a token on a programmable ledger instead of in a traditional bank database. It is still your money, still a claim on your bank, and it keeps the same deposit protections as an ordinary account. What changes is what the money can do.

Today, your deposit is electronic money. It moves by push and pull: a payment is pushed out, or pulled in by direct debit. It works, but it is dumb. It cannot carry instructions with it. It cannot wait for a condition and then move by itself. A tokenised deposit can. The money carries its own rules, so a payment can be set to happen only when something else has happened first.

Here is how it works in practice. Your bank issues a token that represents your deposit, one token for one pound, say. That token lives on a shared ledger that your bank and other banks can use together. When you pay someone, the token moves, and your bank updates your balance to match. Nothing about the value changes. A pound is still a pound. What changes is the plumbing underneath: the payment can be instant, it can happen at any hour, and it can carry conditions.

The best way to understand it is through the first time it was used for real customers. In September twenty twenty five, UK Finance, the trade body for UK banks, selected Quant to build the platform for a pilot called the Great British Tokenised Deposit, with six banks: Barclays, HSBC, Lloyds, NatWest, Nationwide and Santander. Monzo joined as the seventh bank in January twenty twenty six. Then, on the twenty fourth of September, twenty twenty six, UK Finance announced the first live customer transactions using tokenised sterling deposits. Two remortgage completions and a consumer marketplace payment. In the remortgages, the funds were locked and released automatically once the property transfer was confirmed. Nobody had to chase anyone. The money moved when the condition was met.

So what changes for a business? Three things. First, cash stops sitting idle. Money trapped in one account while it is needed in another is one of the oldest problems in treasury, and tokenised deposits let a company move it automatically, around the clock, instead of waiting for someone to make a phone call. Second, payments become part of the workflow, not a separate step after it. A payment can be tied to a delivery, a contract, or a stock level, and it happens when the workflow says so. Third, settlement can be synchronised. In the Bank of England Synchronisation Lab, Quant showed how a corporate's money could move between accounts at different banks as one coordinated instruction, instead of several separate transfers where one leg might move and the other might not.

What changes for a normal person? Less, and that is a good thing. Your bank account looks the same. Your balance is the same. Your deposit protection is the same. The difference is what happens behind the scenes when you do something that used to involve waiting. A remortgage completes without the money sitting in limbo. A marketplace purchase holds your payment safely until the item arrives. A subscription or a bill could be set to pay only when the service is delivered. The banks and the people building this say the same thing: tokenised deposits work best when customers never notice them. The plumbing changes; the experience just gets smoother.

It helps to be clear about what a tokenised deposit is not, because it gets mixed up with two other kinds of digital money. It is not a stablecoin. A stablecoin is issued by a private company, not a bank, and you rely on that company's reserves and management. A tokenised deposit is a claim on a regulated bank. And it is not a central bank digital currency. A retail CBDC would be a direct claim on the central bank, digital cash. That does not exist in the UK yet. A tokenised deposit sits in between: ordinary bank money, made programmable.

There are honest limits. The service is not yet available at scale. No transaction values were disclosed for those first live transactions, and no date was given for general customer availability. The pilot began with six banks and grew to seven, and the next steps were more tests, including settling digital assets with tokenised customer money. This is real, but it is early. It is a pilot becoming a product, not a finished system.

Still, the direction is clear. Banks would rather build on the deposits they already hold than watch money leave for private tokens, and the Bank of England has said much the same. The money you already trust, your deposit at a regulated bank, is the money being made programmable first. That is why tokenised deposits are the quiet centre of this whole story. Not a new currency. The old currency, finally able to follow instructions.

Thanks for listening. More from QNT Desk soon.`,
  ),
  ep(
    23,
    'programmable-money',
    'Programmable money, explained simply',
    'Money with an instruction attached: pay when the delivery arrives, release the deposit when the work is done.',
    'adam',
    '2026-12-08',
    '/technology',
    'future',
    [
      {
        who: 'Martin Hargreaves',
        role: 'Chief Product Officer, Financial Services — 2 May 2025',
        text: 'Programmable payments present a transformative opportunity for financial transactions – enabling automation, customisation and greater control beyond the traditional payment mechanisms we have today.',
      },
    ],
    `Programmable money is money that can follow instructions. That is the whole definition, and everything else is detail. Today's money can be pushed or pulled, and that is about it. Programmable money can wait, check, split, release, and report back, all by itself, because the instructions travel with the money.

Gilbert Verdian put it in the simplest terms in a short interview about QuantFlow. Money today, he said, uses a design made sixty years ago that has barely changed. It is binary. It does two simple things, a push and a pull. Programmable money is different because, for the first time, money can do multiple things. It can understand a language, understand instructions, and act on your behalf to automate business processes. His vision was that money should work like information: available globally, instant, and able to understand what it needs to do.

The language he was talking about is called PayScript. It is the language Quant built so that businesses, banks and consumers can program money, talk to money, and instruct it to automate things. A QuantFlow film puts it as a slogan: your money, your rules. Strip away the slogan and the meaning is plain. The rules are written into the payment, and the payment enforces them.

The clearest example is also the oldest one. A buyer locks money, the seller ships the goods, the buyer confirms they arrived, and signing with the delivery company releases the money. That use case was described in Quant's Tomorrow's Money film, and it was built for real in Project Rosalind, the Bank of England and Bank for International Settlements experiment on retail central bank digital currency. In Rosalind, Quant built the escrow technology, and participants including the Central Bank of Canada, Amazon, Barclays and Mastercard used it to create new types of payments and flows. Lock the money, check the condition, release the money. That three-step pattern is the heart of programmable money.

Now run through the worked examples, because this is where it stops being abstract. Pay on delivery: you buy something online, your money is locked, and it only reaches the seller when delivery is confirmed. If the item never arrives, the money comes back. No dispute, no chase, no waiting weeks for a refund. Escrow: two businesses agree a deal, the money sits in a locked state neither side controls alone, and it releases when both sides have done what they agreed. Wages: payroll runs itself. A company sets the rules once, hours, rates, tax, payday, and the payments happen automatically, on time, every time. Subscriptions: instead of a fixed charge every month whether you used the service or not, billing adjusts to usage. Use more, pay more. Use less, pay less. The subscription follows the service instead of the calendar.

For institutions, the benefits are bigger and more boring, which is usually a good sign. A bank can automate the steps of a transaction that people currently do by hand: financial crime checks, availability of funds, release conditions. Verdian made this point in twenty twenty four: truly digital money programmes the steps of a transaction into the money itself. That removes manual approvals and delays, cuts the cost of each payment, and leaves an audit trail, because every step is recorded. For a business, that means fewer errors, less cash sitting idle, and treasury work that happens overnight instead of waiting for Monday morning.

For everyday people, the benefit is control. Money that can wait is money that cannot be taken early. Money that can check a condition is money that cannot be spent on the wrong thing by mistake. A parent could set a child's spending money so it only works for transport and lunch, not for anything else. A household budget could split itself the moment wages arrive: rent to the landlord, bills to the suppliers, savings to the savings account, all without anyone remembering to do it. The money does what you told it to do, and nothing else.

But there are limits, and they matter. First, programmable money is only as good as the rules written into it. A badly written rule can lock money that should have been released, or release money that should have stayed locked. That is why the institutions building this insist on controls, audit trails and human oversight. Second, the money still needs a home. Programmability does not change who owes you the money. A programmable bank deposit is still a bank deposit. A programmable stablecoin is still a claim on a private issuer. The programming is the feature, not the backing. Third, none of this works if the systems cannot talk to each other. A payment that is programmable on one ledger and dumb on the next is only half programmable. That is why the same names keep appearing in this series: interoperability, standards, and the shared rails underneath.

So when you hear programmable money, think of a payment with a brain, or at least with a checklist. It waits for the delivery. It checks the balance. It splits itself between the bills. And when the conditions are met, it moves, on its own, at any hour, without anyone having to remember. That is the idea. The rest is engineering.

Thanks for listening. More from QNT Desk soon.`,
  ),
  ep(
    24,
    'ai-agents',
    'AI agents that pay, explained simply',
    'Software that acts for you needs money that software can use. Agents, x402, and the rules that keep them honest.',
    'adam',
    '2026-12-08',
    '/technology',
    'gateway',
    [
      {
        who: 'Dr Luke Riley',
        role: 'Head of Innovation — 21 May 2026',
        text: 'Flow Applications are where Overledger’s network connectivity becomes something you can ship: pre-built, reusable workflows that any interface can consume from day one.',
      },
    ],
    `Imagine you ask a computer program to do a job for you, and it needs to pay for something along the way. Not you paying. The program itself, paying another program, on your behalf, while you get on with your day. That is what an AI agent that pays is. It is a piece of software that can act, and part of acting is spending money.

First, the agent has to be able to call a proper workflow, a bank-grade job like checking a balance or moving funds. At Quant that piece is called Flow Applications, and the wider industry calls the connection method MCP. Second, the agent has to be able to pay for something on the internet. That piece is called x402. Third, the payment itself has to be real, regulated money. That piece is the tokenised deposit. Workflow, payment, money. If any one of the three is missing, the agent stays in a demo and never reaches real life.

Start with x402, because it has the best story. When the web was being built, the people who wrote the rules for it left a gap. The web's language, HTTP, has status codes, little numbers that say what happened. Four zero four means the page was not found. Four zero two was set aside to mean payment required. It was written into the rules and then never used, for almost thirty years. In July twenty twenty six, the x402 Foundation was launched, hosted by the Linux Foundation, to finally use it. The idea is simple. An agent asks a website for something, a piece of data, a service, a file. The website answers with four zero two, payment required, and says how much. The agent pays, and the website hands over what was asked for. Coinbase contributed the protocol, and Quant joined the foundation in July twenty twenty six as a general member. Quant's position, stated in its own note at the time, is that Fusion, its multi-ledger rollup, is x402-ready out of the box, and that agent payments should settle in tokenised bank money, not only in unregulated tokens. That last part is the argument that matters. An agent can already pay in a cryptocurrency. The question is whether it can pay in the same regulated bank money that businesses already use. That is what Quant is trying to make possible.

So how does an agent actually pay, step by step? You give the agent a job and a limit. Find the cheapest way to move this money, or keep my treasury topped up, and do not spend more than this amount without asking me. The agent checks what is available, picks a service, and makes a request. The service answers with a price. The agent pays from the money you authorised, using a tokenised deposit, and the service delivers.

That trust question is where the honest limits come in. A research paper from MIT, by Thomas Hardjono and Mark South, published in twenty twenty five, sets out the rule that matters most: an agent must carry authenticated, authorised, auditable delegation. In plain English, the agent must prove who it is acting for, it must only do what that person actually allowed, and there must be a record that can be checked afterwards. A person grants a scope, not a key left in a prompt. That is the difference between an assistant and a runaway. If an agent can spend without a limit, without a record, and without a way to stop it, it is not a product. It is a liability.

The industry is building with that limit in mind. At Sibos in twenty twenty six, Quant and Capgemini demonstrated an agentic treasury system together. An AI agent watched a company's liquidity, and when it spotted a shortfall, it acted. A small shortfall, the agent fixed on its own. A large shortfall, the agent recommended a funding action and waited for a human to approve it before Quant moved the money using tokenised deposits. That is the shape of how this will work in real life: the agent does the routine work, and the human keeps the big decisions. Capgemini built the alerts, the agent decisioning and the approval experience. Quant built the tokenised deposit issuance, the workflow and the policy engine underneath.

But be clear about what is not true yet. Agents are not clearing sterling at a high street bank today. The three pieces, the workflow, the payment, and the regulated money, have been demonstrated together, but they have not been put into general production. The x402 work is real, the foundation exists, the members are real, and the demos are real. The everyday product is still being built. Anyone who tells you agents are already running the financial system is selling something.

Here is the simple version. An AI agent that pays is software that can do a job and settle the bill itself, within limits you set, with a record you can check. x402 is how it pays on the internet. Flow Applications are how it calls a proper banking workflow. Tokenised deposits are how the payment stays real, regulated money. And the rule that holds it all together is that the agent acts for you, only as far as you allowed, and always on the record.

Thanks for listening. More from QNT Desk soon.`,
  ),
  ep(
    25,
    'clearing-house-deal',
    'The Clearing House deal',
    'The Clearing House chose Quant to carry tokenised deposits. What a clearing house does, and why a small blockchain company.',
    'adam',
    '2026-12-08',
    '/programmes',
    'london',
    [
      {
        who: 'Quant',
        role: 'Company value — Trust',
        text: 'We trust each other, we engineer trust into our solutions, and we work hard every day to earn the trust of our clients and partners.',
      },
    ],
    `On the twenty fourth of September, twenty twenty six, two announcements landed on the same day. In the UK, seven banks completed the first live customer transactions using tokenised deposits. In the United States, The Clearing House selected Quant to power its On-Chain Money Initiative. This episode is about the second one, and to understand it, you first have to understand what a clearing house actually does.

A clearing house sits between a trade being agreed and it being finally settled, and it does five jobs. First, trade capture and matching: checking both sides agree on what was traded, how much, and at what price. Second, novation: the original contract between buyer and seller is replaced by two contracts, one between the buyer and the clearing house, and one between the seller and the clearing house. The clearing house becomes the buyer to every seller and the seller to every buyer. Third, netting: instead of settling every trade one by one, each member's net obligation is calculated. If a firm bought a thousand shares and sold eight hundred of the same stock, it nets to two hundred. Fourth, margining: members post collateral, upfront and daily, so losses can be absorbed. Fifth, settlement and default management: if a member fails, losses are absorbed in a set order, the defaulter's margin first, then its fund contribution, then the clearing house's own capital, then the surviving members. The point of all five jobs is the same. One failure should not freeze the whole market.

But here is a twist that catches almost everyone out. The Clearing House, the one in this story, is not a securities clearing house at all. It is a bank-owned payments company, the oldest banking association and payments company in the United States, founded in eighteen fifty three. It runs payment networks, not a stock exchange clearer. Its two big systems are CHIPS, the Clearing House Interbank Payments System, the largest private-sector dollar clearing and settlement network in the world, moving about two trillion dollars each business day, and the RTP network, the real-time payments network launched in November twenty seventeen, the first new core payment rail in the United States in more than forty years, settling within seconds, around the clock. In July twenty twelve, it was designated a systemically important financial market utility, which means it gets enhanced oversight. This is the plumbing of the American dollar.

In June twenty twenty six, The Clearing House first announced its On-Chain Money Initiative, with seventeen participating institutions named, including Bank of America, BNY, Citi, HSBC, J.P. Morgan Payments, PNC, Truist, U.S. Bank and Wells Fargo. The idea is a network to clear and settle tokenised deposits between banks. Then, on the twenty fourth of September, it selected Quant to provide the interoperability, orchestration and transaction-management layer for that network, connected to the RTP and CHIPS payment networks, so banks keep the rails they already rely on. Availability to participating institutions is expected in the first half of twenty twenty seven, with the first real transactions targeted for the second quarter of twenty twenty seven, according to reporting of the Clearing House president's public remarks.

First, Quant had already done this exact job, three times over. Project Rosalind, with the Bank of England and the Bank for International Settlements, testing retail central bank digital currency. The UK Regulated Liability Network, with R3, building programmability across forms of money. And the Great British Tokenised Deposit platform, live with real customers on the very same day as the Clearing House announcement. A small company with a live record beats a large company with a slide deck.

Second, the job is interoperability, and that is what Quant was built for. The Clearing House did not need another ledger. It needed a layer that lets tokenised deposits move between banks, and connects to the payment networks banks already use, without asking anyone to throw their systems away. That is the Overledger idea from the start: a gateway, not a new chain.

Third, the background fits. Verdian spent more than twenty years in cybersecurity, including as chief information security officer at Vocalink, where he was responsible for the security of the UK's payment infrastructure for the Bank of England. The Clearing House is critical national infrastructure. It picks vendors who understand that.

And there is an honest footnote to keep. Neither The Clearing House nor Quant said whether the QNT token will play a role on the new network. Do not let anyone tell you otherwise. What was announced is a technology job: interoperability, orchestration and transaction management.

What does the future of clearing look like from here? The honest answer is hybrid. Atomic settlement, where both legs of a deal settle together or not at all, can remove the gap between trade and settlement where counterparty risk lives. It does not replace netting, which saves liquidity. It does not replace margin, which prices risk. It does not replace the default waterfall, or the legal certainty of a regulated institution. The Clearing House deal is that future in miniature: a payments company founded in eighteen fifty three, running networks from the last century, choosing a gateway company to carry tokenised deposits on top of them. Old rails, new money, same job: make sure the payment arrives, and make sure one failure does not stop the rest.

Thanks for listening. More from QNT Desk soon.`,
  ),
  ep(
    26,
    'big-stages',
    'Quant on the big stages',
    'Sibos, the Future of Finance, the Innovate Finance summit. Why Quant is suddenly on the stages that matter.',
    'adam',
    '2026-12-08',
    '/news',
    'future',
    [
      {
        who: 'Gilbert Verdian',
        role: 'Founder and CEO — Murex newsroom, 25 March 2026',
        text: 'The next generation of capital markets infrastructure will not replace what works. It will make what works programmable.',
      },
    ],
    `There is a simple way to tell whether an industry is taking a company seriously. Watch where the company gets invited to speak. A startup can buy a stand. It cannot buy its way onto the main stages, year after year, in front of the banks and central banks it wants to work with. Quant has been on those stages for years now, and this episode walks through them, one by one, as they happened.

It starts small, in London, on the fifth of March, twenty eighteen. Gilbert Verdian speaks at a cryptocurrency and blockchain seminar run by Blockchain24-7, one of his earliest recorded public pitches of Overledger. He explains that Overledger is a blockchain operating system that sits on top of blockchains, not a blockchain itself, and compares it to a travel adapter: it does not make electricity, it lets you plug in wherever you land.

Then Sibos returns in person. In October twenty twenty two, in Amsterdam, Verdian is interviewed by Finextra TV on the thirteenth of October about digital assets, and separately by an interviewer named Andrew on the final day of the conference, outside the main centre. In that interview he says the biggest challenge in the industry is interoperability, and that Quant has solved that problem since twenty eighteen. He also says something that dates the moment: capital markets are further ahead on digital assets than anyone expected, they have tokenised assets and a roadmap to do more, and this was not on anyone's agenda at Sibos twenty nineteen. In the same interview he looks ahead and says he wants to see collaboration and real institutional use cases by the next Sibos in Toronto in twenty twenty three.

In twenty twenty three, Quant appears at the Innovate Finance Global Summit in London, the summit known as IFGS, on a panel about why wholesale needs distributed ledger technology. The argument is that private, permissioned interbank networks need privacy, security and interoperability built in, and that nobody should be forced onto one platform. To mobilise capital markets efficiently, the argument goes, we actually need DLT.

Then comes the run that changes the scale of it. Sibos twenty twenty five, in Frankfurt, from the twenty ninth of September to the second of October. Quant is on the floor at stand thirteen. On the first of October, Verdian speaks on the Discover stage about institutional money in transition: real-time, programmable, and sovereign. Six months later, on the twenty first of April, twenty twenty six, he is on a panel at the Innovate Finance Global Summit at the Guildhall in London, called Building a Multi-Moneyverse, Are We There Yet, alongside Victoria Cleland from the Bank of England, John Howells from Link, Kate Lowe from Euroclear, Myles Stephenson from Modulr and Kunal Jhanji from BCG. No video of that session has been found, but the agenda is public.

Then Sibos twenty twenty six, from the twenty eighth of September to the first of October, and this is the busiest week in the company's history. On Monday the twenty eighth, Quant and Murex present programmable settlement for tokenised assets on the Discover Stage, a dollar repo against a tokenised United States Treasury, booked entirely from Murex's system. On Tuesday the twenty ninth, Verdian is listed as a panellist in an Amazon Web Services session on the tokenised money stack. On Thursday the first of October, the final afternoon, he moderates a panel on why regions are racing to tokenise deposits, with Lloyds, UK Finance, The Clearing House, TD Bank and SMBC, days after the Great British Tokenised Deposit went live and The Clearing House announced its initiative. The same week he records the Payments Nerds episode with The Clearing House, and sits for a Finextra TV interview with Marc Natale of Murex about scaling digital asset adoption.

So why does Quant have this presence? Three reasons, and they build on each other. First, the problem Quant works on is the problem the industry itself names. At Sibos in Amsterdam, Verdian said vendors, banks and central banks keep repeating that the biggest challenge is interoperability. When the industry agrees on the problem, it invites the people who claim to have solved it. Second, Quant brings receipts. It is one thing to talk about tokenised deposits. It is another to arrive at Sibos the same week your platform has just completed live customer transactions in the UK and been selected by The Clearing House in the United States. Third, the work is standards work as much as product work. Verdian established the blockchain ISO standard initiative in twenty fifteen. Conference organisers invite the people writing the rules, not just the people selling the tools.

None of this means every appearance was a triumph, and none of it is a promise about the future. A stage is not a contract. But the pattern is hard to miss: from a London seminar in twenty eighteen to the main stages of Sibos in twenty twenty six, the stages got bigger, the audiences got more senior, and the subject stayed the same. Connect the networks, and let the money move.

Thanks for listening. More from QNT Desk soon.`,
  ),
  ep(
    27,
    'verdian-story',
    'Gilbert Verdian: the story',
    'From HM Treasury to the Bitcoin white paper, from ISO to a company built like an engineering problem.',
    'adam',
    '2026-12-08',
    '/vision',
    'london',
    [
      {
        who: 'Paolo Tasca',
        role: 'Frontiers in Blockchain, 2020',
        text: 'I, therefore, invite all the operators and stakeholders who are building the new digital economy to work together to build an open, accessible, and secure IoV for an equitable global economy.',
      },
    ],
    `Gilbert Verdian is the founder and chief executive of Quant, and his story explains the company better than any product description does. Because Quant is not a company that started with a coin and went looking for a use. It started with a man who had spent his career securing the systems that money runs on, and who saw, earlier than most, that those systems would need to change.

He was born and raised in Australia, and earned his MBA from the University of Technology, Sydney. His degree, a Bachelor of Business in e-business, came first, followed by the MBA in strategic management. But the part of his background that matters most is the twenty plus years in cybersecurity that followed. He worked as a consultant at Ernst and Young, and as a senior security architect at DXC Technology. He was senior manager of security at EY. He led security at the UK Ministry of Justice. He was director of cybersecurity at PwC. He was chief information security officer at eHealth New South Wales, and interim chief information officer of New South Wales Ambulance at the same time. He did security projects at HSBC and at BP. This is not a founder who arrived in finance from the outside. He spent two decades inside the institutions that run it, guarding them.

The two roles that shape the Quant story most are the ones in the middle of that career. From June twenty oh nine to August twenty eleven, he served at HM Treasury as chief security officer and deputy chief technology officer. And from July twenty sixteen to June twenty eighteen, he was chief information security officer at Vocalink, a Mastercard company, responsible for the security of the UK's payment infrastructure for the Bank of England, covering BACS, Faster Payments, Link and the Cheque and Credit schemes. Think about what that means. For two years, the security of the pipes that move British money sat with him.

The origin story, in his own words, goes back to twenty oh nine, when he was working at HM Treasury and first came across Satoshi Nakamoto's original Bitcoin white paper. He has told that story more than once, and the detail that matters is the timing. He was not a trader, and he was not looking for an investment. He was the person responsible for securing government systems, reading a paper about money without a central operator, and asking what it would mean if it worked. That question, asked from inside the Treasury, is where Quant begins.

What he did next tells you how he thinks. He did not start a coin. He started a standard. In twenty fifteen, he established the Blockchain ISO Standard TC307 initiative, the international effort to standardise blockchain and distributed ledger technology, and he is convenor of its interoperability working group. In January twenty seventeen, he was elected chair of BSI DLT slash one, the UK's national blockchain committee. Standards work is slow, unglamorous, and invisible to the public. It is also the work that decides whether different systems can ever talk to each other. Verdian did it first, and the product came later.

The company itself has two dates, and the honest way to say it is to give both. It was incorporated in London on the twenty eighth of September, twenty fifteen, under the name Remitt Limited, with Verdian appointed a director the same day. It was renamed Quant Network Limited on the second of June, twenty seventeen. Quant's own biography dates the founding to twenty eighteen, the year of the token sale and the product launch. So the safe statement is this: incorporated twenty fifteen, renamed twenty seventeen, launched twenty eighteen.

The launch came fast once the pieces were in place. Overledger was announced on the seventh of December, twenty seventeen, as a cross-blockchain operating system. The white paper followed in January twenty eighteen, authored by Verdian, Colin Paterson, Paolo Tasca and Gaetano Mondelli. The QNT token sale ran in March and April twenty eighteen, and the unsold tokens, roughly nine and a half million of them, were burned on the fourteenth of September, twenty eighteen. Overledger version one was released in June twenty twenty, and version two arrived in September twenty twenty one.

That career deserves its dates, because the dates are the argument. He started as a consultant at Ernst and Young, then spent four years, from October twenty oh one to December twenty oh five, as a senior security architect at DXC Technology, and went on to run security architecture and consulting across Europe, the Middle East and Africa. He returned to EY as a senior manager of security from October twenty oh seven to August twenty eleven, and it was during those years, from June twenty oh nine, that he served at HM Treasury. After the Treasury came security projects at HSBC in twenty eleven, digital security at BP in twenty twelve, security lead at the UK Ministry of Justice from July twenty twelve to December twenty thirteen, and director of cybersecurity at PwC. From April twenty fourteen to November twenty sixteen he was chief information security officer at eHealth New South Wales, and for two of those years he was interim chief information officer of New South Wales Ambulance at the same time. Then Vocalink, July twenty sixteen to June twenty eighteen, guarding the pipes that move British money. Twenty years of it, in government and in the private sector, at Mastercard, Vocalink, CSC, EY, PwC, BP and HSBC.

The standards work ran alongside the jobs, not after them. In twenty fifteen he established the Blockchain ISO Standard TC307 initiative, and the committee itself, ISO Technical Committee three hundred and seven, was formally set up in twenty sixteen. He is convenor of its interoperability working group, and in January twenty seventeen he was elected chair of BSI DLT slash one, the UK's national blockchain committee. He has sat on committees in the Federal Reserve, the European Union's Blockchain Observatory, PayUK's cybersecurity board, and the UK Government's distributed ledger committees. That is why Quant sounds like a standards company as much as a software company. Its founder spent a decade writing the language before he sold the product.

He did not build it alone. The white paper's four authors are the founding circle. Paolo Tasca is an economist and the founder of University College London's Centre for Blockchain Technologies. Colin Paterson is the security technologist described as chief technology officer and co-founder in twenty eighteen coverage. Gaetano Mondelli is the fourth author. The sources do not agree on exactly when Tasca and Paterson joined, so this desk does not state a date for either. What the record does say is that the four names on the twenty eighteen paper are the four names on the first patent family, filed the first of December, twenty seventeen.

The public record of the man is unusually long, and it is worth walking, because it shows the idea being tested in public, year after year. The earliest recorded pitch is a London seminar on the fifth of March, twenty eighteen, run by Blockchain24-7. He explains that Overledger is a blockchain operating system that sits on top of blockchains, not a blockchain, compares it to what Microsoft did with operating systems, and uses the travel adapter image: it does not make electricity, it lets you plug in wherever you land. Eleven months later, on the ninth of February, twenty nineteen, he sits for an hour and twenty six minutes with BlockchainBrad, the longest early interview on record. He walks through Overledger as the world's first blockchain operating system, says developers can connect networks to blockchain with three lines of code, and talks about the enterprise pipeline: more than seventy corporate deals, eighty four organisations registered, a subscription model, the Quant Treasury, and QNT as a compulsory licence utility.

In October twenty nineteen he is at Sibos in London, telling Finextra TV that the financial system has entered an era of re-architecturing. The same month, in an interview with FF News, he sets out the vision this series keeps returning to: the Overledger Network is the network of networks, which allows enterprises to safely host their own gateways to access all blockchains while complying to security and regulatory requirements, and to reach new markets through the hyper-connected network. He gives the history lesson too: it was only when the closed proprietary networks and walled gardens of Compuserve and AOL were opened that the internet of today was created, and society operates in open networks to communicate, transact and trade, so blockchains should work the same way.

The next three years put the company inside the institutions. In twenty twenty, Quant joins Oracle's partner programme, and Overledger is offered alongside the Oracle Blockchain Platform. In twenty twenty one, Quant joins the LACChain initiative for Latin America and the Caribbean, twelve countries, providing digital payments. In February twenty twenty two, Verdian joins a Digital Pound Foundation webinar on cross-border settlement, arguing that existing financial systems must be integrated with distributed ledger payment systems to support the evolution of money. In May twenty twenty two, on a Future of Finance webinar, he argues that payment systems are critical national infrastructure that take years to upgrade, that the Terra Luna crash proved the financial system is foundationally built on trust, and that central bank digital currencies can function on multiple blockchains at once using Quant's multi-ledger token technology.

From July twenty twenty two to June twenty twenty three, Quant is on the vendor team for Project Rosalind, the Bank of England and Bank for International Settlements experiment on application programming interfaces for a retail central bank digital currency. The project developed thirty three API functionalities and explored more than thirty retail use cases, and its joint report was published on the sixteenth of June, twenty twenty three. Quant supplied the underlying blockchain infrastructure and platform. UST built the API layer.

In twenty twenty four, in a four-part interview series with the Future of Finance, he names the four obstacles holding tokenised asset markets small: government and regulation, the absence of digital money on chain, interoperability, and fear of disruption. His answers are consistent with everything before them. Regulation must be proactive and co-designed with industry, with a harmonised baseline across jurisdictions rather than regulatory arbitrage, and he floats a single regulator solely responsible for digital finance. Tokenised bank deposits, with programmability proven in Project Rosalind, are the answer to the missing digital money. Interoperability is business-driven, he says. It is market access. Overledger has addressed it since twenty seventeen.

Then the pace quickens. On the fifth of May, twenty twenty five, the European Central Bank names Quant one of the pioneering partners for its digital euro project, among around seventy market participants, with Quant responsible for integrating programmable payment capabilities, conditional payments and multiparty locking, into the digital euro service platform. On the twenty sixth of September, twenty twenty five, UK Finance selects Quant to build the Great British Tokenised Deposit platform for a pilot with six banks. Three days later, on the twenty ninth of September, Quant launches QuantNet, described as the world's first programmable settlement network. On the thirteenth of October, twenty twenty five, Quant unveils Fusion, a multi-ledger rollup, on the project's tenth anniversary.

Twenty twenty six is the year the work goes live. In January, a strategic partnership with Dentsu Soken in Japan, for tokenised deposits. On the thirteenth of February, Quant is selected for the Bank of England's Synchronisation Lab, to test synchronised multi-bank treasury rebalancing in a simulated, non-live environment. In March, a partnership with Murex, embedding Quant's programmable currency infrastructure in the MX.3 platform. On the second of June, twenty twenty six, the Fusion rollup goes live on mainnet, connected to seventy four networks, protected, Quant says, by three patent families, with granted patents across the United States, Europe and Japan. In June, The Clearing House first announces its On-Chain Money Initiative, and on the twenty fourth of September it selects Quant to power it, with availability to participating institutions expected in the first half of twenty twenty seven. That same week, at Sibos in Miami, Verdian records an episode of the Payments Nerds podcast with The Clearing House, describing a corporate liquidity sweep written in a few lines of code that moves funds automatically once yield passes a set threshold. On the twenty third of November, twenty twenty six, Fusion mainnet opens for public access through Quant Connect, with know-your-customer checks required.

And in the middle of that year, on the twenty third of April, twenty twenty six, he writes the essay that ties it together: the three-layer digital money architecture. Wholesale central-bank money. Commercial-bank deposits. Public-chain assets. Quant, he writes, is the horizontal interoperability layer connecting all three tiers. Start at layer two, he says. Tokenised deposits are the most mature, most deployed, and most regulatory-clear component. They are where institutional use cases live today.

Verdian chairs the board of Quant as well as running it as chief executive. He is, by every account in the sources, a technologist first. In his own short interview about QuantFlow, he describes himself simply as a technologist with a deep background in cybersecurity and a passion for turning ideas into reality, focused on tackling large transformational problems for the next generation. That is the story in one sentence. The problems are large, the work is transformational, and it started the day a security officer in the Treasury read a white paper about money and asked what came next.

Thanks for listening. More from QNT Desk soon.`,
  ),
  ep(
    28,
    'network-of-networks',
    'The network of networks',
    'Verdian’s vision in depth: the internet connects networks to networks. Money should work the same way.',
    'adam',
    '2026-12-08',
    '/vision',
    'gateway',
    [
      {
        who: 'Gilbert Verdian',
        role: 'The three-layer digital money architecture, 23 April 2026',
        text: 'Quant is the horizontal interoperability layer connecting all three tiers of the digital money architecture.',
      },
    ],
    `The network of networks is the idea this whole series is built on. Everything else, tokenisation, programmable money, tokenised deposits, clearing, is a chapter of it. So this episode slows down and explains it properly, from the beginning, because once you see it, you cannot unsee it.

Start with the internet, because the idea comes from there. In October nineteen sixty nine, the first host-to-host message travelled from a computer at UCLA to one at Stanford, on a network called ARPANET. The message was supposed to say login. It crashed after two letters. But the network worked, and it grew. The breakthrough came in nineteen seventy four, when Vint Cerf and Bob Kahn published their design for internetworking, and on the first of January, nineteen eighty three, ARPANET switched to TCP/IP. That date is often called the birthday of the internet.

Here is what TCP/IP actually did, in plain English. Before it, every network was its own closed world, with its own rules. TCP/IP was a common layer that sat above them all. IP addressed each packet and routed it across networks. TCP made sure the packets arrived complete and in sequence, and re-sent any that were lost. Different networks, built by different organisations, on different hardware, could now interoperate as one internet. Nobody had to rebuild their network. They just had to speak the common language on top of it.

Now look at blockchains, and the same pattern appears. Every blockchain is its own walled garden, with its own rules, its own developers, its own assets. An asset built for one chain has to be rebuilt for the next. A bank that picks one chain is locked into it. That is the problem Gilbert Verdian saw, and it is the problem he has spent his career trying to solve.

His most direct statement of the idea comes from an interview with FF News in October twenty nineteen. He said, and this is his wording, the Overledger Network is the network of networks which allows for enterprises to safely host their own gateways to access all blockchains while complying to security and regulatory requirements and having access to new markets through the hyper-connected network. In the same interview he gave the history lesson: it was only when the closed proprietary internet networks and walled gardens from the likes of Compuserve and AOL were opened that the internet of today was created. Society operates in open networks to communicate, transact and trade, he said, and this should be the same for blockchains. And he made the claim plainly: we have built the world's first blockchain operating system which interconnects blockchains and existing enterprise platforms, solving interoperability at scale.

The engineering behind that claim was set out in the Overledger white paper of January twenty eighteen. It proposed four layers, transaction, messaging, filtering and ordering, and application, so that an application could be written once and use several ledgers, the way TCP/IP sits over physical networks. Verdian's plainer image, from a London seminar in March twenty eighteen, is a travel adapter. It does not make electricity. It lets you plug in wherever you land. Overledger, he said in that seminar, is not a blockchain. It sits on top of blockchains, the way an operating system sits on top of hardware, and lets developers build applications that work across them.

It is important to be precise about what Overledger is and is not. It is not a blockchain, and it has no consensus mechanism of its own. It is commercial software, an API gateway and operating system layer run by Quant Network Limited, that sits above existing blockchains and legacy systems. Applications connect through it with standard interfaces rather than being rebuilt for each chain. So what does a network of networks actually enable? Start with the simplest thing: applications written once that run across several ledgers, what Quant calls multi-chain applications. Then tokenisation without lock-in: a token created on one chain that can be moved to another, by burning it on the first and minting it on the second, in a single step, with no escrow in the middle. Then programmable money and tokenised deposits, live in the Great British Tokenised Deposit programme and being built for The Clearing House in the United States. And then machine payments, through the x402 work and the agentic treasury demo with Capgemini, where an AI agent can pay another machine in regulated bank money.

Verdian put the business case first in a twenty twenty four interview: the need for interoperability is really business-driven. It is market access. That is worth repeating, because it cuts through the hype. Interoperability is not a technical hobby. It is the difference between selling to one market and selling to all of them. A bank that can reach every ledger from one gateway can serve every customer. A bank locked to one chain can only serve the customers on that chain.

Thanks for listening. More from QNT Desk soon.`,
  ),
  ep(
    29,
    'markets-in-depth',
    'The markets, in depth',
    'The plumbing, walked end to end: RTGS, clearing, settlement, custody — and what tokenisation changes inside it.',
    'adam',
    '2026-12-08',
    '/programmes',
    'sterling',
    [
      {
        who: 'Gilbert Verdian',
        role: 'The three-layer digital money architecture, 23 April 2026',
        text: 'Start at Layer 2. Tokenised deposits are the most mature, most deployed, and most regulatory-clear component. They are where institutional use cases live today.',
      },
    ],
    `This episode is about the plumbing. Not the coins, not the headlines, but the pipes underneath the financial system that move money and securities from one place to another. If you understand the plumbing, you understand why tokenisation matters, and why it is harder than it looks.

Start with the biggest pipe of all: RTGS, which stands for Real-Time Gross Settlement. It is the Bank of England's system for settling payments between banks, introduced in nineteen ninety six. Every payment is settled individually, in real time, in full, in central bank money. Gross means no netting: each payment stands on its own. Once it is settled, it is final and irrevocable. Banks hold accounts at the Bank of England and settle what they owe each other across them. Central bank money is the risk-free anchor of a currency. Everything else settles against it.

Sitting on top of RTGS is CHAPS, the UK's high-value payment system. CHAPS is small in volume and enormous in value: about half a percent of UK payment volumes, but about ninety two percent of total sterling payment values. In twenty twenty five it settled ninety three point nine trillion pounds, averaging three hundred and seventy one point three billion pounds each working day, with an average payment of one point eight million pounds. Its core window is six in the morning to six in the evening, Monday to Friday. It does not operate at weekends. That gap, a system that sleeps for two days a week while the rest of the world stays awake, is one of the practical problems tokenised settlement is designed to close.

Now follow a trade. You buy a share or a bond. The trade is agreed, but it is not settled yet, and the gap between the two is where risk lives. First comes clearing. A clearing house sits in the middle and does five jobs: it captures and matches the trade, it becomes the buyer to every seller and the seller to every buyer, it nets each member's obligations so a thousand shares bought and eight hundred sold becomes two hundred, it collects margin as collateral, and it manages settlement and default, absorbing losses in a set order if a member fails. Clearing is the calculation. Settlement is the final transfer, and the two should never be confused.

Then comes the depository. A central securities depository is where securities are registered, safekept and delivered against payment. Securities exist as electronic book entries, not paper certificates. The depository is the single source of truth for who owns what, it processes corporate actions like coupons and dividends, and it ensures delivery versus payment: you only get the security if the payment clears, and vice versa. In the United States, the DTC is the central securities depository, holding more than a hundred and fourteen trillion dollars in assets under custody. In Europe there are two international depositories: Euroclear, founded in Brussels in nineteen sixty eight, with assets under custody above forty one trillion euros in the first nine months of twenty twenty five, and Clearstream, based in Luxembourg and owned by Deutsche Börse, holding around nineteen to twenty one trillion euros. Euroclear's UK arm, CREST, looks after an average of five trillion pounds in assets. A standing link between Euroclear and Clearstream, called the Bridge, lets a bond bought through one settle against a seller in the other.

So how does tokenisation change any of this? It changes the settlement step, and it changes the hours, but it does not throw the plumbing away. A tokenised security and a tokenised deposit can settle atomically, both legs together or neither, instead of waiting for a settlement date. That removes the gap where counterparty risk lives. It can settle outside business hours, at the weekend, in minutes rather than days. And it can carry conditions, so a payment releases only when delivery is confirmed.

But the honest framing, which this series has kept all along, is that tokenisation does not replace the rest of the machine. It does not replace netting, which saves liquidity. It does not replace margin, which prices risk. It does not replace the default waterfall, or the legal certainty of a regulated clearing house or depository. Finality stays with the designated settlement rail. That is stated plainly in Quant's own programmable settlement paper, and it is the reason the big institutions are building tokenisation on top of what they already run. In October twenty twenty six, the DTCC opened its tokenisation service with twenty participants and thirty four securities at launch, keeping the securities in custody and issuing tokens that represent entitlements to them. The depository did not disappear. It gained a new door.

That is the markets, in depth. Money moves through RTGS and CHAPS. Trades move through clearing and depositories. Messages move in ISO two zero zero two two. Tokenisation does not replace any of it. It connects it, speeds it up, and lets it run around the clock. The pipes stay. The water moves faster.

Thanks for listening. More from QNT Desk soon.`,
  ),
  ep(
    30,
    'whole-story-connected',
    'The whole story, connected',
    'Thirty episodes, one thread: a gateway, a token, and money that takes an instruction.',
    'adam',
    '2026-12-08',
    '/vision',
    'future',
    [
      {
        who: 'Gilbert Verdian',
        role: 'The three-layer digital money architecture, 23 April 2026',
        text: 'Quant is the horizontal interoperability layer connecting all three tiers of the digital money architecture.',
      },
      {
        who: 'Paolo Tasca',
        role: 'Frontiers in Blockchain, 2020',
        text: 'I, therefore, invite all the operators and stakeholders who are building the new digital economy to work together to build an open, accessible, and secure IoV for an equitable global economy.',
      },
    ],
    `This is the thirtieth episode, and it is the one the other twenty nine were building towards. Not a new topic. The whole story, told in one place, so you can see how the pieces connect. The gateway, the token, the standards, the labs, the live deposits, the rollup, the agents, the partnerships, the patents, the founder, and the markets. One thread runs through all of it, and this episode follows it end to end.

Start with the problem, because everything else is an answer to it. Every blockchain is its own walled garden, with its own rules, its own developers, its own assets. An application built for one chain has to be rebuilt for the next. A bank that picks one chain is locked into it. The Overledger white paper of January twenty eighteen, authored by Gilbert Verdian, Paolo Tasca, Colin Paterson and Gaetano Mondelli, put it in one sentence, archived at UCL Discovery: this limitation forces distributed applications to be single-ledger-dependent, that is, limited to be only executed on a single ledger. That is the trap. The whole Quant story is the attempt to build a way out of it without asking anyone to throw away what they already run.

The answer, in one word, is a gateway. Overledger is a gateway operating system, not a twelfth blockchain. It sits on top of blockchains and legacy systems, and lets an application connect once and transact across any of them. The white paper proposed four layers, transaction, messaging, filtering and ordering, and application, so an application could be written once and use several ledgers, the way TCP/IP sits over physical networks. Verdian's plainer image, from a London seminar in March twenty eighteen, is a travel adapter. It does not make electricity. It lets you plug in wherever you land. Dr Luke Riley, Head of Innovation, writing in twenty twenty one, called Overledger the pre-eminent instance of API gateway categorisation. That is the object at the centre of the story. Everything else hangs off it.

The second object is the token. QNT is the utility token of the network, an ERC-20 on Ethereum, not equity. Overledger licences can lock QNT for the term of the licence, and the token is how the software is paid for in a unit the network already understands. The token sale ran in March and April twenty eighteen, and the unsold tokens, roughly nine and a half million of them, were burned on the fourteenth of September, twenty eighteen. Two post-burn supply figures sit on the record: Quant's figure of fourteen million, six hundred and twelve thousand, four hundred and ninety three point zero eight, and Bitstamp's MiCA figure of fourteen million, eight hundred and eighty one thousand, three hundred and sixty four. The live circulating number comes from CoinGecko. Keep the two objects apart in your head. QNT metres the network. The deposits are sterling. They are not the same thing.

The third strand is the standards, and it is older than the product. In twenty fifteen, Verdian established the Blockchain ISO Standard TC307 initiative, and he is convenor of its interoperability working group. ISO Technical Committee three hundred and seven was formally set up in twenty sixteen, and in March twenty twenty six, ISO/TS 23516 was published, the vocabulary for distributed ledger technology to distributed ledger technology, and distributed ledger technology to the world outside the ledger. Alongside it sits SATP, the IETF protocol for moving an asset from one network to another exactly once, with two-phase commit inside stage three, and with Quant authors Martin Hargreaves and Alex Chiriac on the drafts. Standards first, then product. That order explains the voice of the company.

Then the labs, where the gateway was tested against real institutions. In twenty twenty one, LACChain, the Inter-American Development Bank's alliance across twelve Latin American and Caribbean countries, selected Overledger as its interoperability gateway for cross-border payments. From July twenty twenty two to June twenty twenty three, Quant was on the vendor team for Project Rosalind, the Bank of England and Bank for International Settlements experiment on APIs for a retail central bank digital currency. Thirty three API functionalities, more than thirty use cases, report published the sixteenth of June, twenty twenty three. In twenty twenty four, the UK Regulated Liability Network ran its experimentation phase, with R3 supplying the shared ledger and Quant supplying the orchestration and API layer. Three programmes, three continents of the same idea: connect what already exists, do not ask anyone to move house.

The fourth strand is the money itself. Tokenisation means taking something real and representing it as a digital token on a ledger, so ownership can be recorded, split and moved like a digital file. The form of it that matters most, right now, is the tokenised deposit: ordinary commercial bank money, the deposits that fund the overwhelming majority of economic activity, made programmable. A tokenised deposit is still a liability of the bank that issued it. The holder is still a customer of that bank. What changes is what the money can do. On the twenty sixth of September, twenty twenty five, UK Finance selected Quant to build the Great British Tokenised Deposit platform, with six banks. A year later, on the twenty fourth of September, twenty twenty six, the first live customer transactions ran: two remortgage completions, with funds locked and released automatically on completion, and a consumer marketplace payment, across seven banks, Barclays, HSBC UK, Lloyds, Monzo, Nationwide, NatWest and Santander. That is the date programmable money left the white paper in the United Kingdom.

Programmability is the fifth strand, and it is where the money learns to take an instruction. PayScript is the language of that instruction, a customisable, open standard language for programmable payments, embedded at the account level. Flow Applications are the workflows built on top of it, pre-built and reusable, each auto-exposing tool definitions so a human interface or an AI agent can run the same steps. QuantNet, launched on the twenty ninth of September, twenty twenty five, is the bank-facing door: a single programmable gateway connecting banks to tokenised money and digital assets. The demonstration Quant likes to cite is a treasury that mints tokenised deposits into a subsidiary the moment a balance falls below a threshold. Milliseconds. No phone call. No reconciliation queue.

The sixth strand is Fusion, the execution environment on top of the gate. Unveiled on the thirteenth of October, twenty twenty five, on the project's tenth anniversary, Fusion is a multi-ledger rollup, what Quant calls Layer 2.5. It went live on mainnet on the second of June, twenty twenty six, connected to seventy four networks, and opened for public access on the twenty third of November, twenty twenty six, through Quant Connect, with know-your-customer checks required. Who processes a Fusion transaction is answered by the Trusted Node Program, published on the tenth of September, twenty twenty six: know-your-customer-verified operators, in chosen jurisdictions, tested against DORA Article twenty eight on third-party risk. For an institution deciding whether to issue on Fusion, Quant says, the Trusted Node Program is what makes issuance defensible internally.

The seventh strand is the agents. Software is starting to pay software, and the question is what it pays in. HTTP 402, Payment Required, sat unused in the web stack since nineteen ninety seven. x402, hosted at the Linux Foundation, revives it so a machine can pay a machine, and Quant joined the x402 Foundation in July twenty twenty six as a general member. Quant's claim is that Fusion is x402-ready from day one, and that the missing piece is settling those agent payments in tokenised bank money rather than only in unregulated tokens. At Sibos twenty twenty six, Quant and Capgemini demonstrated the other half of it: an agentic treasury that spots a liquidity shortfall, fixes a small one itself, and for a large one recommends a funding action and waits for a human to approve it before moving tokenised deposits. The constraint beside the excitement comes from Thomas Hardjono's work on authenticated delegation. An agent that pays must carry an auditable authority. The workflow, the web status code, the bank liability. That is the stack.

The eighth strand is the partnerships and the programmes, and the distinction matters. Quant partnered with Oracle, whose Blockchain Platform Digital Assets Edition launched in February twenty twenty five with Overledger as the orchestration layer. Quant partnered with Murex on the twenty fifth of March, twenty twenty six, embedding tokenised deposits and digital bond settlement inside MX.3, the platform more than sixty thousand people use every day in sixty five countries. Quant partnered with Dentsu Soken on the fourteenth of January, twenty twenty six, for tokenised deposits in Japan. Those are partnerships. The rest are selections, and the word is precise. The European Central Bank named Quant a pioneer partner for its digital euro project on the fifth of May, twenty twenty five, among around seventy market participants, to test conditional payments and multiparty locking. The Bank of England selected Quant for its Synchronisation Lab on the thirteenth of February, twenty twenty six, to test atomic multi-bank treasury operations in a simulated, non-live environment. And on the twenty fourth of September, twenty twenty six, The Clearing House selected Quant to power its On-Chain Money Initiative, the network to clear and settle tokenised deposits on top of the RTP and CHIPS payment networks, with availability to participating institutions expected in the first half of twenty twenty seven. A selection is not an endorsement, and a pilot is not adoption. But the pattern of selections, from London to Frankfurt to Washington, is the story.

The ninth strand is the patents, because they are the moat around the gateway. Three families, Quant says, with granted patents across the United States, Europe and Japan. The first family, Blockchain Communications and Ordering, proves the order in which transactions happened across different blockchains, a universal time zone for all blockchains, as Quant puts it. Its inventors are the same four authors of the twenty eighteen white paper. It was granted in Japan on the twelfth of May, twenty twenty three, in the United States on the sixth of February, twenty twenty four, in Europe on the twenty fourth of July, twenty twenty four, and again in the United States on the twenty eighth of April, twenty twenty six. The second family, Secure Multi Distributed Ledger System, proves that an instruction was carried out correctly across ledgers, and protects the technology behind Fusion's rollup. It was granted in the United States on the twenty eighth of July, twenty twenty six, and Quant announced a Japanese grant for the same invention in January twenty twenty six. A third family protects the process of a single API request triggering requests to multiple distributed ledgers. Ordering plus execution plus one request, many ledgers. That is the patent story in one sentence.

The tenth strand is the man. Gilbert Verdian was born and raised in Australia, earned his MBA from the University of Technology, Sydney, and spent more than twenty years in cybersecurity, as chief security officer and deputy chief technology officer at HM Treasury, and as chief information security officer at Vocalink, a Mastercard company, responsible for the security of the UK's payment infrastructure for the Bank of England. In twenty oh nine, working at the Treasury, he first came across Satoshi Nakamoto's Bitcoin white paper. He did not start a coin. He started a standard. On the twenty third of April, twenty twenty six, he wrote the essay that ties the whole story together: the three-layer digital money architecture. Wholesale central-bank money. Commercial-bank deposits. Public-chain assets. Quant, he wrote, is the horizontal interoperability layer connecting all three tiers. Start at layer two, he said. Tokenised deposits are the most mature, most deployed, and most regulatory-clear component. They are where institutional use cases live today.

And the eleventh strand is the markets, the plumbing underneath it all. RTGS, the Bank of England's real-time gross settlement system, introduced in nineteen ninety six. CHAPS, the high-value payment system on top of it, settling ninety three point nine trillion pounds in twenty twenty five. Clearing houses that become the buyer to every seller and the seller to every buyer, netting obligations and collecting margin so one failure does not freeze the market. In October twenty twenty six, the DTCC opened its tokenisation service with twenty participants and thirty four securities at launch, keeping the securities in custody and issuing tokens that represent entitlements to them. The depository did not disappear. It gained a new door. And the Economic Secretary to the Treasury has spoken of a DIGIT gilt in the first quarter of twenty twenty seven. The speech does not name Quant. This desk says so plainly, because the distinction is the discipline.

So here is the whole story, connected. A man who secured the pipes read a paper about money without a central operator, and started by writing a standard. A company incorporated in twenty fifteen, renamed in twenty seventeen, launched in twenty eighteen, built a gateway instead of a chain. The gateway earned a token, the token earned a licence model, and the standards earned the company a seat in the rooms where the language is written. The labs proved the gateway against central banks. The deposits proved it against live customers. The rollup, the language, the workflows and the agents are the gateway learning new tricks. The partnerships put it inside the systems banks already run. The patents protect the ordering and the execution. And the markets, the oldest plumbing of all, are gaining a new door rather than a replacement.

What is next is already dated. The Clearing House network is expected to be available to participating institutions in the first half of twenty twenty seven. The DIGIT gilt is spoken of for the first quarter of twenty twenty seven. Further GBTD pilots are planned, including digital asset settlement and bank-issued digital bonds. None of that is a promise. A stage is not a contract, a selection is not adoption, and a demonstration is not production. But the thread is visible now, from a white paper in twenty eighteen to live sterling in twenty twenty six, and it runs through one idea: connect the networks, and let the money move.

Thanks for listening to all thirty episodes. This is QNT Desk. The Internet of Value is already here.`,
  ),
];

export function episodesNewestFirst(): Episode[] {
  return [...EPISODES].sort((a, b) => b.n - a.n || b.published.localeCompare(a.published));
}

export function episodesInOrder(): Episode[] {
  return [...EPISODES].sort((a, b) => a.n - b.n);
}

export function episodeById(id: string): Episode | undefined {
  return EPISODES.find((e) => e.id === id);
}

export function episodeByN(n: number): Episode | undefined {
  return EPISODES.find((e) => e.n === n);
}

export function latestEpisode(): Episode {
  return episodesNewestFirst()[0] ?? EPISODES[EPISODES.length - 1];
}
