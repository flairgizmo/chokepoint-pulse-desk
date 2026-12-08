import { answerFromDesk, type ChatTurn } from '../modules/assistant';
import { esc } from './html';

// Ask the Desk: a free, local question box. Every answer comes only from
// this desk's own sourced record — chapters, the research library, the
// glossary, people, quotes and field notes. No paid API, no key, no account.
// If the record does not cover a question, it says so instead of guessing.

const PROMPTS = [
  'What is GBTD?',
  'What is Overledger?',
  'Why does QNT exist?',
  'What is PayScript?',
  'What is SATP?',
  'What is Fusion?',
  'Who is Gilbert Verdian?',
  'What is a tokenised deposit?',
];
const STORE = 'qntdesk.ask.v1';

interface StoredCite {
  label: string;
  href: string;
}

interface StoredTurn {
  role: 'user' | 'assistant';
  text: string;
  cites?: StoredCite[];
}

interface ChatStore {
  open: boolean;
  min: boolean;
  turns: StoredTurn[];
}

function loadStore(): ChatStore {
  try {
    const raw = sessionStorage.getItem(STORE);
    if (!raw) return { open: false, min: false, turns: [] };
    const parsed = JSON.parse(raw) as ChatStore;
    return {
      open: Boolean(parsed.open),
      min: Boolean(parsed.min),
      turns: Array.isArray(parsed.turns) ? parsed.turns.slice(-24) : [],
    };
  } catch {
    return { open: false, min: false, turns: [] };
  }
}

function saveStore(next: ChatStore): void {
  try {
    sessionStorage.setItem(STORE, JSON.stringify({ ...next, turns: next.turns.slice(-24) }));
  } catch {
    /* private mode */
  }
}

export function chatMarkup(): string {
  return `<aside class="grok" id="grok">
    <button type="button" class="grok-launch" data-grok-toggle aria-expanded="false" aria-controls="grok-panel">
      <img class="grok-mark" src="/brand/qntdesk-mark.svg" width="36" height="36" alt="" />
      <span class="grok-label">Ask the Desk</span>
    </button>
    <div class="grok-panel" id="grok-panel" hidden>
      <header>
        <div class="grok-head">
          <img class="grok-mark" src="/brand/qntdesk-mark.svg" width="32" height="32" alt="" />
          <div>
            <p class="kicker">Ask the Desk</p>
            <p class="subtle" data-grok-status>Free, no account, no key. Answers come only from this desk’s sourced record — Overledger, GBTD, QNT and the rooms around them. It remembers this visit.</p>
          </div>
        </div>
        <div class="grok-tools">
          <button type="button" class="icon-btn" data-grok-clear aria-label="Clear this thread" title="Clear this thread">↺</button>
          <button type="button" class="icon-btn" data-grok-min aria-label="Minimise assistant">–</button>
          <button type="button" class="icon-btn" data-grok-toggle aria-label="Close assistant">×</button>
        </div>
      </header>
      <ol class="grok-log" id="grok-log">
        <li class="grok-assistant grok-welcome" data-grok-welcome>
          <p>Ask about Overledger, GBTD, QNT, SATP, Fusion, or the people who signed the papers. I keep the thread as you move through the desk.</p>
        </li>
      </ol>
      <div class="grok-chips" style="padding:.2rem 1rem 0" aria-label="Suggested questions">
        ${PROMPTS.map((p) => `<button type="button" class="grok-chip" data-grok-prompt="${esc(p)}">${esc(p)}</button>`).join('')}
      </div>
      <form id="grok-form">
        <label class="sr-only" for="grok-input">Ask the Desk</label>
        <input id="grok-input" type="text" autocomplete="off" maxlength="2000" placeholder="What is GBTD?" />
        <button type="submit" class="btn btn-primary">Ask</button>
      </form>
      <p class="grok-note">Answers come only from this desk’s sourced record — the chapters, the 48 research papers, the news wire and the glossary. If it is not on the record, the desk says so instead of guessing.</p>
    </div>
  </aside>`;
}

