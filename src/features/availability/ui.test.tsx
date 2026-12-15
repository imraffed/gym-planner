/**
 * Story-like tests: every state of the presentational views rendered to static markup
 * (vitest runs in node, no DOM), asserting on key text and accessibility attributes.
 */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { AvailabilityMark, EquipmentItem, EquipmentItemId, GymId } from "@/shared/types";
import { buildControlItems, buildStatusRows, type SheetState } from "./control-state";
import {
  GymStatusList,
  GymStatusListView,
  TakenControl,
  TakenControlView,
  useAvailabilityNow,
  type TakenControlViewProps,
} from "./ui";

const NOW = new Date(2026, 11, 15, 18, 0, 0);
const at = (h: number, m: number, s = 0) => new Date(2026, 11, 15, h, m, s);

const item = (id: string, over: Partial<EquipmentItem> = {}): EquipmentItem => ({
  id,
  gymId: "g",
  typeId: "barbell",
  quantity: 1,
  removed: false,
  source: "manual",
  addedAt: at(9, 0).toISOString(),
  ...over,
});
const mk = (id: string, itemId: string, kind: AvailabilityMark["kind"], expires: Date, units = 1): AvailabilityMark => ({
  id,
  gymId: "g",
  equipmentItemId: itemId,
  kind,
  units,
  createdAt: at(17, 55).toISOString(),
  expiresAt: expires.toISOString(),
});

const INVENTORY = [
  item("press", { typeId: "not-a-real-type", label: "Leg press" }),
  item("hack", { typeId: "not-a-real-type", label: "Hack squat" }),
  item("bench", { typeId: "not-a-real-type", label: "Flat bench", quantity: 3 }),
  item("gone", { typeId: "not-a-real-type", label: "Old machine", removed: true }),
];

const noop = () => {};
function render(
  ids: EquipmentItemId[],
  marks: AvailabilityMark[] = [],
  sheet: SheetState = { step: "closed" },
  over: Partial<TakenControlViewProps> = {},
): string {
  return renderToStaticMarkup(
    <TakenControlView
      ready
      items={buildControlItems(INVENTORY, marks, NOW, ids)}
      now={NOW}
      sheet={sheet}
      nowTtlMinutes={15}
      onToggle={noop}
      onSheetAction={noop}
      onSetNowTtl={noop}
      onMarkNow={noop}
      onMarkUntil={noop}
      onMarkDay={noop}
      onConfirmRemove={noop}
      onFree={noop}
      onPutBack={noop}
      {...over}
    />,
  );
}
/** The opening tag of the first <button> whose content contains `text`. */
function buttonTag(html: string, text: string): string {
  for (const m of html.matchAll(/<button\b[^>]*>(.*?)<\/button>/g)) {
    if (m[1].includes(text)) return m[0].slice(0, m[0].indexOf(">") + 1);
  }
  throw new Error(`no button containing "${text}" in ${html}`);
}
const count = (html: string, needle: string) => html.split(needle).length - 1;

