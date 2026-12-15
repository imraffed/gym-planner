# Recorded landmark fixtures

Each JSON file holds pose landmarks only (33 points x [x, y, visibility] per sampled frame, 15
frames per second, rounded to 4 decimals). No video, image or audio is stored in this repository.

They were extracted on 2026-12-15 by this lane's own `pose-client.ts` (MediaPipe Pose Landmarker
`pose_landmarker_full`, `@mediapipe/tasks-vision` 1.4.0, GPU delegate, Chromium on macOS) from the
original, unmodified WebM files on Wikimedia Commons (one exception is noted in the table).

| Fixture | Source video | Author | Licence |
|---|---|---|---|
| `commons-barbell-back-squat.json` | [Barbell back squat exercise demonstration.webm](https://commons.wikimedia.org/wiki/File:Barbell_back_squat_exercise_demonstration.webm) | Your Move | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `commons-rack-squat.json` | [Squat - exercise demonstration video.webm](https://commons.wikimedia.org/wiki/File:Squat_-_exercise_demonstration_video.webm) | FitnessScape | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `commons-deadlift.json` | [Deadlift - exercise demonstration video.webm](https://commons.wikimedia.org/wiki/File:Deadlift_-_exercise_demonstration_video.webm) | FitnessScape | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `commons-interval-push-ups.json` | [Interval Push-ups.webm](https://commons.wikimedia.org/wiki/File:Interval_Push-ups.webm) (seconds 6 to 28, cropped to the lifter and re-encoded as H.264 before extraction, because the lifter is too small in the original frame) | Taco fleur | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `commons-single-leg-squat.json` | [Basic single leg squat.webm](https://commons.wikimedia.org/wiki/File:Basic_single_leg_squat.webm) | RickyBennison | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

Changes made: the videos were reduced to pose landmark coordinates. If landmark coordinates
count as an adaptation of a CC BY-SA work, the three CC BY-SA fixtures are offered under the same
licence (CC BY-SA 4.0).

None of these clips has a ground-truth measurement. They test that the pipeline behaves the same
way on real footage as it did when recorded (rep count, view gate, size gate); they are not
evidence of accuracy.
