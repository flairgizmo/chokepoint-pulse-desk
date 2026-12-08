import { answerFromDesk, type ChatReply, type ChatTurn } from './assistant';

// Ask the Desk answers only from the desk's own sourced record — glossary,
// chapters, papers, people, quotes and field notes. There is no paid API
// behind it and no key to set: the local answerer is the whole chatbot.
// (The old xAI/Grok live path was removed in December 2026 because it
// needed a paid key and the site runs without one.)
export async function answerChat(question: string, _history: ChatTurn[] = []): Promise<ChatReply> {
  return answerFromDesk(question);
}

export function chatStatus(): { grok: boolean } {
  return { grok: false };
}