describe("TakenControlView", () => {
  it("before mount: only the neutral trigger", () => {
    const html = render(["press"], [mk("m", "press", "now", at(18, 10))], { step: "closed" }, { ready: false });
    expect(count(html, "<button")).toBe(1);
    expect(html).toContain(">Taken</button>");
    expect(html).toContain('aria-expanded="false"');
    expect(html).not.toContain("free in");
    expect(html).not.toContain("aria-disabled");
  });

  it("closed and available (compact): a collapsed trigger and no status row", () => {
    const html = render(["press"], [], { step: "closed" }, { compact: true });
    const trigger = buttonTag(html, "Taken");
    expect(trigger).toContain('aria-expanded="false"');
    expect(trigger).toContain('aria-label="Taken: mark Leg press as taken"');
    expect(trigger).toContain('type="button"');
    expect(trigger).toContain("min-h-11");
    expect(trigger).not.toContain("aria-controls");
    expect(count(html, "<button")).toBe(1);
    expect(html).not.toContain('role="group"');
    expect(html).not.toContain("Free");
  });

  it("closed and available (full): shows the Free status in a polite live region", () => {
    const html = render(["press"]);
    expect(html).toContain('aria-live="polite"');
    expect(html).toContain("Free");
    expect(html).not.toContain("It&#x27;s free");
  });

  it("pick-item with 2 items: a Which one? list with a status badge each", () => {
    const html = render(["press", "hack"], [mk("m", "hack", "day", new Date(2026, 11, 16))], { step: "pick-item" });
    const trigger = buttonTag(html, "Taken");
    expect(trigger).toContain('aria-expanded="true"');
    expect(trigger).toContain('aria-label="Taken: mark Leg press or Hack squat as taken"');
    const controls = /aria-controls="([^"]+)"/.exec(trigger)?.[1];
    expect(controls).toBeTruthy();
    expect(html).toContain(`id="${controls}"`);
    expect(html).toContain('role="group"');
    expect(html).toContain('aria-label="Mark equipment as taken"');
    expect(html).toContain("Which one?");
    expect(buttonTag(html, "Leg press")).toContain("min-h-11");
    expect(html).toMatch(/<button[^>]*><span>Leg press<\/span><span[^>]*>Free<\/span><\/button>/);
    expect(html).toMatch(/<button[^>]*><span>Hack squat<\/span><span[^>]*>Taken today<\/span><\/button>/);
    expect(html).toContain("Cancel");
    // No options yet.
    expect(html).not.toContain("Rest of today");
  });

  it("options: the four choices, the Just now duration chips and Cancel", () => {
    const html = render(["press"], [], { step: "options", itemId: "press", multi: false, units: null });
    expect(html).toContain("Leg press");
    for (const text of ["Just now", "Until…", "Rest of today", "Removed from gym…", "Cancel"]) {
      expect(buttonTag(html, text)).toContain("min-h-11");
    }
    expect(buttonTag(html, "Just now")).not.toContain('disabled=""');
    expect(html).toContain('aria-label="How long “Just now” lasts"');
    expect(html).toMatch(/aria-pressed="true"[^>]*aria-label="15 minutes"/);
    for (const min of [10, 20, 30]) expect(html).toMatch(new RegExp(`aria-pressed="false"[^>]*aria-label="${min} minutes"`));
    // A single-unit item has no stepper; nothing is marked so there is no undo.
    expect(html).not.toContain('aria-label="Units taken"');
    expect(html).not.toContain("It&#x27;s free");
    expect(html).not.toContain(">Back<");
  });

  it("options reflects the stored Just now duration", () => {
    const html = render(["press"], [], { step: "options", itemId: "press", multi: false, units: null }, { nowTtlMinutes: 20 });
    expect(html).toMatch(/aria-pressed="true"[^>]*aria-label="20 minutes"/);
    expect(html).toMatch(/aria-pressed="false"[^>]*aria-label="15 minutes"/);
    expect(html).toContain("20 min</span>");
  });

  it("options reached from the list offers Back instead of Cancel", () => {
    const html = render(["press", "hack"], [], { step: "options", itemId: "hack", multi: true, units: null });
    expect(html).toContain(">Back<");
    expect(html).not.toContain(">Cancel<");
    expect(html).not.toContain("Which one?");
  });

  it("until with an invalid (earlier) time: inline message and confirm disabled", () => {
    const html = render(["press"], [], {
      step: "until",
      itemId: "press",
      multi: false,
      units: null,
      timeValue: "17:30",
      quickMinutes: null,
    });
    expect(html).toContain('type="time"');
    expect(html).toContain('value="17:30"');
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('role="alert"');
    expect(html).toContain("That time has already passed today");
    const errorId = /aria-describedby="([^"]+)"/.exec(/<input[^>]*>/.exec(html)![0])?.[1];
    expect(html).toContain(`<p id="${errorId}"`);
    const labelFor = /<label for="([^"]+)"/.exec(html)?.[1];
    expect(html).toContain(`<input id="${labelFor}"`);
    expect(buttonTag(html, "Mark taken until")).toContain('disabled=""');
    for (const text of ["+15 min", "+30 min", "+60 min"]) expect(buttonTag(html, text)).toContain('aria-pressed="false"');
  });

  it("until with a valid time: confirm enabled and names the time", () => {
    const html = render(["press"], [], {
      step: "until",
      itemId: "press",
      multi: false,
      units: null,
      timeValue: "18:45",
      quickMinutes: null,
    });
    expect(html).not.toContain('role="alert"');
    expect(html).not.toContain("aria-invalid");
    expect(buttonTag(html, "Mark taken until 18:45")).not.toContain('disabled=""');
  });

  it("until with a quick chip: the chip is pressed and the input shows the resulting time", () => {
    const html = render(["press"], [], {
      step: "until",
      itemId: "press",
      multi: false,
      units: null,
      timeValue: "",
      quickMinutes: 30,
    });
    expect(buttonTag(html, "+30 min")).toContain('aria-pressed="true"');
    expect(html).toContain('value="18:30"');
    expect(buttonTag(html, "Mark taken until 18:30")).not.toContain('disabled=""');
  });

  it("until with an empty field: confirm disabled, no error", () => {
    const html = render(["press"], [], {
      step: "until",
      itemId: "press",
      multi: false,
      units: null,
      timeValue: "",
      quickMinutes: null,
    });
    expect(html).not.toContain('role="alert"');
    expect(buttonTag(html, "Mark taken until…")).toContain('disabled=""');
  });

  it("confirm-remove: an explicit question with Remove and Cancel", () => {
    const html = render(["press"], [], { step: "confirm-remove", itemId: "press", multi: false, units: null });
    expect(html).toContain("Remove Leg press from this gym?");
    expect(buttonTag(html, "Remove from gym")).toContain("bg-red-600");
    expect(html).toContain(">Cancel<");
    expect(html).not.toContain("Rest of today");
  });

  it("busy_now: countdown and one-tap It's free", () => {
    const html = render(["press"], [mk("m", "press", "now", at(18, 12, 34))], { step: "closed" }, { compact: true });
    expect(html).toContain('<span aria-hidden="true">Taken · free in 12:34</span>');
    // The live region announces a stable equivalent, not the ticking countdown.
    expect(html).toMatch(/<p aria-live="polite"[^>]*><span class="sr-only">Taken until 18:12<\/span>/);
    const undo = buttonTag(html, "It&#x27;s free");
    expect(undo).toContain('aria-label="It&#x27;s free: clear Leg press"');
    expect(undo).toContain("min-h-11");
    expect(html).not.toContain("Put back");
  });

  it("busy_now, sheet open: leads with It's free and offers to replace the mark", () => {
    const html = render(["press"], [mk("m", "press", "now", at(18, 12, 34))], {
      step: "options",
      itemId: "press",
      multi: false,
      units: null,
    });
    expect(count(html, ">It&#x27;s free</button>")).toBe(2);
    expect(html).toContain("Or replace the current mark:");
    expect(html).toContain("Rest of today");
  });

  it("busy_until: clock time and minutes left", () => {
    const html = render(["press"], [mk("m", "press", "until", at(18, 31))], { step: "closed" }, { compact: true });
    expect(html).toContain("Taken until 18:31 · 31 min");
    expect(html).toContain("It&#x27;s free");
  });

  it("busy_day", () => {
    const html = render(["press"], [mk("m", "press", "day", new Date(2026, 11, 16))], { step: "closed" }, { compact: true });
    expect(html).toContain('<span aria-hidden="true">Taken today</span>');
    expect(html).toContain("It&#x27;s free");
  });

  it("removed: status and one-tap Put back, no It's free", () => {
    const html = render(["gone"], [], { step: "closed" }, { compact: true });
    expect(html).toContain("Removed from gym");
    expect(buttonTag(html, "Put back")).toContain('aria-label="Put back Old machine"');
    expect(html).not.toContain("It&#x27;s free");
  });

  it("removed, sheet open: only Put back and Cancel", () => {
    const html = render(["gone"], [], { step: "options", itemId: "gone", multi: false, units: null });
    expect(html).toContain("Removed from gym");
    expect(count(html, ">Put back</button>")).toBe(2);
    expect(html).not.toContain("Just now");
    expect(html).not.toContain("Rest of today");
  });

  it("partially taken, quantity 3: '1 of 3 taken', still markable, with undo", () => {
    const marks = [mk("m", "bench", "now", at(18, 10), 1)];
    const closed = render(["bench"], marks, { step: "closed" }, { compact: true });
    expect(closed).toContain("1 of 3 taken");
    expect(closed).toContain("It&#x27;s free");

    const open = render(["bench"], marks, { step: "options", itemId: "bench", multi: false, units: null });
    expect(open).toContain('aria-label="Units taken"');
    // Default: all free units; the stepper is at its maximum.
    expect(open).toContain("Mark 2 as taken");
    expect(buttonTag(open, "+")).toContain('aria-label="One more unit"');
    expect(open).toMatch(/aria-label="One more unit"[^>]*disabled=""|disabled=""[^>]*aria-label="One more unit"/);
    expect(open).not.toMatch(/aria-label="One fewer unit"[^>]*disabled=""|disabled=""[^>]*aria-label="One fewer unit"/);
    expect(open).not.toContain("Or replace the current mark:");
    expect(open).toContain("Just now");
  });

  it("quantity 3 with a chosen unit count", () => {
    const html = render(["bench"], [], { step: "options", itemId: "bench", multi: false, units: 1 });
    expect(html).toContain("Mark 1 as taken");
    expect(html).toContain("0 of 3 taken");
    expect(html).toMatch(/aria-label="One fewer unit"[^>]*disabled=""|disabled=""[^>]*aria-label="One fewer unit"/);
  });

  it("quantity 3, all taken: says 3 of 3 taken and hides the stepper", () => {
    const html = render(["bench"], [mk("m", "bench", "day", new Date(2026, 11, 16), 3)], {
      step: "options",
      itemId: "bench",
      multi: false,
      units: null,
    });
    expect(html).toContain("3 of 3 taken");
    expect(html).not.toContain('aria-label="Units taken"');
    expect(html).toContain("Or replace the current mark:");
  });

  it("several items: each affected item gets a labelled status line with its own undo", () => {
    const html = render(
      ["press", "hack", "gone"],
      [mk("m", "hack", "now", at(18, 5))],
      { step: "closed" },
      { compact: true },
    );
    expect(html).toContain("Hack squat: Taken · free in 5:00");
    expect(html).toContain("Old machine: Removed from gym");
    expect(html).not.toContain("Leg press: ");
    expect(html).toContain('aria-label="It&#x27;s free: clear Hack squat"');
    expect(html).toContain('aria-label="Put back Old machine"');
  });

  it("empty ids: a disabled-looking trigger with an accessible explanation, never open", () => {
    for (const html of [
      render([]),
      render([], [], { step: "pick-item" }),
      render(["not-in-inventory"], [], { step: "options", itemId: "not-in-inventory", multi: false, units: null }),
    ]) {
      const trigger = buttonTag(html, "Taken");
      expect(trigger).toContain('aria-disabled="true"');
      expect(trigger).toContain('aria-expanded="false"');
      expect(trigger).toContain("opacity-50");
      const hintId = /aria-describedby="([^"]+)"/.exec(trigger)?.[1];
      expect(html).toContain(`<span id="${hintId}" class="sr-only">No equipment to mark for this exercise</span>`);
      expect(count(html, "<button")).toBe(1);
      expect(html).not.toContain('role="group"');
    }
  });

  it("a sheet pointing at an item that left the inventory renders closed", () => {
    const html = render(["press"], [], { step: "options", itemId: "hack", multi: false, units: null });
    expect(buttonTag(html, "Taken")).toContain('aria-expanded="false"');
    expect(html).not.toContain("Rest of today");
  });
});