export function wireChat(root: HTMLElement): void {
  const aside = root.querySelector<HTMLElement>('#grok');
  const panel = root.querySelector<HTMLElement>('#grok-panel');
  const log = root.querySelector<HTMLOListElement>('#grok-log');
  const form = root.querySelector<HTMLFormElement>('#grok-form');
  const input = root.querySelector<HTMLInputElement>('#grok-input');
  if (!aside || !panel || !log || !form || !input) return;

  const store = loadStore();
  const history: ChatTurn[] = store.turns.map((t) => ({ role: t.role, content: t.text }));

  const persist = (): void => {
    saveStore({
      open: !panel.hidden,
      min: aside.classList.contains('is-min'),
      turns: store.turns,
    });
  };

  const paint = (role: 'user' | 'assistant', text: string, cites: StoredCite[] = [], remember = true) => {
    const li = document.createElement('li');
    li.className = `grok-${role}`;
    li.innerHTML = `<p>${esc(text).replace(/\n/g, '<br>')}</p>${
      cites.length
        ? `<p class="grok-cites">${cites
            .map((c) => `<a href="${esc(c.href)}">${esc(c.label)}</a>`)
            .join(' · ')}</p>`
        : ''
    }`;
    log.appendChild(li);
    log.scrollTop = log.scrollHeight;
    if (remember) {
      store.turns.push({ role, text, cites });
      persist();
    }
  };

  if (store.turns.length) {
    log.querySelector('[data-grok-welcome]')?.remove();
    for (const turn of store.turns) paint(turn.role, turn.text, turn.cites ?? [], false);
  }

  if (store.open) {
    panel.hidden = false;
    root.querySelectorAll('[data-grok-toggle]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
  }
  if (store.min) aside.classList.add('is-min');

  const setOpen = (open: boolean): void => {
    panel.hidden = !open;
    if (open) aside.classList.remove('is-min');
    root.querySelectorAll('[data-grok-toggle]').forEach((b) => {
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    persist();
    if (open) input.focus();
  };

  root.querySelectorAll('[data-grok-toggle]').forEach((b) =>
    b.addEventListener('click', () => setOpen(panel.hidden)),
  );
  root.querySelector('[data-grok-min]')?.addEventListener('click', () => {
    aside.classList.toggle('is-min');
    if (aside.classList.contains('is-min')) panel.hidden = false;
    persist();
  });

  // The suggested prompts live outside the scrollable log, in a fixed strip
  // above the form, so they stay tappable after every answer. They used to
  // live inside the welcome message at the top of the log: the log scrolls
  // to the bottom on each answer, so after the first answer the chips were
  // scrolled out of sight — and tapping where they had been hit whatever
  // lay underneath (a citation link, which navigated the desk away, or the
  // panel header), so asking a second question did nothing visible.
  const welcomeHtml = `<li class="grok-assistant grok-welcome" data-grok-welcome>
    <p>Ask about Overledger, GBTD, QNT, SATP, Fusion, or the people who signed the papers. I keep the thread as you move through the desk.</p>
  </li>`;

  const bindPromptChips = (scope: ParentNode): void => {
    scope.querySelectorAll<HTMLButtonElement>('[data-grok-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setOpen(true);
        ask(btn.dataset.grokPrompt ?? btn.textContent ?? '');
      });
    });
  };

  root.querySelector('[data-grok-clear]')?.addEventListener('click', () => {
    store.turns.length = 0;
    history.length = 0;
    log.innerHTML = welcomeHtml;
    persist();
    input.focus();
  });

  const ask = (q: string): void => {
    if (!q) return;
    input.value = '';
    setOpen(true);
    paint('user', q);
    history.push({ role: 'user', content: q });
    // Answered locally, from the record — no server round trip, no key.
    const local = answerFromDesk(q);
    paint('assistant', local.text, local.cites);
    history.push({ role: 'assistant', content: local.text });
  };

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    ask(input.value.trim());
  });

  bindPromptChips(root);
}
