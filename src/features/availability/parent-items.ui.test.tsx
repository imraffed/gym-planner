/** Story-like render: a rack's built-in pull-up bar while the rack is taken. */
import { expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { AvailabilityMark, EquipmentItem } from "@/shared/types";
import { CLOSED, buildControlItems, buildStatusRows } from "./control-state";
import { GymStatusListView, TakenControlView } from "./ui";

const T0 = new Date(2026, 11, 15, 18, 0, 0);
const base = { gymId: "g", quantity: 1, removed: false, source: "manual" as const, addedAt: T0.toISOString() };
const inv: EquipmentItem[] = [
  { ...base, id: "rack", typeId: "squat-rack" },
  { ...base, id: "bar", typeId: "pull-up-bar", parentItemId: "rack" },
];
const marks: AvailabilityMark[] = [
  { id: "m", gymId: "g", equipmentItemId: "rack", kind: "now", units: 1, createdAt: T0.toISOString(), expiresAt: new Date(T0.getTime() + 600_000).toISOString() },
];
const noop = () => {};
const view = (inventory: EquipmentItem[], m: AvailabilityMark[], sheet = CLOSED) =>
  renderToStaticMarkup(
    <TakenControlView ready items={buildControlItems(inventory, m, T0, ["bar"])} now={T0} sheet={sheet} nowTtlMinutes={15} compact
      onToggle={noop} onSheetAction={noop} onSetNowTtl={noop} onMarkNow={noop} onMarkUntil={noop} onMarkDay={noop}
      onConfirmRemove={noop} onFree={noop} onPutBack={noop} />,
  );

it("child of a taken parent: says which item it is part of and clears the parent", () => {
  const html = view(inv, marks);
  expect(html).toContain("free in 10:00");
  expect(html).toContain("part of Squat / power rack");
  expect(html).toContain("It&#x27;s free: clear Squat / power rack");
  expect(html).not.toContain("clear Pull-up bar");
});

it("child of a removed parent: offers to put the parent back", () => {
  const html = view([{ ...inv[0], removed: true }, inv[1]], []);
  expect(html).toContain("Removed from gym");
  expect(html).toContain("Put back Squat / power rack");
});

it("options sheet for a parent-blocked child explains why", () => {
  const html = view(inv, marks, { step: "options", itemId: "bar", units: null } as never);
  expect(html).toContain("Unavailable because Squat / power rack is taken");
});

it("status list shows what is built into a taken item", () => {
  const html = renderToStaticMarkup(<GymStatusListView ready rows={buildStatusRows(inv, marks)} now={T0} onClear={noop} onClearAll={noop} />);
  expect(html).toContain("Built in: Pull-up bar");
});
