/**
 * Worked example for tutorial authors: the tone, depth and citation discipline every
 * tutorial follows. See ../research/WRITER-BRIEF.md.
 */
import { cue, mistake, tutorial, type TutorialText } from "./helpers";

export const EXAMPLE_TUTORIALS: TutorialText[] = [
  tutorial("barbell-back-squat", {
    setup: [
      "Set the bar in the rack at about mid-chest height and set the safety pins or arms just below the lowest point the bar will reach.",
      "Grip the bar evenly, a little wider than your shoulders, and step under it so it rests across your upper back, on muscle rather than on your neck.",
      "Stand up to lift the bar off the hooks, take two or three short steps back, and place your feet about shoulder width apart with your toes turned out a little.",
      "Take a breath in and tighten your midsection before each rep.",
    ],
    execution: [
      "Bend at the hips and knees together and lower yourself under control, keeping your whole foot on the floor.",
      "Go as deep as you can while keeping your heels down and your trunk position steady. Thighs at least parallel to the floor is a common target.",
      "Push the floor away and stand up, letting your hips and chest rise at the same speed.",
      "Finish standing tall with hips and knees straight, breathe, and reset before the next rep.",
      "After the last rep, walk forward until the bar touches the rack uprights, then lower it onto the hooks.",
    ],
    cues: [
      cue(
        "squat-depth",
        "bottom",
        "Squat as deep as you can control. In training studies, deep squats produced more front-thigh muscle growth than shallow squats, and full squats produced more glute and inner-thigh growth than half squats with similar front-thigh growth. A large literature review concluded that deep squats do not raise injury risk to the passive tissues of the knee compared with half or quarter squats when technique is learned accurately and load is built up progressively. Knee forces do rise as the knee bends further, so work within a pain-free range if you have a knee problem.",
        [
          "bloomquist-2013-squat-range-of-motion",
          "kubo-2019-squat-depth-muscle-volume",
          "hartmann-2013-squat-depth-knee-spine-load",
          "escamilla-2001-squat-knee-biomechanics",
        ],
      ),
      cue(
        "knees-travel-forward",
        "eccentric",
        "Let your knees move forward over your toes as far as your squat needs. When lifters were stopped from letting the knees pass the toes, knee torque fell a little but hip torque rose about tenfold and the trunk leaned further forward. A review concluded that holding the knees back is likely not a useful general rule for healthy trained people.",
        ["fry-2003-knee-position-squat-torques", "illmeier-2023-anterior-knee-displacement-review"],
      ),
      cue(
        "knees-track-toes",
        "eccentric",
        "Keep each knee pointing the same way as the toes of that foot, on the way down and on the way up.",
      ),
      cue("heels-down", "bottom", "Keep your heels and the balls of your feet pressed into the floor through the whole rep."),
      cue(
        "neutral-spine",
        "bottom",
        "Hold the same trunk shape from start to finish: chest up, ribs down, lower back neither rounding nor over-arching.",
      ),
      cue(
        "bar-position",
        "setup",
        "Carry the bar high on the upper traps or a little lower across the rear shoulders, whichever feels secure. A review describes the high-bar squat as having more knee bend, a more upright torso and more quadriceps activity, and the low-bar squat as having more hip bend, more forward lean and more glute, inner-thigh and lower-back muscle activity.",
        ["glassbrook-2017-high-bar-low-bar-review"],
      ),
      cue(
        "stance-width",
        "setup",
        "Pick the stance width and toe angle that let you reach depth comfortably. Across EMG studies, stance width and foot rotation made little or no difference to quadriceps activity, and only glute activity was higher with the widest stance.",
        ["paoli-2009-squat-stance-width-emg", "clark-2012-squat-muscle-activation-review", "murray-2013-squat-foot-position-quadriceps-emg"],
      ),
    ],
    commonMistakes: [
      mistake(
        "knees-caving",
        "Your knees drift inward as you stand up.",
        "Lower the weight and push your knees out in line with your toes. If it keeps happening, check your ankle mobility: in studies of double-leg squats, simulating tight calves with a forefoot wedge increased inward knee movement, and in people whose knees moved inward a heel lift removed it. Lifting shoes or small plates under the heels are a simple test.",
        ["macrum-2012-ankle-dorsiflexion-squat-knee-valgus", "padua-2012-medial-knee-displacement-heel-lift"],
      ),
      mistake(
        "heels-lifting",
        "Your heels come off the floor near the bottom.",
        "Stop the descent where your heels stay down, widen your stance slightly, or squat in shoes with a raised heel while you work on ankle mobility.",
      ),
      mistake(
        "hips-rising-first",
        "Your hips shoot up first out of the bottom, turning the lift into a bow.",
        "Use a load you can control and think about driving your upper back into the bar as you push the floor away, so hips and chest rise together.",
      ),
      mistake(
        "partial-range",
        "Cutting the squat high once the bar gets heavy.",
        "Use a load that lets you reach the same depth on every rep. In a 12-week study, training with deep squats improved both deep and shallow squat strength, while shallow squat training mostly improved the shallow squat.",
        ["bloomquist-2013-squat-range-of-motion"],
      ),
    ],
  }),
];
