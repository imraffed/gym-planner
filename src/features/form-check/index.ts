/**
 * Form-check lane public API. No React and no browser-only imports: this file runs in vitest
 * and on the server. UI lives in ./ui.tsx; the pose model is loaded only by ./pose-client.ts.
 */
import type { FormCheckApi } from "@/shared/contracts";
import { SUPPORTED } from "./exercises";
import { listReports } from "./store";

export const formCheck: FormCheckApi = {
  supportedExerciseIds: () => SUPPORTED.map((e) => e.id),
  listReports: (exerciseId) => listReports(exerciseId),
};
