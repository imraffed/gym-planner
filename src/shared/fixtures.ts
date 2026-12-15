/**
 * Tiny fixtures so lanes can build and test before the planner's real library lands.
 * The planner lane MUST keep these exercise ids in its real library.
 * Use in tests/mocks only; production code calls the planner API.
 */
import type { Exercise } from "./types";

export const FIXTURE_EXERCISES: Exercise[] = [
  { id: "barbell-back-squat", name: "Barbell back squat", movementPattern: "squat", primaryMuscles: ["quads", "glutes"], secondaryMuscles: ["adductors", "lower_back"], equipmentOptions: [["barbell", "weight-plates", "squat-rack"]], unilateral: false, compound: true, circuitFriendly: false, citationIds: [] },
  { id: "leg-press", name: "Leg press", movementPattern: "squat", primaryMuscles: ["quads", "glutes"], secondaryMuscles: ["adductors"], equipmentOptions: [["leg-press-machine"]], unilateral: false, compound: true, circuitFriendly: false, citationIds: [] },
  { id: "goblet-squat", name: "Goblet squat", movementPattern: "squat", primaryMuscles: ["quads", "glutes"], secondaryMuscles: ["abs"], equipmentOptions: [["dumbbells"], ["kettlebells"]], unilateral: false, compound: true, circuitFriendly: true, citationIds: [] },
  { id: "barbell-bench-press", name: "Barbell bench press", movementPattern: "horizontal_push", primaryMuscles: ["chest"], secondaryMuscles: ["front_delts", "triceps"], equipmentOptions: [["bench-press-station", "barbell", "weight-plates"], ["squat-rack", "flat-bench", "barbell", "weight-plates"]], unilateral: false, compound: true, circuitFriendly: false, citationIds: [] },
  { id: "dumbbell-bench-press", name: "Dumbbell bench press", movementPattern: "horizontal_push", primaryMuscles: ["chest"], secondaryMuscles: ["front_delts", "triceps"], equipmentOptions: [["dumbbells", "flat-bench"], ["dumbbells", "adjustable-bench"]], unilateral: false, compound: true, circuitFriendly: false, citationIds: [] },
  { id: "push-up", name: "Push-up", movementPattern: "horizontal_push", primaryMuscles: ["chest"], secondaryMuscles: ["front_delts", "triceps", "abs"], equipmentOptions: [[]], unilateral: false, compound: true, circuitFriendly: true, citationIds: [] },
  { id: "lat-pulldown", name: "Lat pulldown", movementPattern: "vertical_pull", primaryMuscles: ["lats"], secondaryMuscles: ["biceps", "upper_back"], equipmentOptions: [["lat-pulldown-machine"]], unilateral: false, compound: true, circuitFriendly: false, citationIds: [] },
  { id: "pull-up", name: "Pull-up", movementPattern: "vertical_pull", primaryMuscles: ["lats"], secondaryMuscles: ["biceps", "upper_back"], equipmentOptions: [["pull-up-bar"]], unilateral: false, compound: true, circuitFriendly: true, citationIds: [] },
  { id: "seated-cable-row", name: "Seated cable row", movementPattern: "horizontal_pull", primaryMuscles: ["lats", "upper_back"], secondaryMuscles: ["biceps", "rear_delts"], equipmentOptions: [["seated-cable-row-machine"]], unilateral: false, compound: true, circuitFriendly: false, citationIds: [] },
  { id: "romanian-deadlift", name: "Romanian deadlift", movementPattern: "hip_hinge", primaryMuscles: ["hamstrings", "glutes"], secondaryMuscles: ["lower_back"], equipmentOptions: [["barbell", "weight-plates"], ["dumbbells"]], unilateral: false, compound: true, circuitFriendly: false, citationIds: [] },
];
