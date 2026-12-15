import { describe, expect, it } from "vitest";
import type { ExerciseId } from "@/shared/types";
import type { FormCheckFinding, FormCheckReport } from "./types";
import {
  MAX_WORDING_BYTES,
  WORDING_SYSTEM_PROMPT,
  buildWordingPrompt,
  buildWordingRequest,
  guardWording,
  mergeWording,
  wordingOutputSchema,
  wordingRequestSchema,
  type WordingRequest,
} from "./wording";

// Hand-built: the catalog and report builder belong to other agents and may be mid-edit.
const depth: FormCheckFinding = {
  catalogId: "squat-depth-shallow",
  severity: "minor",
  confidence: "high",
  evidenceClass: "evidence",
  kind: "evidence",
  title: "Squat stopped above parallel",
  detail: "Your thigh stopped about 35 degrees above level on 4 of 5 reps.",
  measured: { label: "Thigh above level at the bottom", value: 35.4, unit: "deg" },
  atSec: 3.2,
  relatedCueId: "squat-depth",
  citationIds: ["kubo-2019-squat-depth-muscle-volume"],
};
const tempo: FormCheckFinding = {
  catalogId: "tempo-info-good",
  severity: "good",
  confidence: "medium",
  evidenceClass: "evidence",
  kind: "evidence",
  title: "Rep speed",
  detail: "Reps took about 3.2 s each.",
  measured: { label: "Median rep duration", value: 3.24, unit: "s" },
  citationIds: ["schoenfeld-2015-repetition-duration"],
};
const kneeNote: FormCheckFinding = {
  catalogId: "squat-knee-travel-note",
  severity: "good",
  confidence: "medium",
  evidenceClass: "evidence",
  kind: "evidence",
  title: "Knee travel",
  detail: "Your knees moved forward as you went down. That is normal and not a proven injury risk.",
  citationIds: ["fry-2003-knee-position-squat-torques"],
};

const report: FormCheckReport = {
  id: "r1",
  exerciseId: "barbell-back-squat" as ExerciseId,
  repsDetected: 5,
  findings: [depth, tempo, kneeNote],
  limitations: [
    "This is an automated estimate from one camera. It is not a coach's or clinician's assessment.",
    "A side view cannot show whether the knees move inward.",
  ],
  createdAt: "2026-12-15T10:00:00.000Z",
  view: "side",
  qualityIssues: [],
  undecided: ["Heel lift: couldn't tell from this clip."],
  summary: "5 reps counted. Flagged: Squat stopped above parallel.",
  checkedCount: 6,
  wording: "template",
  analyserVersion: "1.0.0",
};

const CUES: Record<string, string> = { "squat-depth": "Lower until your thighs are at least level with the floor." };
const cueText = (id: string) => CUES[id];

function request(): WordingRequest {
  const req = buildWordingRequest(report, cueText);
  if (!req) throw new Error("fixture should build a request");
  return req;
}

const CLEAN_DEPTH = "On 4 of 5 reps your thigh finished about 35 degrees above level, so those reps were shallower than parallel.";
const CLEAN_SUMMARY = "We counted 5 reps. The main thing flagged was that the squat stopped above parallel. The listed limitations apply.";
const output = (over: Partial<{ summary: string; findings: unknown[] }> = {}) => ({
  summary: CLEAN_SUMMARY,
  findings: [{ catalogId: depth.catalogId, detail: CLEAN_DEPTH, withhold: false }],
  ...over,
});
/** Guard one detail for the depth finding and return what happened to it. */
function tryDetail(detail: string, id = depth.catalogId) {
  const g = guardWording(request(), output({ findings: [{ catalogId: id, detail, withhold: false }] }));
  return { accepted: g.details[id], reason: g.rejected.find((r) => r.where === `finding:${id}`)?.reason };
}
function trySummary(summary: string) {
  const g = guardWording(request(), output({ summary, findings: [] }));
  return { accepted: g.summary, reason: g.rejected.find((r) => r.where === "summary")?.reason };
}

