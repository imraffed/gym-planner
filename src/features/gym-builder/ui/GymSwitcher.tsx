"use client";
/**
 * GymSwitcher: shows the active gym; switch gym, add an empty gym, rename / set location,
 * delete (inline confirm). CreateGymForm: the name + location form, also used by the page's
 * empty state.
 */
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/shared/ui";
import type { Gym } from "@/shared/types";
import { useActiveGym } from "../hooks";
import { GymBuilderError, gymBuilderActions } from "../index";

const inputCls =
  "w-full min-w-0 min-h-11 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500";
const labelCls = "mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400";
const hintCls = "text-xs text-zinc-600 dark:text-zinc-400";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Name + location fields shared by "create" and "edit". */
function GymFields(props: {
  uid: string;
  name: string;
  location: string;
  onName: (v: string) => void;
  onLocation: (v: string) => void;
  error: string;
  autoFocus?: boolean;
}) {
  const { uid, error } = props;
  return (
    <>
      <div>
        <label htmlFor={`${uid}-name`} className={labelCls}>
          Gym name
        </label>
        <input
          id={`${uid}-name`}
          className={inputCls}
          type="text"
          required
          maxLength={80}
          autoComplete="off"
          enterKeyHint="next"
          autoFocus={props.autoFocus}
          placeholder="e.g. Downtown gym"
          value={props.name}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${uid}-error`}
          onChange={(e) => props.onName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor={`${uid}-location`} className={labelCls}>
          Location (optional)
        </label>
        <input
          id={`${uid}-location`}
          className={inputCls}
          type="text"
          maxLength={120}
          autoComplete="off"
          enterKeyHint="done"
          placeholder="e.g. Main St, 2nd floor"
          value={props.location}
          onChange={(e) => props.onLocation(e.target.value)}
        />
      </div>
      <p id={`${uid}-error`} role="alert" className="text-sm text-red-700 empty:hidden dark:text-red-400">
        {error}
      </p>
    </>
  );
}

export interface CreateGymFormProps {
  onCreated?: (gym: Gym) => void;
  /** Default "Create gym". */
  submitLabel?: string;
  /** When given, a Cancel button is shown. */
  onCancel?: () => void;
  autoFocus?: boolean;
}

/** Creates an empty gym (which becomes the active one). Name required, location optional. */
export function CreateGymForm({ onCreated, submitLabel = "Create gym", onCancel, autoFocus }: CreateGymFormProps) {
  const uid = useId();
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Give the gym a name.");
      document.getElementById(`${uid}-name`)?.focus();
      return;
    }
    let gym: Gym;
    try {
      gym = gymBuilderActions.createGym({ name, location });
    } catch (err) {
      if (!(err instanceof GymBuilderError)) throw err;
      setError(err.message);
      return;
    }
    setName("");
    setLocation("");
    setError("");
    onCreated?.(gym);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-3" aria-label="New gym">
      <GymFields
        uid={uid}
        name={name}
        location={location}
        onName={(v) => {
          setName(v);
          setError("");
        }}
        onLocation={setLocation}
        error={error}
        autoFocus={autoFocus}
      />
      <div className="flex flex-wrap gap-2">
        <Button type="submit" className="min-h-11 flex-1 basis-32">
          {submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" className="min-h-11" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

function EditGymForm({ gym, onClose }: { gym: Gym; onClose: () => void }) {
  const uid = useId();
  const [name, setName] = useState(gym.name);
  const [location, setLocation] = useState(gym.location ?? "");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    try {
      gymBuilderActions.updateGym(gym.id, { name, location });
    } catch (err) {
      if (!(err instanceof GymBuilderError)) throw err;
      setError(err.message);
      document.getElementById(`${uid}-name`)?.focus();
      return;
    }
    onClose();
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-3" aria-label={`Edit ${gym.name}`}>
      <GymFields
        uid={uid}
        name={name}
        location={location}
        onName={(v) => {
          setName(v);
          setError("");
        }}
        onLocation={setLocation}
        error={error}
        autoFocus
      />
      <div className="flex flex-wrap gap-2">
        <Button type="submit" className="min-h-11 flex-1 basis-32">
          Save
        </Button>
        <Button type="button" variant="secondary" className="min-h-11" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

type Panel = null | "edit" | "new" | "delete";

export function GymSwitcher() {
  const uid = useId();
  const { state, gym, inventory } = useActiveGym();
  const [panel, setPanel] = useState<Panel>(null);
  const [message, setMessage] = useState("");
  const focusNext = useRef<string | null>(null);
  useEffect(() => {
    if (!focusNext.current) return;
    const el = document.getElementById(focusNext.current);
    focusNext.current = null;
    el?.focus();
  });

  // No gyms at all: the page's empty state (with CreateGymForm) takes over.
  if (state.gyms.length === 0) return null;

  const close = (returnTo: "edit" | "new" | "delete" | "current") => {
    setPanel(null);
    focusNext.current = `${uid}-${returnTo}`;
  };
  const toggle = (next: Exclude<Panel, null>) => {
    setMessage("");
    setPanel((p) => (p === next ? null : next));
    if (next === "delete") focusNext.current = `${uid}-cancel-delete`;
  };

  const removedCount = inventory.filter((i) => i.removed).length;
  const deleteGym = () => {
    if (!gym) return;
    const name = gym.name;
    gymBuilderActions.deleteGym(gym.id);
    setMessage(`Deleted ${name}.`);
    close("current");
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end gap-2">
        <div className="min-w-0 flex-1 basis-56">
          {state.gyms.length > 1 || !gym ? (
            <>
              <label htmlFor={`${uid}-current`} className={labelCls}>
                Gym
              </label>
              <select
                id={`${uid}-current`}
                className={inputCls}
                value={gym?.id ?? ""}
                onChange={(e) => {
                  if (!e.target.value) return;
                  setPanel(null);
                  setMessage("");
                  gymBuilderActions.setActiveGym(e.target.value);
                }}
              >
                {!gym && <option value="">Choose a gym…</option>}
                {state.gyms.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                    {g.location ? ` — ${g.location}` : ""}
                  </option>
                ))}
              </select>
            </>
          ) : (
            <div id={`${uid}-current`} tabIndex={-1} className="outline-none">
              <p className={labelCls}>Gym</p>
              <p className="break-words text-base font-semibold text-zinc-900 dark:text-zinc-100">{gym.name}</p>
            </div>
          )}
          {gym?.location && <p className={`mt-1 break-words ${hintCls}`}>{gym.location}</p>}
        </div>
        <div className="flex flex-wrap gap-1">
          {gym && (
            <Button
              id={`${uid}-edit`}
              type="button"
              variant="secondary"
              className="min-h-11"
              aria-expanded={panel === "edit"}
              aria-label={`Rename ${gym.name} or set its location`}
              onClick={() => toggle("edit")}
            >
              Rename
            </Button>
          )}
          <Button id={`${uid}-new`} type="button" variant="secondary" className="min-h-11" aria-expanded={panel === "new"} onClick={() => toggle("new")}>
            New gym
          </Button>
          {gym && (
            <Button
              id={`${uid}-delete`}
              type="button"
              variant="ghost"
              className="min-h-11 text-red-700 dark:text-red-400"
              aria-expanded={panel === "delete"}
              aria-label={`Delete ${gym.name}`}
              onClick={() => toggle("delete")}
            >
              Delete
            </Button>
          )}
        </div>
      </div>

      <p role="status" aria-live="polite" className="text-sm text-emerald-800 empty:hidden dark:text-emerald-300">
        {message}
      </p>

      {panel === "edit" && gym && (
        <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
          <EditGymForm key={gym.id} gym={gym} onClose={() => close("edit")} />
        </div>
      )}

      {panel === "new" && (
        <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
          <p className={`mb-3 ${hintCls}`}>Starts empty and becomes the gym you’re looking at. Your other gyms stay as they are.</p>
          <CreateGymForm
            autoFocus
            onCancel={() => close("new")}
            onCreated={(created) => {
              setMessage(`Created ${created.name}.`);
              close("current");
            }}
          />
        </div>
      )}

      {panel === "delete" && gym && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-900 dark:bg-red-950/40">
          <p className="break-words text-sm text-red-900 dark:text-red-200">
            Delete “{gym.name}”
            {inventory.length > 0
              ? ` and its ${plural(inventory.length, "equipment entry", "equipment entries")}${removedCount > 0 ? ` (${removedCount} marked as removed)` : ""}`
              : " (it has no equipment yet)"}
            ? This can’t be undone.
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button type="button" variant="danger" className="min-h-10" onClick={deleteGym}>
              Delete gym
            </Button>
            <Button id={`${uid}-cancel-delete`} type="button" variant="secondary" className="min-h-10" onClick={() => close("delete")}>
              Keep it
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
