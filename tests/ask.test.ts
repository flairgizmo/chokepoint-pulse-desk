import { describe, expect, it } from 'vitest';
import { answerFromDesk } from '../src/modules/assistant';
import { answerChat, chatStatus } from '../src/modules/chatServer';

describe('Ask the Desk', () => {
  it('is a free local answerer with no live key behind it', async () => {
    expect(process.env.XAI_API_KEY ?? '').toBe('');
    expect(chatStatus()).toEqual({ grok: false });
    const reply = await answerChat('What is GBTD?');
    expect(reply.mode).toBe('sourced');
  });

  it('answers GBTD from the record', async () => {
    const reply = await answerChat('What is GBTD?');
    expect(reply.mode).toBe('sourced');
    expect(reply.text).toMatch(/Barclays/);
    expect(reply.text).toMatch(/Overledger/);
    expect(reply.cites.some((c) => c.href.includes('programmes') || c.href.includes('cbdc'))).toBe(true);
  });

  it('answers every suggested prompt from the record', () => {
    const prompts = [
      'What is GBTD?',
      'What is Overledger?',
      'Why does QNT exist?',
      'What is PayScript?',
      'What is SATP?',
      'What is Fusion?',
      'Who is Gilbert Verdian?',
      'What is a tokenised deposit?',
    ];
    for (const p of prompts) {
      const reply = answerFromDesk(p);
      expect(reply.mode).toBe('sourced');
      expect(reply.text).not.toMatch(/Nothing in the sourced encyclopedia matched/);
      expect(reply.text.length).toBeGreaterThan(40);
    }
  });

  it('answers Overledger from the record', () => {
    const desk = answerFromDesk('What is Overledger?');
    expect(desk.text).toMatch(/gateway operating system/i);
    expect(desk.mode).toBe('sourced');
  });

  it('says plainly when the record does not cover a question', () => {
    const reply = answerFromDesk('What is the airspeed velocity of an unladen swallow?');
    expect(reply.text).toMatch(/does not have that on the record|Nothing in the sourced encyclopedia matched/);
  });
});