describe("wordingRequestSchema", () => {
  it("accepts the request built from a report", () => {
    expect(wordingRequestSchema.safeParse(request()).success).toBe(true);
  });

  it("rejects an unexpected top-level key such as an image", () => {
    expect(wordingRequestSchema.safeParse({ ...request(), image: "data:image/png;base64,AAAA" }).success).toBe(false);
  });

  it("rejects an unexpected key inside a finding and inside measured", () => {
    const req = request();
    const withFrame = { ...req, findings: [{ ...req.findings[0], frame: "AAAA" }] };
    expect(wordingRequestSchema.safeParse(withFrame).success).toBe(false);
    const withExtra = { ...req, findings: [{ ...req.findings[0], measured: { ...req.findings[0].measured, image: "x" } }] };
    expect(wordingRequestSchema.safeParse(withExtra).success).toBe(false);
  });

  it("rejects an empty findings list, duplicate ids, bad enums and non-finite numbers", () => {
    const req = request();
    expect(wordingRequestSchema.safeParse({ ...req, findings: [] }).success).toBe(false);
    expect(wordingRequestSchema.safeParse({ ...req, findings: [req.findings[0], req.findings[0]] }).success).toBe(false);
    expect(wordingRequestSchema.safeParse({ ...req, findings: [{ ...req.findings[0], severity: "critical" }] }).success).toBe(false);
    expect(wordingRequestSchema.safeParse({ ...req, repsDetected: 2.5 }).success).toBe(false);
    expect(wordingRequestSchema.safeParse({ ...req, repsDetected: Number.NaN }).success).toBe(false);
    expect(wordingRequestSchema.safeParse({}).success).toBe(false);
  });
});

describe("buildWordingRequest", () => {
  it("returns null when nothing fired", () => {
    expect(buildWordingRequest({ ...report, findings: [] }, cueText)).toBeNull();
  });

  it("sends text and numbers only, with cue text where the finding has a cue", () => {
    const req = request();
    expect(Object.keys(req).sort()).toEqual(["exerciseId", "findings", "limitations", "repsDetected", "undecided"]);
    expect(req.findings[0]).toEqual({
      catalogId: "squat-depth-shallow",
      severity: "minor",
      confidence: "high",
      evidenceClass: "evidence",
      title: depth.title,
      detail: depth.detail,
      measured: { label: "Thigh above level at the bottom", value: 35.4, unit: "deg" },
      cueText: CUES["squat-depth"],
    });
    expect(req.findings[1]).not.toHaveProperty("cueText");
    expect(req.findings[2]).not.toHaveProperty("measured");
    expect(JSON.stringify(req)).not.toMatch(/citation|atSec|relatedCueId|kubo/);
  });

  it("returns null rather than an oversized or ambiguous request", () => {
    const many = Array.from({ length: 60 }, () => "x".repeat(590));
    expect(buildWordingRequest({ ...report, limitations: many }, cueText)).toBeNull();
    expect(MAX_WORDING_BYTES).toBe(32_768);
    expect(buildWordingRequest({ ...report, findings: [depth, depth] }, cueText)).toBeNull();
  });
});

describe("buildWordingPrompt and wordingOutputSchema", () => {
  it("keeps the rules in a stable system prompt and the data in the user message", () => {
    const a = buildWordingPrompt(request());
    const b = buildWordingPrompt({ ...request(), repsDetected: 9 });
    expect(a.system).toBe(WORDING_SYSTEM_PROMPT);
    expect(b.system).toBe(a.system);
    expect(a.system).not.toContain(depth.detail);
    expect(a.user).toContain(JSON.stringify(request(), null, 2));
    expect(a.system).not.toContain("—");
  });

  it("only allows the ids that were sent", () => {
    const schema = wordingOutputSchema([depth.catalogId, tempo.catalogId, depth.catalogId]);
    expect(schema.safeParse(output()).success).toBe(true);
    expect(schema.safeParse(output({ findings: [{ catalogId: "elbow-flare", detail: "x", withhold: false }] })).success).toBe(false);
    expect(() => wordingOutputSchema([])).toThrow();
  });
});