describe("GymStatusListView", () => {
  const view = (marks: AvailabilityMark[], ready = true) =>
    renderToStaticMarkup(
      <GymStatusListView ready={ready} rows={buildStatusRows(INVENTORY, marks)} now={NOW} onClear={noop} onClearAll={noop} />,
    );

  it("empty: a friendly empty state and no Clear all", () => {
    const html = view([]);
    expect(html).toContain("Nothing is marked as taken.");
    expect(html).not.toContain("Clear all");
    expect(html).not.toContain("<li");
  });

  it("before mount: neither rows nor the empty state", () => {
    const html = view([mk("m", "press", "now", at(18, 10))], false);
    expect(html).not.toContain("Nothing is marked as taken.");
    expect(html).not.toContain("<li");
    expect(html).not.toContain("<button");
  });

  it("with 2 marks: name, status, countdown and a clear button each, plus Clear all", () => {
    const html = view([mk("m2", "bench", "until", at(18, 45), 2), mk("m1", "press", "now", at(18, 12, 34))]);
    expect(count(html, "<li")).toBe(2);
    expect(html.indexOf("Leg press")).toBeLessThan(html.indexOf("Flat bench"));
    expect(html).toContain("Taken · free in 12:34");
    expect(html).toContain("Taken until 18:45 · 45 min · 2 of 3");
    expect(html).toContain('aria-label="Clear: Leg press is free"');
    expect(html).toContain('aria-label="Clear: Flat bench is free"');
    expect(buttonTag(html, "Clear all")).toContain("min-h-11");
    expect(html).not.toContain("Nothing is marked as taken.");
  });

  it("names a mark whose item is no longer in the inventory", () => {
    const html = view([mk("m", "ghost", "day", new Date(2026, 11, 16))]);
    expect(html).toContain("Equipment no longer in this gym");
    expect(html).toContain("Taken today");
  });
});

