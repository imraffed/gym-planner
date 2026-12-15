import type { TutorialText } from "./helpers";
import { EXAMPLE_TUTORIALS } from "./example";
import { KNEE_TUTORIALS } from "./knee";
import { HIPS_TUTORIALS } from "./hips";
import { PUSH_TUTORIALS } from "./push";
import { ARMS_SHOULDERS_TUTORIALS } from "./arms-shoulders";
import { PULL_TUTORIALS } from "./pull";
import { CORE_CONDITIONING_TUTORIALS } from "./core-conditioning";

/** All written tutorials. One file per body region; ids are the planner's ExerciseIds. */
export const TUTORIAL_TEXTS: TutorialText[] = [
  ...EXAMPLE_TUTORIALS,
  ...KNEE_TUTORIALS,
  ...HIPS_TUTORIALS,
  ...PUSH_TUTORIALS,
  ...ARMS_SHOULDERS_TUTORIALS,
  ...PULL_TUTORIALS,
  ...CORE_CONDITIONING_TUTORIALS,
];