describe("guardWording", () => {
  it("accepts a clean rewording", () => {
    const g = guardWording(request(), output());
    expect(g.details).toEqual({ [depth.catalogId]: CLEAN_DEPTH });
    expect(g.summary).toBe(CLEAN_SUMMARY);
    expect(g.withheld).toEqual([]);
    expect(g.rejected).toEqual([]);
  });

  it("drops a finding whose id was not sent, and keeps the rest", () => {
    const g = guardWording(
      request(),
      output({
        findings: [
          { catalogId: "elbow-flare", detail: "Your elbows flared out.", withhold: false },
          { catalogId: depth.catalogId, detail: CLEAN_DEPTH, withhold: false },
        ],
      }),
    );
    expect(Object.keys(g.details)).toEqual([depth.catalogId]);
    expect(g.rejected).toContainEqual({ where: "finding", reason: "unknown-id" });
    expect(JSON.stringify(g)).not.toContain("elbow");
  });

  it("keeps the first of a duplicated id", () => {
    const second = "Your thigh stayed about 35 degrees above level.";
    const g = guardWording(
      request(),
      output({
        findings: [
          { catalogId: depth.catalogId, detail: CLEAN_DEPTH, withhold: false },
          { catalogId: depth.catalogId, detail: second, withhold: false },
        ],
      }),
    );
    expect(g.details[depth.catalogId]).toBe(CLEAN_DEPTH);
    expect(g.rejected).toContainEqual({ where: `finding:${depth.catalogId}`, reason: "duplicate-id" });
  });

  it("leaves omitted findings on their template wording", () => {
    const g = guardWording(request(), output());
    expect(g.details).not.toHaveProperty(tempo.catalogId);
    expect(g.details).not.toHaveProperty(kneeNote.catalogId);
  });

  describe("numbers", () => {
    it("rejects a number that is not in that finding's source text", () => {
      expect(tryDetail("Your thigh stopped about 40 degrees above level.").reason).toBe("number");
      expect(tryDetail("Your thigh stopped about 35 degrees above level on 3 of 5 reps.").reason).toBe("number");
    });

    it("treats 35, 35.0 and 35° as the same number, glued units included", () => {
      expect(tryDetail("Your thigh stopped about 35.0 degrees above level.").accepted).toBeDefined();
      expect(tryDetail("Your thigh stopped about 35° above level on 4 of 5 reps.").accepted).toBeDefined();
      expect(tryDetail("Reps took about 3.20s each.", tempo.catalogId).accepted).toBeDefined();
    });

    it("allows the measured value as stored or as displayed, and nothing in between", () => {
      expect(tryDetail("Your thigh stopped 35.4 degrees above level.").accepted).toBeDefined();
      expect(tryDetail("Each rep took about 3 s.", tempo.catalogId).accepted).toBeDefined();
      expect(tryDetail("Each rep took about 3.24 s.", tempo.catalogId).accepted).toBeDefined();
      expect(tryDetail("Each rep took about 3.3 s.", tempo.catalogId).reason).toBe("number");
    });

    it("does not let a number from another finding in", () => {
      expect(tryDetail("Each rep took about 35 s.", tempo.catalogId).reason).toBe("number");
    });

    it("reads a range as two unsigned numbers", () => {
      expect(tryDetail("Somewhere in the 4-5 rep range your thigh stopped about 35 degrees above level.").accepted).toBeDefined();
      expect(tryDetail("Your thigh stopped 30-35 degrees above level.").reason).toBe("number");
    });

    it("rejects numerals it cannot compare, and does not crash on number words", () => {
      expect(tryDetail("Your thigh stopped about ３５ degrees above level.").reason).toBeDefined();
      expect(tryDetail("Your thigh stopped ½ way down.").reason).toBeDefined();
      expect(tryDetail("Your thigh stopped above level on four of five reps.").accepted).toBeDefined();
    });

    it("lets the summary use repsDetected and any sent finding's numbers, and no others", () => {
      expect(trySummary("We counted 5 reps, each about 3.2 s. Your thigh stopped about 35 degrees above level.").accepted).not.toBeNull();
      expect(trySummary("We counted 6 reps.").reason).toBe("number");
      expect(trySummary("We counted 5 reps and flagged 12 things.").reason).toBe("number");
    });
  });

  describe("banned topics", () => {
    const BAD: [string, string][] = [
      ["Your knees went past your toes on 4 of 5 reps.", "banned:knees-past-toes"],
      ["Your thigh stopped high, which loads the lower back.", "banned:lower-back"],
      ["Your thigh stopped high, which loads the lower-back.", "banned:lower-back"],
      ["Your thigh stopped high and your lowerback took over.", "banned:lower-back"],
      ["Your thigh stopped high, so keep a neutral spine.", "banned:spine"],
      ["Your thigh stopped high, likely from lumbar flexion.", "banned:lumbar"],
      ["Your thigh stopped high and your back stayed flat.", "banned:back-shape"],
      ["Your thigh stopped high with a nice straight back.", "banned:back-shape"],
      ["Your thigh stopped high and your back rounded.", "banned:back-shape"],
      ["Your thigh stopped high while things were arching.", "banned:arch"],
      ["Stopping this high may cause some discomfort.", "banned:disc"],
      ["Stopping this high can lead to injuries.", "banned:injur"],
      ["Stopping this high is risky.", "banned:risk"],
      ["Stopping this high may be painful.", "banned:pain"],
      ["Stopping this high may damage your joints.", "banned:damage"],
      ["Stopping this high is harmful.", "banned:harm"],
      ["Stopping this high may strain a disc.", "banned:disc"],
      ["Stopping this high points to poor posture.", "banned:posture"],
      ["Stopping this high is worth showing a doctor.", "banned:doctor"],
      ["Stopping this high is worth showing a physiotherapist.", "banned:physio"],
      ["Stopping this high means you should stretch more.", "banned:stretch"],
      ["Stopping this high suggests limited mobility.", "banned:mobility"],
      ["Stopping this high suggests a weakness somewhere.", "banned:weak"],
      ["Stopping this high suggests something is tight.", "banned:tight"],
      ["Stopping this high suggests a muscle imbalance.", "banned:imbalance"],
      ["Stopping this high can go with valgus collapse.", "banned:valgus"],
      ["Stopping this high can make things cave inward.", "banned:cave"],
      ["Stopping this high can come with butt wink.", "banned:butt-wink"],
      ["Stopping this high can come with a ROUNDED position.", "banned:round"],
    ];
    it.each(BAD)("rejects %s", (detail, reason) => {
      expect(tryDetail(detail)).toEqual({ accepted: undefined, reason });
    });

    it("does not trip on ordinary words that only contain a stem", () => {
      for (const ok of [
        "Around 35 degrees above level is where your thigh stopped.",
        "Your thigh stopped about 35 degrees above level, well off the ground.",
        "A brisk look at the numbers: your thigh stopped about 35 degrees above level.",
        "A small tweak would be going lower: your thigh stopped about 35 degrees above level.",
      ])
        expect(tryDetail(ok)).toEqual({ accepted: ok, reason: undefined });
    });

    it("allows a banned stem only when that finding's own source text has it", () => {
      const ok = "Your knees moved forward on the way down, which is normal and not a proven injury risk.";
      expect(tryDetail(ok, kneeNote.catalogId).accepted).toBe(ok);
      // Same words on a finding whose template does not say them.
      expect(tryDetail("Stopping high is not a proven injury risk.").reason).toBe("banned:injur");
      // A different banned stem on the finding that does mention injury risk.
      expect(tryDetail("Your knees moved forward, which is not painful or a risk.", kneeNote.catalogId).reason).toBe("banned:pain");
    });

    it("never allows the two hard-rule topics, even when the source text has them", () => {
      const req = request();
      const base = req.findings[0];
      const loaded = {
        ...req,
        findings: [
          {
            ...base,
            detail: "Your knees went past your toes and your back stayed flat. Your thigh stopped about 35 degrees above level.",
            cueText: "Knees over the toes is fine. Keep your lower back flat.",
          },
        ],
      };
      const guard = (detail: string) =>
        guardWording(loaded, { summary: "", findings: [{ catalogId: base.catalogId, detail, withhold: false }] }).rejected[0];
      expect(guard("Your knees travelled beyond your toes.")).toEqual({ where: `finding:${base.catalogId}`, reason: "banned:knees-past-toes" });
      expect(guard("Your back was flat throughout.")).toEqual({ where: `finding:${base.catalogId}`, reason: "banned:back-shape" });
      expect(guard("Your spine stayed neutral.")?.reason).toMatch(/^banned:/);
      // An exemptable topic from the same source is still fine.
      const ok = "This is about your lower back and your thigh, which stopped about 35 degrees above level.";
      expect(guardWording(loaded, { summary: "", findings: [{ catalogId: base.catalogId, detail: ok, withhold: false }] }).details[base.catalogId]).toBe(ok);
    });

    it("applies the same rule to the summary", () => {
      expect(trySummary("We counted 5 reps. Your lower back looked fine.").reason).toBe("banned:lower-back");
      expect(trySummary("We counted 5 reps. Your knees went over your toes.").reason).toBe("banned:knees-past-toes");
      // "injury risk" is in a sent finding's detail, but a summary may only take topics from titles.
      expect(trySummary("We counted 5 reps. Knee travel was normal and not a proven injury risk.").reason).toBe("banned:injur");
      expect(trySummary("We counted 5 reps. Your form is at risk.").reason).toBe("banned:risk");
    });

    it("lets the summary repeat a banned stem that is in a sent finding's title", () => {
      const req = request();
      const titled = { ...req, findings: [{ ...req.findings[0], title: "Tight turnaround at the bottom" }] };
      const g = guardWording(titled, { summary: "We counted 5 reps. The tight turnaround at the bottom was flagged.", findings: [] });
      expect(g.summary).not.toBeNull();
    });
  });

  describe("new faults in free text", () => {
    it("rejects a body part the finding does not name", () => {
      expect(tryDetail("Your thigh stopped high and your elbows flared.").reason).toBe("body-part:elbow");
      expect(tryDetail("Your thigh stopped high because your heels lifted.").reason).toBe("body-part:heel");
      expect(tryDetail("Reps took about 3.2 s each and the bar drifted.", tempo.catalogId).reason).toBe("body-part:bar");
    });

    it("lets the summary name only parts some sent finding names", () => {
      expect(trySummary("We counted 5 reps. Your knees moved forward and your thigh stopped above level.").accepted).not.toBeNull();
      expect(trySummary("We counted 5 reps. Your shoulders dropped.").reason).toBe("body-part:shoulder");
    });
  });

  describe("shape of the text", () => {
    it("rejects an over-long detail and summary", () => {
      const filler = " Go lower.".repeat(40);
      expect(tryDetail(`Your thigh stopped above level.${filler}`).reason).toBe("too-long");
      expect(tryDetail(`Your thigh stopped above level.${" Go lower.".repeat(30)}`).accepted).toBeDefined();
      expect(trySummary(`We counted 5 reps.${" Go lower.".repeat(50)}`).reason).toBe("too-long");
    });

    it("rejects empty text", () => {
      expect(tryDetail("   ").reason).toBe("empty");
      expect(trySummary("").reason).toBe("empty");
    });

    it("rejects markup, links, hidden characters and other scripts", () => {
      expect(tryDetail("Your thigh stopped **high**.").reason).toBe("markup");
      expect(tryDetail("Your thigh stopped high, see https://example.com for more.").reason).toBe("markup");
      expect(tryDetail("Your thigh stopped <b>high</b>.").reason).toBe("markup");
      expect(tryDetail("Your thigh stopped high and your low​er back moved.").reason).toBe("characters");
      expect(tryDetail("Your thigh stopped high and your сpine moved.").reason).toBe("characters");
    });

    it("replaces dashes and collapses whitespace without changing words", () => {
      expect(tryDetail("Your thigh stopped high — about 35 degrees\nabove level.").accepted).toBe(
        "Your thigh stopped high, about 35 degrees above level.",
      );
    });

    it("does not count an unchanged detail as reworded", () => {
      const g = guardWording(request(), output({ summary: "", findings: [{ catalogId: depth.catalogId, detail: depth.detail, withhold: false }] }));
      expect(g.details).toEqual({});
    });
  });

  describe("withhold", () => {
    it("moves the id to withheld and ignores its detail and reason", () => {
      const g = guardWording(
        request(),
        output({
          summary: "We counted 5 reps. The listed limitations apply.",
          findings: [{ catalogId: depth.catalogId, detail: "Your spine rounded 99 degrees.", withhold: true, withholdReason: "SECRET-REASON" }],
        }),
      );
      expect(g.withheld).toEqual([depth.catalogId]);
      expect(g.details).toEqual({});
      expect(JSON.stringify(g)).not.toContain("SECRET-REASON");
      expect(JSON.stringify(g)).not.toContain("spine");
    });

    it("does not let a withheld finding's numbers or body parts into the summary", () => {
      const withheld = [{ catalogId: depth.catalogId, detail: "", withhold: true }];
      const g = guardWording(request(), output({ summary: "We counted 5 reps. One result was about 35 degrees off.", findings: withheld }));
      expect(g.rejected).toContainEqual({ where: "summary", reason: "number" });
      const g2 = guardWording(request(), output({ summary: "We counted 5 reps. Your thigh stayed high.", findings: withheld }));
      expect(g2.rejected).toContainEqual({ where: "summary", reason: "body-part:thigh" });
    });

    it("rejects a summary that still names the withheld finding", () => {
      const g = guardWording(request(), output({ findings: [{ catalogId: depth.catalogId, detail: "", withhold: true }] }));
      expect(g.summary).toBeNull();
      expect(g.rejected).toContainEqual({ where: "summary", reason: "names-withheld-finding" });
    });
  });

  it("fails closed on output that does not match the schema at all", () => {
    for (const raw of [null, undefined, "text", 42, [], {}, { summary: "x" }, { summary: 1, findings: [] }, { summary: "x", findings: [{ catalogId: depth.catalogId }] }]) {
      const g = guardWording(request(), raw);
      expect(g).toEqual({ summary: null, details: {}, withheld: [], rejected: [{ where: "output", reason: "schema" }] });
    }
  });

  it("never puts model text in a rejection", () => {
    const g = guardWording(
      request(),
      output({
        summary: "SUMMARYLEAK about the lumbar region.",
        findings: [
          { catalogId: "DETAILLEAK-id", detail: "x", withhold: false },
          { catalogId: depth.catalogId, detail: "DETAILLEAK 99 degrees.", withhold: false },
        ],
      }),
    );
    expect(JSON.stringify(g)).not.toMatch(/LEAK/);
  });
});