describe("containers server-render without throwing", () => {
  it("TakenControl with no equipment renders the neutral trigger", () => {
    const html = renderToStaticMarkup(<TakenControl gymId="g" equipmentItemIds={[]} />);
    expect(html).toContain(">Taken</button>");
    expect(html).toContain('aria-expanded="false"');
  });

  it("TakenControl with ids and compact renders the same neutral trigger before mount", () => {
    const html = renderToStaticMarkup(<TakenControl gymId="g" equipmentItemIds={["a", "b"]} compact />);
    expect(count(html, "<button")).toBe(1);
    expect(html).not.toContain("aria-disabled");
  });

  it("GymStatusList renders its heading only", () => {
    const html = renderToStaticMarkup(<GymStatusList gymId="g" />);
    expect(html).toContain("Taken right now");
    expect(html).not.toContain("<button");
  });

  it("the mounting snippet for /plan and /gym type-checks and renders", () => {
    // What the planner page does: one hook call for marks + clock, one control per exercise.
    function PlanExample({ gymId, itemIds }: { gymId: GymId; itemIds: EquipmentItemId[] }) {
      const { marks, now } = useAvailabilityNow(gymId);
      return (
        <div data-marks={marks.length} data-now={now.getTime()}>
          <TakenControl gymId={gymId} equipmentItemIds={itemIds} compact />
        </div>
      );
    }
    // What the gym page does.
    function GymExample({ gymId }: { gymId: GymId }) {
      return <GymStatusList gymId={gymId} />;
    }
    const plan = renderToStaticMarkup(<PlanExample gymId="g" itemIds={["a"]} />);
    // Before mount: no marks and the fixed constant clock, identical on server and client.
    expect(plan).toContain('data-marks="0"');
    expect(plan).toContain(`data-now="${new Date(2000, 0, 1).getTime()}"`);
    expect(renderToStaticMarkup(<PlanExample gymId="g" itemIds={["a"]} />)).toBe(plan);
    expect(renderToStaticMarkup(<GymExample gymId="g" />)).toContain("Taken right now");
  });
});
