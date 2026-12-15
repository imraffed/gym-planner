# Recognition fixtures

**These payloads are hand-written in the expected shape. They were NOT recorded from a live
Claude API call.** `ANTHROPIC_API_KEY` was not set on the machine where this was built, so no
real vision response could be captured. Nothing here says anything about how well the model
actually recognises equipment; the fixtures only exercise `mapRecognitionOutput`.

Shape: the raw structured output defined by `recognitionOutputSchema` in `../../recognition.ts`
(`{ detections: [{ photo_index, type_id, name, count, confidence, why }], notes: [] }`, with
`photo_index` 1-based to match the "Photo N" labels).

| File | Purpose | Valid against the schema? |
|---|---|---|
| `clean.json` | well-formed, confident, all mapped | yes (asserted in the test) |
| `unmapped.json` | the model used the `"unmapped"` escape hatch | yes |
| `low-confidence.json` | values below / at / above the 0.6 threshold | yes |
| `duplicates.json` | same type twice in one photo, repeated notes | yes |
| `empty.json` | nothing detected | yes |
| `unknown-id.json` | ids that are not in the taxonomy | no, deliberately |
| `out-of-range.json` | counts/confidence/photo indexes outside their ranges or of the wrong type | no, deliberately |
| `malformed-entries.json`, `malformed-shape.json` | garbage | no, deliberately |

The schema-invalid files simulate what the mapper must survive if the output ever reaches it
without schema enforcement. If a real key becomes available, record real responses into new
files (e.g. `recorded-*.json`) rather than editing these, and say so here.