describe("mergeWording", () => {
  const frozen = (): FormCheckReport => {
    const copy = structuredClone(report);
    const deepFreeze = (o: unknown): void => {
      if (o && typeof o === "object") {
        Object.freeze(o);
        Object.values(o).forEach(deepFreeze);
      }
    };
    deepFreeze(copy);
    return copy;
  };

  it("applies accepted wording to a new report and changes nothing else", () => {
    const input = frozen();
    const merged = mergeWording(input, output(), cueText);
    expect(merged).not.toBe(input);
    expect(input).toEqual(report);
    expect(merged.wording).toBe("llm");
    expect(merged.summary).toBe(CLEAN_SUMMARY);
    expect(merged.findings[0]).toEqual({ ...depth, detail: CLEAN_DEPTH });
    expect(merged.findings.slice(1)).toEqual([tempo, kneeNote]);
    expect({ ...merged, findings: [], summary: "", wording: "template" }).toEqual({ ...report, findings: [], summary: "", wording: "template" });
  });

  it("ignores every other field the server sends for a finding", () => {
    const merged = mergeWording(
      frozen(),
      {
        summary: CLEAN_SUMMARY,
        severity: "good",
        findings: [
          {
            catalogId: depth.catalogId,
            detail: CLEAN_DEPTH,
            withhold: false,
            severity: "good",
            confidence: "low",
            title: "All fine",
            citationIds: ["made-up-2030"],
            measured: { label: "x", value: 1, unit: "deg" },
            relatedCueId: "neutral-spine",
            kind: "coaching",
            atSec: 99,
          },
        ],
      },
      cueText,
    );
    expect(merged.findings[0]).toEqual({ ...depth, detail: CLEAN_DEPTH });
  });

  it("keeps template text for a rejected detail while accepting the summary", () => {
    const merged = mergeWording(
      frozen(),
      output({ findings: [{ catalogId: depth.catalogId, detail: "Your thigh stopped about 50 degrees above level.", withhold: false }] }),
      cueText,
    );
    expect(merged.findings[0].detail).toBe(depth.detail);
    expect(merged.summary).toBe(CLEAN_SUMMARY);
    expect(merged.wording).toBe("llm");
  });

  it("keeps the templated summary when only the summary is rejected", () => {
    const merged = mergeWording(frozen(), output({ summary: "Your form is at risk." }), cueText);
    expect(merged.summary).toBe(report.summary);
    expect(merged.findings[0].detail).toBe(CLEAN_DEPTH);
    expect(merged.wording).toBe("llm");
  });

  it("returns the report unchanged when the output fails the schema", () => {
    const input = frozen();
    expect(mergeWording(input, { nope: true }, cueText)).toBe(input);
    expect(mergeWording(input, null, cueText)).toBe(input);
  });

  it("returns the report unchanged when nothing was accepted", () => {
    const input = frozen();
    const merged = mergeWording(
      input,
      { summary: "Your lower back rounded.", findings: [{ catalogId: depth.catalogId, detail: "Your spine rounded.", withhold: false }] },
      cueText,
    );
    expect(merged).toBe(input);
    expect(merged.wording).toBe("template");
  });

  it("never adds a finding", () => {
    const merged = mergeWording(
      frozen(),
      output({
        findings: [
          { catalogId: depth.catalogId, detail: CLEAN_DEPTH, withhold: false },
          { catalogId: "push-up-hip-sag", severity: "major", title: "Hips sagging", detail: "Your hips sagged.", withhold: false },
        ],
      }),
      cueText,
    );
    expect(merged.findings.map((f) => f.catalogId)).toEqual(report.findings.map((f) => f.catalogId));
    expect(JSON.stringify(merged)).not.toMatch(/sag/i);
  });

  it("moves a withheld finding to undecided and never keeps the reason", () => {
    const merged = mergeWording(
      frozen(),
      {
        summary: "We counted 5 reps. The listed limitations apply.",
        findings: [{ catalogId: depth.catalogId, detail: "ignored", withhold: true, withholdReason: "SECRET-REASON" }],
      },
      cueText,
    );
    expect(merged.findings.map((f) => f.catalogId)).toEqual([tempo.catalogId, kneeNote.catalogId]);
    expect(merged.undecided).toEqual([
      ...report.undecided,
      "Squat stopped above parallel: withheld because the wording check found it inconsistent with the other results.",
    ]);
    expect(JSON.stringify(merged)).not.toContain("SECRET-REASON");
    expect(merged.wording).toBe("llm");
  });

  it("withholds without marking the report as reworded when no text was accepted", () => {
    const merged = mergeWording(frozen(), { summary: "", findings: [{ catalogId: tempo.catalogId, detail: "", withhold: true }] }, cueText);
    expect(merged.findings.map((f) => f.catalogId)).toEqual([depth.catalogId, kneeNote.catalogId]);
    expect(merged.wording).toBe("template");
    expect(merged.summary).toBe(report.summary);
  });

  it("does nothing for a report with no findings", () => {
    const empty = { ...report, findings: [] };
    expect(mergeWording(empty, output(), cueText)).toBe(empty);
  });
});
