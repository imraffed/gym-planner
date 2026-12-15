/**
 * POST /api/form-check/wording: one optional Claude call that REWORDS findings the browser
 * already decided. It never sees the video: the body is text and numbers only.
 *
 * Body: WordingRequest (src/features/form-check/wording.ts); unknown keys are rejected.
 * 200:  WordingOutput { summary, findings: [{ catalogId, detail, withhold, withholdReason? }] }
 * else: { error: <code>, message: <human readable> }. On anything but 200 the client keeps
 *       the templated wording; the report never waits on or depends on this route.
 *
 * The 200 body is schema-valid but otherwise untrusted: the client runs `mergeWording`, which
 * guards every string again. Request content is never logged.
 */
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { formCheck } from "@/features/form-check";
import {
  MAX_WORDING_BYTES,
  buildWordingPrompt,
  guardWording,
  wordingOutputSchema,
  wordingRequestSchema,
  type WordingOutput,
} from "@/features/form-check/wording";
import { MODEL_FAST, MissingApiKeyError, aiUnavailableResponse, getAnthropic } from "@/shared/ai";

/** Seconds. Platforms read this from the build. */
export const maxDuration = 30;

const MAX_OUTPUT_TOKENS = 4000;
/** One attempt that ends before maxDuration, so we can still answer; the client just keeps the template. */
const REQUEST_OPTIONS = { timeout: 25_000, maxRetries: 0 } as const;

const fail = (status: number, error: string, message: string) => Response.json({ error, message }, { status });

export async function POST(request: Request): Promise<Response> {
  // 1. Key first: without it nothing below can work.
  let client: Anthropic;
  try {
    client = getAnthropic();
  } catch (err) {
    if (err instanceof MissingApiKeyError) return aiUnavailableResponse();
    throw err;
  }

  // 2. Read and validate. Text and numbers only, 32 KB at most.
  const tooLarge = () => fail(413, "payload_too_large", "The form-check results are too large to reword.");
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_WORDING_BYTES) return tooLarge();

  let body: unknown;
  try {
    const text = await request.text();
    if (new TextEncoder().encode(text).length > MAX_WORDING_BYTES) return tooLarge();
    body = JSON.parse(text);
  } catch {
    return fail(400, "invalid_request", "The request was not valid JSON.");
  }
  const checked = wordingRequestSchema.safeParse(body);
  if (!checked.success) return fail(400, "invalid_request", "The request did not match the form-check wording format.");
  const req = checked.data;
  if (!formCheck.supportedExerciseIds().some((id) => id === req.exerciseId))
    return fail(400, "unsupported_exercise", "Form check does not support this exercise.");

  // 3. One call. The output format only allows the catalog ids that were sent.
  const prompt = buildWordingPrompt(req);
  try {
    const message = await client.messages.parse(
      {
        model: MODEL_FAST,
        max_tokens: MAX_OUTPUT_TOKENS,
        system: prompt.system,
        messages: [{ role: "user", content: prompt.user }],
        output_config: { effort: "low", format: zodOutputFormat(wordingOutputSchema(req.findings.map((f) => f.catalogId))) },
      },
      REQUEST_OPTIONS,
    );

    if (process.env.NODE_ENV === "development") console.info("[form-check/wording] usage", message.usage);

    // 4. Only read the parsed output from a response that actually finished.
    if (message.stop_reason === "refusal") return fail(502, "refused", "The wording model declined. Showing standard wording.");
    if (message.stop_reason === "max_tokens" || message.stop_reason === "model_context_window_exceeded")
      return fail(502, "truncated", "The reworded text was cut off. Showing standard wording.");
    if (message.parsed_output == null) return fail(502, "bad_ai_response", "The reworded text could not be read. Showing standard wording.");

    // 5. Guard here too, so a wholly unusable answer is a 502 rather than a 200 the client discards.
    const guarded = guardWording(req, message.parsed_output);
    if (process.env.NODE_ENV === "development")
      console.info(
        `[form-check/wording] accepted=${Object.keys(guarded.details).length} withheld=${guarded.withheld.length} summary=${guarded.summary !== null} rejected=${guarded.rejected.map((r) => r.reason).join(",") || "none"}`,
      );
    if (guarded.rejected.some((r) => r.where === "output"))
      return fail(502, "bad_ai_response", "The reworded text could not be read. Showing standard wording.");

    // Copy field by field: nothing but the documented shape leaves the server.
    const parsed: WordingOutput = message.parsed_output;
    const result: WordingOutput = {
      summary: parsed.summary,
      findings: parsed.findings.map((f) => ({
        catalogId: f.catalogId,
        detail: f.detail,
        withhold: f.withhold,
        ...(f.withhold && f.withholdReason ? { withholdReason: f.withholdReason } : {}),
      })),
    };
    return Response.json(result);
  } catch (err) {
    return errorResponse(err);
  }
}

/** Typed error chain, most specific first. Logs status/kind only, never request content. */
function errorResponse(err: unknown): Response {
  if (err instanceof Anthropic.APIError) console.error(`[form-check/wording] Claude API error: ${err.name} status=${err.status ?? "none"}`);
  else console.error(`[form-check/wording] ${err instanceof Error ? err.name : "unknown error"}`);

  if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError)
    return fail(502, "ai_auth_failed", "The server's Claude API key was rejected. Showing standard wording.");
  if (err instanceof Anthropic.RateLimitError) return fail(429, "rate_limited", "AI wording is busy right now. Showing standard wording.");
  if (err instanceof Anthropic.APIConnectionTimeoutError) return fail(504, "ai_timeout", "AI wording took too long. Showing standard wording.");
  if (err instanceof Anthropic.APIConnectionError) return fail(502, "ai_unreachable", "The server could not reach Claude. Showing standard wording.");
  if (err instanceof Anthropic.InternalServerError) return fail(503, "ai_busy", "Claude is temporarily overloaded. Showing standard wording.");
  if (err instanceof Anthropic.APIError) return fail(502, "ai_error", "AI wording failed on Claude's side. Showing standard wording.");
  // messages.parse() throws a plain AnthropicError when the text is not valid JSON for the schema.
  if (err instanceof Anthropic.AnthropicError) return fail(502, "bad_ai_response", "The reworded text could not be read. Showing standard wording.");
  return fail(500, "internal_error", "Something went wrong while rewording the results. Showing standard wording.");
}
