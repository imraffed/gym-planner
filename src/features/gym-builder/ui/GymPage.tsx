"use client";
/** The /gym screen: assembles the gym switcher, the three ways to add equipment, and the inventory. */
import { useState } from "react";
import { GymStatusList } from "@/features/availability/ui";
import { EQUIPMENT_TYPES } from "@/shared/equipment-types";
import { Badge, Button, Card, PageHeader } from "@/shared/ui";
import { getCatalogEntry } from "../catalog";
import { useActiveGym, useHydrated } from "../hooks";
import { defaultLoadSpec, gymBuilderActions } from "../index";
import { pendingCatalogPrompts } from "../store";
import { CatalogPicker } from "./CatalogPicker";
import { CreateGymForm, GymSwitcher } from "./GymSwitcher";
import { InventoryList } from "./InventoryList";
import { ManualAdd } from "./ManualAdd";
import { PhotoFlow } from "./PhotoFlow";

type Mode = "list" | "manual" | "photo" | "catalog";

const SUBTITLE = "Record the machines and weights your gym has. Your plans are built around exactly this list.";

export function GymPage() {
  const hydrated = useHydrated();
  const { state, gym, inventory } = useActiveGym();
  const [mode, setMode] = useState<Mode>("list");
  // A notice belongs to the gym it was raised for, so it disappears when the user switches gym.
  const [noticeState, setNoticeState] = useState<{ text: string; gymId: string | null } | null>(null);
  const setNotice = (text: string | null, gymId: string | null = null) => setNoticeState(text ? { text, gymId } : null);
  const notice = noticeState && (noticeState.gymId === null || noticeState.gymId === gym?.id) ? noticeState.text : null;

  const back = (message?: string) => {
    setMode("list");
    setNotice(message ?? null);
  };

  const backFor = (gymId: string, message?: string) => {
    setMode("list");
    setNotice(message ?? null, gymId);
  };

  if (!hydrated) {
    return (
      <>
        <PageHeader title="My gym" subtitle={SUBTITLE} />
        <Card aria-busy="true" className="text-sm text-zinc-500">
          Loading your gym…
        </Card>
      </>
    );
  }

  if (mode === "catalog") {
    return (
      <>
        <PageHeader title="My gym" subtitle={SUBTITLE} />
        <CatalogPicker
          onCancel={() => back()}
          onCloned={(g) => backFor(g.id, `Created “${g.name}” from published information. Check each item below: equipment varies by location.`)}
        />
      </>
    );
  }

  // ---------- no gym yet ----------
  if (!gym) {
    return (
      <>
        <PageHeader title="My gym" subtitle={SUBTITLE} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <h2 className="text-base font-semibold">Set up your gym</h2>
            <p className="mt-1 mb-3 text-sm text-zinc-600 dark:text-zinc-400">
              Name it, then add equipment from photos or by hand.
            </p>
            <CreateGymForm submitLabel="Create gym" onCreated={() => setNotice(null)} />
          </Card>
          <Card>
            <h2 className="text-base font-semibold">Or start from a chain</h2>
            <p className="mt-1 mb-3 text-sm text-zinc-600 dark:text-zinc-400">
              If your gym belongs to a chain we have published equipment information for, start from that list and correct it.
            </p>
            <Button variant="secondary" className="min-h-11 w-full" onClick={() => setMode("catalog")}>
              Browse gym chains
            </Button>
          </Card>
        </div>
        {state.gyms.length > 0 && (
          <div className="mt-4">
            <GymSwitcher />
          </div>
        )}
      </>
    );
  }

  // ---------- adding ----------
  if (mode === "manual") {
    return (
      <>
        <PageHeader title="My gym" subtitle={`Adding to ${gym.name}`} />
        <ManualAdd gymId={gym.id} onDone={() => back()} />
      </>
    );
  }
  if (mode === "photo") {
    return (
      <>
        <PageHeader title="Add from photos" subtitle={`To ${gym.name}. You confirm every item before it is added.`} />
        <PhotoFlow
          gymId={gym.id}
          onCancel={() => back()}
          onUseManual={() => {
            setNotice(null);
            setMode("manual");
          }}
          onDone={(n) => backFor(gym.id, n > 0 ? `Added ${n} item${n === 1 ? "" : "s"} from your photos.` : undefined)}
        />
      </>
    );
  }

  // ---------- inventory ----------
  const active = inventory.filter((i) => !i.removed);
  const toCheck = active.filter((i) => state.needsReview[i.id]).length;
  const catalogEntry = gym.catalogRef ? getCatalogEntry(gym.catalogRef) : undefined;

  const prompts = pendingCatalogPrompts(state, gym.id, catalogEntry);
  const gymUnit = inventory.filter((i) => i.loadSpec?.unit === "kg").length > inventory.filter((i) => i.loadSpec?.unit === "lb").length ? "kg" : "lb";
  const have = new Set(active.map((i) => i.typeId));
  const addChoice = (typeId: string) => {
    // The user says their gym has this specific kind: their answer, so source "manual".
    gymBuilderActions.addItem(gym.id, { typeId, quantity: 1, loadSpec: defaultLoadSpec(typeId, gymUnit), source: "manual" });
  };

  return (
    <>
      <PageHeader title="My gym" subtitle={SUBTITLE} />
      <GymSwitcher />

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"
        >
          {notice}
        </p>
      )}

      {gym.catalogRef && toCheck > 0 && (
        <Card className="mt-4 border-amber-300 dark:border-amber-800">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="warn">Starting point</Badge>
            <span className="text-sm font-medium">
              {toCheck} item{toCheck === 1 ? "" : "s"} to check
            </span>
          </div>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            This list came from what {catalogEntry?.name ?? "the chain"} publishes, not from your club. Equipment and quantities vary
            by location: confirm, edit or delete each item marked “Check this”.
          </p>
        </Card>
      )}

      {prompts.length > 0 && (
        <Card className="mt-4">
          <h2 className="text-base font-semibold">Which kind does your gym have?</h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {catalogEntry?.name ?? "The chain"} lists these without saying which kind, so nothing was added. Tap what your gym
            has; you can change quantities afterwards.
          </p>
          <ul className="mt-3 space-y-4">
            {prompts.map((p) => (
              <li key={p.name}>
                <p className="text-sm font-medium">{p.name}</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">{p.evidence}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {p.choices.map((typeId) =>
                    have.has(typeId) ? (
                      <span key={typeId} className="inline-flex min-h-10 items-center gap-1 text-sm">
                        <Badge tone="good">Added</Badge> {EQUIPMENT_TYPES[typeId].name}
                      </span>
                    ) : (
                      <Button
                        key={typeId}
                        variant="secondary"
                        className="min-h-11"
                        aria-label={`Add ${EQUIPMENT_TYPES[typeId].name} to ${gym.name}`}
                        onClick={() => addChoice(typeId)}
                      >
                        + {EQUIPMENT_TYPES[typeId].name}
                      </Button>
                    ),
                  )}
                  <Button
                    variant="ghost"
                    className="min-h-11"
                    aria-label={`Done with ${p.name}`}
                    onClick={() => gymBuilderActions.answerCatalogPrompt(gym.id, p.name)}
                  >
                    {p.choices.some((t) => have.has(t)) ? "Done" : "Neither"}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <Button className="min-h-11" onClick={() => setMode("manual")}>
          Add equipment
        </Button>
        <Button variant="secondary" className="min-h-11" onClick={() => setMode("photo")}>
          Add from photos
        </Button>
      </div>

      {/* Availability lane: what is marked "taken" right now, with a way to clear it. */}
      <div className="mt-4">
        <GymStatusList gymId={gym.id} />
      </div>

      {inventory.length === 0 ? (
        <Card className="mt-4">
          <h2 className="text-base font-semibold">No equipment yet</h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Add what {gym.name} has: search the equipment list, or take a few photos of the gym floor and confirm what is
            recognised. Workout plans only use equipment listed here.
          </p>
        </Card>
      ) : (
        <div className="mt-4">
          <InventoryList gymId={gym.id} />
        </div>
      )}

      <p className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">
        A different gym?{" "}
        <button type="button" className="min-h-10 underline" onClick={() => setMode("catalog")}>
          Start another gym from a chain
        </button>
      </p>
    </>
  );
}
