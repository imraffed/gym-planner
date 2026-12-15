/**
 * Saved reports (text and numbers only: no video, frames or landmarks). No React.
 */
import { createStore, type Store } from "@/shared/storage";
import type { ExerciseId } from "@/shared/types";
import type { FormCheckReport } from "./types";

/** localStorage is small; old reports fall off the end. */
export const MAX_REPORTS = 30;

export const reportStore: Store<FormCheckReport[]> = createStore<FormCheckReport[]>("form-check", "reports", []);

/** Newest first. Saving a report with an existing id replaces it (e.g. after rewording). */
export function saveReport(report: FormCheckReport): void {
  reportStore.set((prev) => [report, ...prev.filter((r) => r.id !== report.id)].slice(0, MAX_REPORTS));
}

export function deleteReport(id: string): void {
  reportStore.set((prev) => prev.filter((r) => r.id !== id));
}

export function listReports(exerciseId?: ExerciseId): FormCheckReport[] {
  const all = reportStore.get();
  return exerciseId === undefined ? all : all.filter((r) => r.exerciseId === exerciseId);
}
