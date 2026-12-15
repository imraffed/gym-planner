/**
 * Server-only helper for Claude API calls (photo recognition, form feedback).
 * Import ONLY from route handlers under src/app/api/**. OWNED BY THE ORCHESTRATOR.
 * Read the `claude-api` skill before writing any call.
 */
import Anthropic from "@anthropic-ai/sdk";

/** Cheap default for vision/classification; escalate only with a measured reason. */
export const MODEL_FAST = "claude-haiku-5-5";
export const MODEL_BALANCED = "claude-sonnet-5-5";

export class MissingApiKeyError extends Error {
  constructor() {
    super("ANTHROPIC_API_KEY is not set. Add it to .env.local to enable AI features.");
  }
}

let client: Anthropic | null = null;
export function getAnthropic(): Anthropic {
  if (!process.env.ANTHROPIC_API_KEY) throw new MissingApiKeyError();
  return (client ??= new Anthropic());
}

/** Standard response when the key is missing: UI must degrade gracefully on 503. */
export function aiUnavailableResponse() {
  return Response.json(
    { error: "ai_unavailable", message: "AI features need ANTHROPIC_API_KEY in .env.local." },
    { status: 503 },
  );
}
