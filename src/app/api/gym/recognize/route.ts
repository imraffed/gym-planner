/**
 * POST /api/gym/recognize — one Claude vision call that PROPOSES equipment seen in photos.
 *
 * Body: { images: [{ mediaType: "image/jpeg" | "image/png" | "image/webp", data: <base64> }] }
 * 200:  RecognizeResponse (src/features/gym-builder/types.ts)
 * else: { error: <code>, message: <human readable> }
 *
 * Thin by design: limits, schema, prompt and output validation live in the pure module
 * `@/features/gym-builder/recognition`. Image data is neither stored nor logged here.
 */
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import {
  MAX_REQUEST_BYTES,
  buildRecognitionPrompt,
  mapRecognitionOutput,
  photoLabel,
  recognitionOutputSchema,
  validateRecognizeRequest,
} from "@/features/gym-builder/recognition";
import type { RecognizeResponse } from "@/features/gym-builder/types";
import { MODEL_FAST, MissingApiKeyError, aiUnavailableResponse, getAnthropic } from "@/shared/ai";

/** Seconds. A multi-image vision call can take a while; platforms read this from the build. */
export const maxDuration = 60;

/** Room for the model's (default-on) thinking plus a long detection list. Only billed if used. */
const MAX_OUTPUT_TOKENS = 16000;
/**
 * The SDK defaults (10 min timeout, 2 retries) could outlive maxDuration, so the platform
 * would kill the function before we could answer. One attempt, under maxDuration; the UI
 * offers "Try again".
 */
const REQUEST_OPTIONS = { timeout: 55_000, maxRetries: 0 } as const;

const fail = (status: number, error: string, message: string) => Response.json({ error, message }, { status });

export async function POST(request: Request): Promise<Response> {
  // 1. Key first: without it nothing below can work, so do not read a multi-megabyte body.
  let client: Anthropic;
  try {
    client = getAnthropic();
  } catch (err) {
    if (err instanceof MissingApiKeyError) return aiUnavailableResponse();
    throw err;
  }

  // 2. Read and validate the request.
  const tooLarge = () => fail(413, "payload_too_large", "Those photos are too large to send together. Try fewer photos.");
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_REQUEST_BYTES) return tooLarge();

  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_REQUEST_BYTES) return tooLarge();
    body = JSON.parse(text);
  } catch {
    return fail(400, "invalid_request", "The request was not valid JSON.");
  }
  const checked = validateRecognizeRequest(body);
  if (!checked.ok) return fail(400, "invalid_request", checked.message);
  const { images } = checked;

  // 3. One call with every photo, each preceded by its "Photo N" label.
  const prompt = buildRecognitionPrompt();
  const content: Anthropic.ContentBlockParam[] = [];
  images.forEach((image, i) => {
    content.push({ type: "text", text: photoLabel(i) });
    content.push({ type: "image", source: { type: "base64", media_type: image.mediaType, data: image.data } });
  });
  content.push({ type: "text", text: prompt.userInstructions });

  try {
    const message = await client.messages.parse(
      {
        model: MODEL_FAST,
        max_tokens: MAX_OUTPUT_TOKENS,
        // Stable prefix (identical on every request), so it can be served from the prompt cache.
        system: [{ type: "text", text: `${prompt.system}\n\n${prompt.taxonomy}`, cache_control: { type: "ephemeral" } }],
        messages: [{ role: "user", content }],
        output_config: { format: zodOutputFormat(recognitionOutputSchema) },
      },
      REQUEST_OPTIONS,
    );

    // 4. Only read the parsed output from a response that actually finished.
    if (message.stop_reason === "refusal")
      return fail(422, "refused", "Claude declined to analyse these photos. Try different photos, or add your equipment by hand.");
    if (message.stop_reason === "max_tokens" || message.stop_reason === "model_context_window_exceeded")
      return fail(502, "truncated", "The answer was cut off before it finished. Try again with fewer photos.");
    if (message.parsed_output == null)
      return fail(502, "bad_ai_response", "Claude's answer could not be read. Please try again.");

    // 5. Never trust the output as-is: re-validate ids, clamp numbers, flag doubtful rows.
    const { detections, notes } = mapRecognitionOutput(message.parsed_output, { photoCount: images.length });
    const result: RecognizeResponse = { detections, notes, model: message.model };
    return Response.json(result);
  } catch (err) {
    return errorResponse(err);
  }
}

/** Typed error chain, most specific first. Logs status/kind only — never request content. */
function errorResponse(err: unknown): Response {
  if (err instanceof Anthropic.APIError) console.error(`[gym/recognize] Claude API error: ${err.name} status=${err.status ?? "none"}`);
  else console.error(`[gym/recognize] ${err instanceof Error ? err.name : "unknown error"}`);

  if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError)
    return fail(502, "ai_auth_failed", "The server's Claude API key was rejected. Check ANTHROPIC_API_KEY, or add your equipment by hand.");
  if (err instanceof Anthropic.RateLimitError)
    return fail(429, "rate_limited", "Photo recognition is being used too much right now. Wait a minute and try again.");
  if (err instanceof Anthropic.ContentTooLargeError)
    return fail(413, "payload_too_large", "Those photos are too large to analyse together. Try fewer photos.");
  if (err instanceof Anthropic.BadRequestError || err instanceof Anthropic.UnprocessableEntityError)
    return fail(422, "photos_rejected", "Claude could not process these photos. Try different photos (JPEG or PNG work best).");
  if (err instanceof Anthropic.APIConnectionTimeoutError)
    return fail(504, "ai_timeout", "Photo recognition took too long. Try again, or send fewer photos.");
  if (err instanceof Anthropic.APIConnectionError)
    return fail(502, "ai_unreachable", "The server could not reach Claude. Check the connection and try again.");
  if (err instanceof Anthropic.InternalServerError)
    return fail(503, "ai_busy", "Claude is temporarily overloaded. Try again in a moment.");
  if (err instanceof Anthropic.APIError) return fail(502, "ai_error", "Photo recognition failed on Claude's side. Please try again.");
  // messages.parse() throws a plain AnthropicError when the text is not valid JSON for the
  // schema — which is also how a truncated (max_tokens) or refused answer can surface.
  if (err instanceof Anthropic.AnthropicError)
    return fail(502, "bad_ai_response", "Claude's answer was cut off or unreadable. Try again, or send fewer photos.");
  return fail(500, "internal_error", "Something went wrong while analysing the photos. Please try again.");
}
