#!/usr/bin/env python3
"""Integrate the 9 new podcast episodes (21-29) into src/data/podcast.ts.

Reads the scripts from ~/workspace/qnt-desk/new-podcast-scripts/ep-NN-*.txt
(header block stripped), adds MEMORY open/close lines and ep() entries.
Run from ~/workspace/qnt-desk/site-work/.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PODCAST = ROOT / "src/data/podcast.ts"
SCRIPTS = Path.home() / "workspace/qnt-desk/new-podcast-scripts"

META = {
    21: dict(id="tokenisation", title="Tokenisation, explained simply",
             lede="What tokenisation actually is: a digital twin of something real, that can move at the speed of software.",
             related="/technology", bed="gateway",
             quotes=[("Quant", "About Quant", "Leading pioneers in unlocking the power of programmable money.")]),
    22: dict(id="tokenised-deposits", title="Tokenised deposits, explained simply",
             lede="A tokenised deposit is still a deposit. The bank still owes you the money — what changes is what it can do.",
             related="/vision", bed="sterling",
             quotes=[("Jana Mackintosh", "Managing Director, UK Finance — 26 September 2025",
                      "This project is a powerful example of industry collaboration to deliver next generation payments for the benefit of customers and businesses - and an opportunity for the UK to lead globally in setting standards for tokenised money.")]),
    23: dict(id="programmable-money", title="Programmable money, explained simply",
             lede="Money with an instruction attached: pay when the delivery arrives, release the deposit when the work is done.",
             related="/technology", bed="future",
             quotes=[("Martin Hargreaves", "Chief Product Officer, Financial Services — 2 May 2025",
                      "Programmable payments present a transformative opportunity for financial transactions – enabling automation, customisation and greater control beyond the traditional payment mechanisms we have today.")]),
    24: dict(id="ai-agents", title="AI agents that pay, explained simply",
             lede="Software that acts for you needs money that software can use. Agents, x402, and the rules that keep them honest.",
             related="/technology", bed="gateway",
             quotes=[("Dr Luke Riley", "Head of Innovation — 21 May 2026",
                      "Flow Applications are where Overledger’s network connectivity becomes something you can ship: pre-built, reusable workflows that any interface can consume from day one.")]),
    25: dict(id="clearing-house-deal", title="The Clearing House deal",
             lede="The Clearing House chose Quant to carry tokenised deposits. What a clearing house does, and why a small blockchain company.",
             related="/programmes", bed="london",
             quotes=[("Quant", "Company value — Trust",
                      "We trust each other, we engineer trust into our solutions, and we work hard every day to earn the trust of our clients and partners.")]),
    26: dict(id="big-stages", title="Quant on the big stages",
             lede="Sibos, the Future of Finance, the Innovate Finance summit. Why Quant is suddenly on the stages that matter.",
             related="/news", bed="future",
             quotes=[("Gilbert Verdian", "Founder and CEO — Murex newsroom, 25 March 2026",
                      "The next generation of capital markets infrastructure will not replace what works. It will make what works programmable.")]),
    27: dict(id="verdian-story", title="Gilbert Verdian: the story",
             lede="From HM Treasury to the Bitcoin white paper, from ISO to a company built like an engineering problem.",
             related="/vision", bed="london",
             quotes=[("Paolo Tasca", "Frontiers in Blockchain, 2020",
                      "I, therefore, invite all the operators and stakeholders who are building the new digital economy to work together to build an open, accessible, and secure IoV for an equitable global economy.")]),
    28: dict(id="network-of-networks", title="The network of networks",
             lede="Verdian’s vision in depth: the internet connects networks to networks. Money should work the same way.",
             related="/vision", bed="gateway",
             quotes=[("Gilbert Verdian", "The three-layer digital money architecture, 23 April 2026",
                      "Quant is the horizontal interoperability layer connecting all three tiers of the digital money architecture.")]),
    29: dict(id="markets-in-depth", title="The markets, in depth",
             lede="The plumbing, walked end to end: RTGS, clearing, settlement, custody — and what tokenisation changes inside it.",
             related="/programmes", bed="sterling",
             quotes=[("Gilbert Verdian", "The three-layer digital money architecture, 23 April 2026",
                      "Start at Layer 2. Tokenised deposits are the most mature, most deployed, and most regulatory-clear component. They are where institutional use cases live today.")]),
}

MEMORY = {
    21: (["Tokenisation is a simple idea with a long tail. Take something real, and give it a digital twin that can move.",
           "That twin is called a token. The asset stays where it is. The token is what travels."],
          ["A token is a claim you can move at the speed of software.",
           "The claim that matters next is the one your bank already owes you. A deposit."]),
    22: (["A tokenised deposit is still a deposit. The bank still owes you the money.",
           "What changes is what the deposit can do: take an instruction, and settle in seconds."],
          ["Sterling that can take an instruction, still owed by a bank you already know.",
           "The next step is the instruction itself. Money that does what you tell it."]),
    23: (["Programmable money is money with an instruction attached.",
           "Pay when the delivery arrives. Release the deposit when the work is done. No phone calls, no waiting."],
          ["The instruction is the product. The money is just the thing that obeys it.",
           "The next step is who gives the instruction. Sometimes it is not a person at all."]),
    24: (["An agent is software that acts for you. When it needs to pay, it needs money that software can use.",
           "That is the machine-native economy: programs paying programs, inside rules a human wrote."],
          ["The agent is only as good as its authority. Auditable, limited, and yours to revoke.",
           "The next step is the institution that already moves the money. The clearing house."]),
    25: (["A clearing house stands between a trade and its settlement, and makes sure one failure does not freeze the market.",
           "The Clearing House chose Quant to carry tokenised deposits on top of rails from the last century."],
          ["Old rails, new money, same job: make sure the payment arrives.",
           "The next step is the stage. Why Quant is suddenly on all of them."]),
    26: (["Sibos, the Future of Finance, the Innovate Finance summit. Quant is on stages it was not on five years ago.",
           "A stage is not a prize. It is where a bank decides whether to take you seriously."],
          ["Presence is earned in public, one dated announcement at a time.",
           "The next step is the person who built the company in the first place."]),
    27: (["Gilbert Verdian read the Bitcoin white paper while working at HM Treasury, and asked a different question from everyone else.",
           "Not what is Bitcoin worth. What would it take for banks to use this safely?"],
          ["A career in security, a standard at ISO, and a company built like an engineering problem.",
           "The next step is the idea that career points at. A network of networks."]),
    28: (["The internet connects networks to networks. Verdian’s argument is that money should work the same way.",
           "No single chain wins. The gateway is the product."],
          ["One gate, many ledgers, and the same rails underneath.",
           "The next step is the market itself, and how all of this lands in it."]),
    29: (["Every payment you make crosses plumbing you never see. RTGS, clearing, settlement, custody.",
           "This episode walks the pipes, and shows what tokenisation changes inside them."],
          ["The plumbing does not disappear. It learns a new instruction.",
           "That is the series. Quant, tokenisation, programmable money, AI and tech — simply, from the record."]),
}


def body_of(n):
    files = sorted(SCRIPTS.glob(f"ep-{n:02d}-*.txt"))
    assert len(files) == 1, f"expected 1 script for ep {n}, got {files}"
    text = files[0].read_text()
    # Header block ends at the first blank line.
    _, _, body = text.partition("\n\n")
    body = body.strip()
    assert "`" not in body and "${" not in body, f"ep {n}: unsafe chars for template literal"
    assert "rooms" not in body.lower().replace("newsroom", ""), f"ep {n}: rooms motif"
    assert "miami" not in body.lower(), f"ep {n}: Miami"
    return body


def esc(s):
    return s.replace("\\", "\\\\").replace("'", "\\'")


def main():
    src = PODCAST.read_text()
    if "ep-21" in src or "'tokenisation'" in src:
        print("episodes 21-29 already integrated — aborting")
        sys.exit(1)

    # 1. EPISODE_MINUTES: add 21-29 (placeholder 6; corrected after voicing).
    src = src.replace(
        "  11: 6, 12: 6, 13: 6, 14: 6, 15: 6, 16: 6, 17: 5, 18: 6, 19: 6, 20: 8,\n};",
        "  11: 6, 12: 6, 13: 6, 14: 6, 15: 6, 16: 6, 17: 5, 18: 6, 19: 6, 20: 8,\n"
        "  21: 6, 22: 6, 23: 6, 24: 6, 25: 6, 26: 6, 27: 6, 28: 6, 29: 6,\n};",
    )

    # 2. MEMORY entries 21-29, inserted after entry 20's closing "  },\n};".
    mem_block = ""
    for n in range(21, 30):
        o, c = MEMORY[n]
        mem_block += (
            f"  {n}: {{\n    open: [\n      '{esc(o[0])}',\n      '{esc(o[1])}',\n    ],\n"
            f"    close: [\n      '{esc(c[0])}',\n      '{esc(c[1])}',\n    ],\n  }},\n"
        )
    anchor = "      'QNT meters the network. Overledger lets the networks speak. The banks still owe the holder. The instruction is new. And the story continues.',\n    ],\n  },\n};"
    assert anchor in src, "MEMORY anchor not found"
    src = src.replace(anchor, anchor[:-3] + mem_block + "};")

    # 3. ep() entries 21-29, inserted before the EPISODES closing "];\n\nexport function episodesNewestFirst".
    eps = ""
    for n in range(21, 30):
        m = META[n]
        quotes = ",\n".join(
            "      {\n"
            f"        who: '{esc(w)}',\n"
            f"        role: '{esc(r)}',\n"
            f"        text: '{esc(t)}',\n"
            "      },"
            for w, r, t in m["quotes"]
        )
        eps += (
            f"  ep(\n    {n},\n    '{m['id']}',\n    '{esc(m['title'])}',\n"
            f"    '{esc(m['lede'])}',\n    'adam',\n    '2026-12-08',\n"
            f"    '{m['related']}',\n    '{m['bed']}',\n    [\n{quotes}\n    ],\n"
            f"    `{body_of(n)}`,\n  ),\n"
        )
    anchor2 = "];\n\nexport function episodesNewestFirst"
    assert anchor2 in src, "EPISODES anchor not found"
    src = src.replace(anchor2, eps + anchor2, 1)

    PODCAST.write_text(src)
    print("integrated episodes 21-29 into", PODCAST)


if __name__ == "__main__":
    main()
