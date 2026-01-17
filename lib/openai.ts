import OpenAI from "openai";

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Re-export for API routes
export { hookStyles, type HookStyle } from './hooks-config';
