# Planner exercise ids (stable)

Source of truth: `src/features/planner/data/exercises.ts` (read through `planner.listExercises()` / `planner.getExercise(id)`).
These ids are frozen: they will not be renamed or removed. New exercises may be appended.
Muscle lists were trimmed on 2026-12-15 to what the fetched evidence supports (dips, hammer curl, carries, conditioning drills, rotation and bird dog); ids did not change.

Count: 143

| id | name | pattern | primary muscles |
|---|---|---|---|
| `barbell-back-squat` | Barbell back squat | squat | quads, glutes |
| `barbell-front-squat` | Barbell front squat | squat | quads, glutes |
| `smith-machine-squat` | Smith machine squat | squat | quads, glutes |
| `leg-press` | Leg press | squat | quads, glutes |
| `hack-squat` | Hack squat | squat | quads, glutes |
| `pendulum-squat` | Pendulum squat | squat | quads, glutes |
| `belt-squat` | Belt squat | squat | quads, glutes |
| `goblet-squat` | Goblet squat | squat | quads, glutes |
| `bodyweight-squat` | Bodyweight squat | squat | quads, glutes |
| `dumbbell-lunge` | Dumbbell lunge | lunge | quads, glutes |
| `bulgarian-split-squat` | Bulgarian split squat | lunge | quads, glutes |
| `bodyweight-reverse-lunge` | Bodyweight reverse lunge | lunge | quads, glutes |
| `step-up` | Step-up | lunge | quads, glutes |
| `conventional-deadlift` | Conventional deadlift | hip_hinge | glutes, hamstrings, lower_back |
| `trap-bar-deadlift` | Trap bar deadlift | hip_hinge | glutes, quads, lower_back |
| `romanian-deadlift` | Romanian deadlift | hip_hinge | hamstrings, glutes |
| `single-leg-romanian-deadlift` | Single-leg Romanian deadlift | hip_hinge | hamstrings, glutes |
| `good-morning` | Good morning | hip_hinge | hamstrings, glutes, lower_back |
| `kettlebell-swing` | Kettlebell swing | hip_hinge | glutes, hamstrings |
| `cable-pull-through` | Cable pull-through | hip_hinge | glutes, hamstrings |
| `back-extension` | 45° back extension | hip_hinge | lower_back, glutes, hamstrings |
| `machine-back-extension` | Back extension machine | hip_hinge | lower_back |
| `barbell-hip-thrust` | Barbell hip thrust | hip_extension | glutes |
| `machine-hip-thrust` | Hip thrust machine | hip_extension | glutes |
| `dumbbell-hip-thrust` | Dumbbell hip thrust | hip_extension | glutes |
| `glute-bridge` | Glute bridge | hip_extension | glutes |
| `machine-glute-kickback` | Glute kickback machine | hip_extension | glutes |
| `cable-glute-kickback` | Cable glute kickback | hip_extension | glutes |
| `quadruped-hip-extension` | Quadruped hip extension | hip_extension | glutes |
| `leg-extension` | Leg extension | knee_extension | quads |
| `reverse-nordic` | Reverse Nordic | knee_extension | quads |
| `seated-leg-curl` | Seated leg curl | knee_flexion | hamstrings |
| `lying-leg-curl` | Lying leg curl | knee_flexion | hamstrings |
| `nordic-hamstring-curl` | Nordic hamstring curl | knee_flexion | hamstrings |
| `glute-ham-raise` | Glute-ham raise | knee_flexion | hamstrings |
| `stability-ball-leg-curl` | Stability ball leg curl | knee_flexion | hamstrings |
| `machine-hip-abduction` | Hip abduction machine | hip_abduction | abductors |
| `cable-hip-abduction` | Cable hip abduction | hip_abduction | abductors |
| `banded-lateral-walk` | Banded lateral walk | hip_abduction | abductors |
| `side-lying-hip-abduction` | Side-lying hip abduction | hip_abduction | abductors |
| `machine-hip-adduction` | Hip adduction machine | hip_adduction | adductors |
| `cable-hip-adduction` | Cable hip adduction | hip_adduction | adductors |
| `copenhagen-plank` | Copenhagen plank | hip_adduction | adductors |
| `side-lying-hip-adduction` | Side-lying hip adduction | hip_adduction | adductors |
| `machine-standing-calf-raise` | Standing calf raise machine | plantar_flexion | calves |
| `machine-seated-calf-raise` | Seated calf raise machine | plantar_flexion | calves |
| `leg-press-calf-raise` | Leg press calf raise | plantar_flexion | calves |
| `smith-machine-calf-raise` | Smith machine calf raise | plantar_flexion | calves |
| `dumbbell-calf-raise` | Dumbbell calf raise | plantar_flexion | calves |
| `bodyweight-calf-raise` | Single-leg bodyweight calf raise | plantar_flexion | calves |
| `barbell-bench-press` | Barbell bench press | horizontal_push | chest |
| `dumbbell-bench-press` | Dumbbell bench press | horizontal_push | chest |
| `smith-machine-bench-press` | Smith machine bench press | horizontal_push | chest |
| `machine-chest-press` | Chest press machine | horizontal_push | chest |
| `plate-loaded-chest-press` | Plate-loaded chest press | horizontal_push | chest |
| `incline-barbell-bench-press` | Incline barbell bench press | horizontal_push | chest, front_delts |
| `incline-dumbbell-press` | Incline dumbbell press | horizontal_push | chest, front_delts |
| `plate-loaded-incline-press` | Plate-loaded incline press | horizontal_push | chest, front_delts |
| `push-up` | Push-up | horizontal_push | chest |
| `dip` | Dip | horizontal_push | triceps |
| `assisted-dip` | Assisted dip | horizontal_push | triceps |
| `pec-deck-fly` | Pec deck fly | chest_fly | chest |
| `cable-fly` | Cable fly | chest_fly | chest |
| `dumbbell-fly` | Dumbbell fly | chest_fly | chest |
| `barbell-overhead-press` | Barbell overhead press | vertical_push | front_delts, triceps |
| `dumbbell-shoulder-press` | Dumbbell shoulder press | vertical_push | front_delts, triceps |
| `machine-shoulder-press` | Shoulder press machine | vertical_push | front_delts, triceps |
| `plate-loaded-shoulder-press` | Plate-loaded shoulder press | vertical_push | front_delts, triceps |
| `smith-machine-shoulder-press` | Smith machine shoulder press | vertical_push | front_delts, triceps |
| `landmine-press` | Landmine press | vertical_push | front_delts, triceps |
| `pike-push-up` | Pike push-up | vertical_push | front_delts, triceps |
| `dumbbell-lateral-raise` | Dumbbell lateral raise | shoulder_abduction | side_delts |
| `cable-lateral-raise` | Cable lateral raise | shoulder_abduction | side_delts |
| `machine-lateral-raise` | Lateral raise machine | shoulder_abduction | side_delts |
| `band-lateral-raise` | Band lateral raise | shoulder_abduction | side_delts |
| `machine-reverse-fly` | Reverse fly machine | shoulder_horizontal_abduction | rear_delts |
| `dumbbell-reverse-fly` | Dumbbell reverse fly | shoulder_horizontal_abduction | rear_delts |
| `cable-reverse-fly` | Cable reverse fly | shoulder_horizontal_abduction | rear_delts |
| `face-pull` | Face pull | shoulder_horizontal_abduction | rear_delts, upper_back |
| `band-pull-apart` | Band pull-apart | shoulder_horizontal_abduction | rear_delts |
| `prone-t-raise` | Prone T raise | shoulder_horizontal_abduction | rear_delts |
| `lat-pulldown` | Lat pulldown | vertical_pull | lats |
| `pull-up` | Pull-up | vertical_pull | lats |
| `chin-up` | Chin-up | vertical_pull | lats, biceps |
| `assisted-pull-up` | Assisted pull-up | vertical_pull | lats |
| `plate-loaded-pulldown` | Plate-loaded pulldown | vertical_pull | lats |
| `single-arm-cable-pulldown` | Single-arm cable pulldown | vertical_pull | lats |
| `band-lat-pulldown` | Band lat pulldown | vertical_pull | lats |
| `straight-arm-pulldown` | Straight-arm cable pulldown | vertical_pull | lats |
| `dumbbell-pullover` | Dumbbell pullover | vertical_pull | lats, chest |
| `seated-cable-row` | Seated cable row | horizontal_pull | lats, upper_back |
| `barbell-bent-over-row` | Barbell bent-over row | horizontal_pull | lats, upper_back |
| `dumbbell-row` | Single-arm dumbbell row | horizontal_pull | lats, upper_back |
| `chest-supported-dumbbell-row` | Chest-supported dumbbell row | horizontal_pull | lats, upper_back |
| `machine-seated-row` | Seated row machine | horizontal_pull | lats, upper_back |
| `plate-loaded-row` | Plate-loaded row | horizontal_pull | lats, upper_back |
| `t-bar-row` | T-bar row | horizontal_pull | lats, upper_back |
| `standing-cable-row` | Standing cable row | horizontal_pull | lats, upper_back |
| `inverted-row` | Inverted row | horizontal_pull | lats, upper_back |
| `band-row` | Band row | horizontal_pull | lats, upper_back |
| `barbell-curl` | Barbell curl | elbow_flexion | biceps |
| `dumbbell-curl` | Dumbbell curl | elbow_flexion | biceps |
| `incline-dumbbell-curl` | Incline dumbbell curl | elbow_flexion | biceps |
| `hammer-curl` | Hammer curl | elbow_flexion | biceps |
| `preacher-curl` | Preacher curl | elbow_flexion | biceps |
| `cable-curl` | Cable curl | elbow_flexion | biceps |
| `machine-biceps-curl` | Biceps curl machine | elbow_flexion | biceps |
| `band-curl` | Band curl | elbow_flexion | biceps |
| `cable-triceps-pushdown` | Cable triceps pushdown | elbow_extension | triceps |
| `overhead-cable-triceps-extension` | Overhead cable triceps extension | elbow_extension | triceps |
| `skull-crusher` | Lying triceps extension (skull crusher) | elbow_extension | triceps |
| `dumbbell-overhead-triceps-extension` | Dumbbell overhead triceps extension | elbow_extension | triceps |
| `machine-triceps-extension` | Triceps extension machine | elbow_extension | triceps |
| `band-triceps-pushdown` | Band triceps pushdown | elbow_extension | triceps |
| `close-grip-bench-press` | Close-grip bench press | elbow_extension | triceps, chest |
| `diamond-push-up` | Close-grip (diamond) push-up | elbow_extension | triceps, chest |
| `bench-dip` | Bench dip | elbow_extension | triceps |
| `crunch` | Crunch | trunk_flexion | abs |
| `reverse-crunch` | Reverse crunch | trunk_flexion | abs |
| `machine-ab-crunch` | Ab crunch machine | trunk_flexion | abs |
| `cable-crunch` | Cable crunch | trunk_flexion | abs |
| `stability-ball-crunch` | Stability ball crunch | trunk_flexion | abs |
| `hanging-leg-raise` | Hanging leg raise | trunk_flexion | abs, hip_flexors |
| `captains-chair-leg-raise` | Captain's chair leg raise | trunk_flexion | abs, hip_flexors |
| `machine-torso-rotation` | Torso rotation machine | trunk_rotation | obliques |
| `cable-woodchop` | Cable woodchop | trunk_rotation | obliques |
| `russian-twist` | Russian twist | trunk_rotation | obliques |
| `bicycle-crunch` | Bicycle crunch | trunk_rotation | obliques, abs |
| `plank` | Front plank | trunk_stability | abs |
| `side-plank` | Side plank | trunk_stability | obliques |
| `ab-wheel-rollout` | Ab wheel rollout | trunk_stability | abs |
| `pallof-press` | Pallof press | trunk_stability | obliques |
| `bird-dog` | Bird dog | trunk_stability | lower_back |
| `farmers-carry` | Farmer's carry | carry | obliques, abs |
| `suitcase-carry` | Suitcase carry | carry | obliques |
| `sled-push` | Sled push | conditioning | quads, calves |
| `battle-rope-waves` | Battle rope waves | conditioning | front_delts |
| `jump-rope` | Jump rope | conditioning | calves |
| `medicine-ball-slam` | Medicine ball slam | conditioning | lats, abs |
| `box-jump` | Box jump | conditioning | quads, glutes |
| `burpee` | Burpee | conditioning | quads, chest |
| `mountain-climber` | Mountain climber | conditioning | abs, hip_flexors |
| `jump-squat` | Jump squat | conditioning | quads, glutes |
