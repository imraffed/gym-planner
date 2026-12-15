/**
 * Upper-body pushing tutorials: presses, push-ups, dips, flyes and overhead presses.
 * Written to ../research/WRITER-BRIEF.md. Evidence statements follow the `supports`
 * sentence of each cited source; everything without citation ids is a coaching cue.
 */
import { cue, mistake, tutorial, type TutorialText } from "./helpers";

export const PUSH_TUTORIALS: TutorialText[] = [
  tutorial("barbell-bench-press", {
    setup: [
      "Set the bar hooks so you can unrack with your arms almost straight. If you are benching in a rack, set the safety arms as high as they can go without the bar touching them at the bottom of a rep.",
      "Lie back with your eyes under the bar and plant both feet flat on the floor.",
      "Pull your shoulder blades back and down into the bench and lift your chest a little, keeping your glutes on the bench.",
      "Grip the bar evenly, a little wider than your shoulders, with your thumbs wrapped around it.",
      "Straighten your arms to lift the bar off the hooks and bring it over your shoulders before the first rep.",
    ],
    execution: [
      "Take a breath in, then lower the bar under control to your lower chest.",
      "Touch your chest lightly without bouncing, with your forearms close to vertical.",
      "Press the bar up and slightly back until it is over your shoulders and your elbows are straight.",
      "Breathe out near the top and reset your shoulder blades if they have moved.",
      "After the last rep, lock your elbows first, then move the bar back until it touches the uprights and lower it onto the hooks.",
    ],
    cues: [
      cue(
        "grip-width",
        "setup",
        "Take a grip a little wider than your shoulders and keep it the same on both sides. Grip width shifts the work between joints: narrower grips produced larger elbow joint moments and higher triceps EMG, wider grips produced larger shoulder joint moments, and in 1-RM testing wide and medium grips allowed slightly higher loads than a narrow grip. In a musculoskeletal-model study, grips narrower than 1.5 times shoulder width (measured between the bony tips of the shoulders) lowered the modelled compression at the joint on top of the shoulder.",
        [
          "mausehund-2022-bench-press-joint-moments",
          "saeterbakken-2021-grip-width-bench-press",
          "larsen-2021-grip-width-bench-press-kinetics",
          "noteboom-2024-bench-press-shoulder-loads",
        ],
      ),
      cue(
        "shoulder-blades-set",
        "setup",
        "Keep your shoulder blades pulled back against the bench for the whole set. In a musculoskeletal-model study of the bench press, pulling the shoulder blades back lowered the modelled backward shear force at the shoulder joint and the modelled rotator cuff activity.",
        ["noteboom-2024-bench-press-shoulder-loads"],
      ),
      cue(
        "bench-arch",
        "setup",
        "Use a small, comfortable arch in your lower back with your glutes on the bench. In competitive powerlifters, 1RM did not differ between a flat technique with a natural arch and a pronounced arch.",
        ["garcia-ramos-2021-flat-vs-arched-bench-press"],
      ),
      cue(
        "bar-path",
        "concentric",
        "Lower the bar to your lower chest and press it up and slightly back so it finishes over your shoulders. Expect this to change as you tire: in recreational lifters taking a set at 75% of 1RM to failure, lift time more than doubled from the first to the last rep and the bar path shifted to stay more directly over the shoulder.",
        ["duffey-2007-bench-press-bar-kinematics-fatigue"],
      ),
      cue(
        "elbow-angle",
        "eccentric",
        "Let your elbows travel at an angle between tucked against your ribs and straight out to the sides, wherever your shoulders feel comfortable. A review reported that up to 36% of documented resistance-training injuries and disorders occur at the shoulder, and found little evidence identifying the variables that predict injury.",
        ["kolber-2010-shoulder-injuries-resistance-training"],
      ),
      cue(
        "full-lockout",
        "top",
        "Finish each rep with your elbows straight and the bar still. Across EMG studies of the barbell bench press, the chest and triceps showed similar activity, both higher than the front of the shoulder.",
        ["stastny-2017-bench-press-muscle-emg-review"],
      ),
    ],
    commonMistakes: [
      mistake(
        "bouncing-at-bottom",
        "The bar drops quickly and rebounds off your chest.",
        "Slow the last part of the descent, touch your shirt lightly, and press from a still bar. Lower the load if you cannot.",
      ),
      mistake(
        "hips-lifting-off-bench",
        "Your glutes come off the bench as you press.",
        "Move your feet so they are flat and slightly behind your knees, push them into the floor, and keep your glutes in contact with the bench on every rep.",
      ),
      mistake(
        "shoulders-rolling-forward",
        "Your shoulders lift off the bench and roll forward at the top of the press.",
        "Stop the rep when your elbows are straight without reaching further, and set your shoulder blades back and down again before the next rep.",
      ),
      mistake(
        "uneven-bar",
        "One side of the bar rises faster or sits lower than the other.",
        "Use the rings on the bar to place both hands the same distance from the center, and use a load you can press level.",
      ),
    ],
  }),

  tutorial("dumbbell-bench-press", {
    setup: [
      "Set the bench flat. Sit on the end with a dumbbell resting upright on each thigh.",
      "Lie back and use your thighs to help bring the dumbbells to the sides of your chest.",
      "Plant your feet flat, pull your shoulder blades back and down into the bench, and lift your chest a little.",
      "Press the dumbbells up over your shoulders with your palms facing your feet or turned in slightly, whichever is more comfortable.",
    ],
    execution: [
      "Take a breath in and lower both dumbbells under control, letting your elbows bend and travel out and down.",
      "Stop when your upper arms are about level with your torso and your forearms are vertical.",
      "Press both dumbbells up together until your elbows are straight and the weights are over your shoulders.",
      "After the last rep, lower the dumbbells to your chest, bring your knees up to meet them, and sit up. Do not drop them out to the sides.",
    ],
    cues: [
      cue("shoulder-blades-set", "setup", "Keep your shoulder blades pulled back and down against the bench throughout the set."),
      cue("wrists-stacked", "bottom", "Keep each wrist straight and directly above its elbow at the bottom of the rep."),
      cue(
        "full-range-of-motion",
        "bottom",
        "Lower the dumbbells until your upper arms are about level with your torso, to the same depth on every rep.",
      ),
      cue("controlled-lowering", "eccentric", "Lower both dumbbells at the same steady speed so they reach the bottom together."),
      cue(
        "weights-over-shoulders",
        "top",
        "Finish with the dumbbells over your shoulders and your elbows straight. They do not need to touch.",
      ),
      cue(
        "load-selection",
        "setup",
        "Pick dumbbells you can control, not half of your barbell load in each hand. In one study comparing Smith machine, barbell and dumbbell chest presses, the dumbbells were lifted with less load and gave lower triceps activity, with similar chest and front-shoulder activity; a study at 6RM loads likewise found no difference in chest and front-shoulder EMG amplitude between barbell and dumbbell bench presses.",
        ["saeterbakken-2011-chest-press-stability", "welsch-2005-bench-press-dumbbell-fly-emg"],
      ),
    ],
    commonMistakes: [
      mistake(
        "partial-range",
        "The dumbbells stop well above chest level because the load is too heavy.",
        "Use lighter dumbbells and lower until your upper arms are about level with your torso on every rep.",
      ),
      mistake(
        "dumbbells-drifting",
        "The dumbbells wobble or drift toward your head or your hips as you press.",
        "Lower the load, keep your forearms vertical, and press each dumbbell along the same path it came down.",
      ),
      mistake(
        "uneven-press",
        "One arm locks out before the other.",
        "Slow the rep down and match the speed of your slower arm, so both dumbbells leave the bottom and reach the top together.",
      ),
    ],
  }),

  tutorial("incline-barbell-bench-press", {
    setup: [
      "Use an incline bench press station, or set an adjustable bench to a low to moderate incline inside a rack and set the hooks so you can unrack with your arms almost straight.",
      "In a rack, set the safety arms as high as they can go without the bar touching them at the bottom of a rep.",
      "Sit back with your eyes under the bar, plant your feet flat, and pull your shoulder blades back and down into the pad.",
      "Grip the bar evenly, a little wider than your shoulders, with your thumbs wrapped around it.",
      "Straighten your arms to lift the bar off the hooks and bring it over your shoulders.",
    ],
    execution: [
      "Take a breath in and lower the bar under control to your upper chest, just below your collarbones.",
      "Touch your chest lightly with your forearms vertical.",
      "Press the bar straight up until your elbows are straight and the bar is over your shoulders.",
      "After the last rep, lock your elbows, then move the bar back to the uprights and lower it onto the hooks.",
    ],
    cues: [
      cue(
        "bench-angle",
        "setup",
        "Choose a low to moderate incline and use the same setting each session. EMG findings on bench angle are mixed: in one study upper-chest EMG peaked at 30 degrees and front-shoulder EMG was highest at 60 degrees, another found higher upper-chest EMG at 44 and 56 degrees than flat with front-shoulder EMG higher at every incline, a third found no difference in upper-chest EMG between flat, 30 and 45 degree benches over the whole lifting phase, and in competitive bench pressers chest EMG did not differ significantly between incline, flat and decline. EMG is muscle activity, not muscle growth.",
        [
          "rodriguez-ridao-2020-bench-inclination-emg",
          "trebs-2010-chest-press-angles-emg",
          "lauver-2016-bench-angle-emg",
          "saeterbakken-2017-bench-press-variations",
        ],
      ),
      cue("shoulder-blades-set", "setup", "Keep your shoulder blades pulled back and down against the pad for the whole set."),
      cue("bar-path", "eccentric", "Lower the bar to your upper chest and press it straight up, keeping it over your shoulders rather than letting it drift toward your stomach."),
      cue("wrists-stacked", "bottom", "Keep your wrists straight and directly above your elbows at the bottom."),
      cue("hips-on-seat", "concentric", "Keep your glutes on the seat and your upper back on the pad as you press."),
      cue("full-lockout", "top", "Finish each rep with your elbows straight and the bar over your shoulders."),
    ],
    commonMistakes: [
      mistake(
        "using-flat-bench-load",
        "Loading the bar with your flat bench weight and missing reps or cutting them short.",
        "Start lighter than your flat bench. In competitive bench pressers, the 6RM load was lower on the incline than on the flat bench.",
        ["saeterbakken-2017-bench-press-variations"],
      ),
      mistake(
        "hips-lifting-off-seat",
        "Your hips slide forward or lift so that your torso flattens out as the reps get hard.",
        "Keep your glutes against the seat and your feet flat. If you cannot, the load is too heavy for this angle.",
      ),
      mistake(
        "bouncing-at-bottom",
        "The bar drops quickly and rebounds off your chest.",
        "Slow the last part of the descent and touch your chest lightly before you press.",
      ),
    ],
  }),

  tutorial("incline-dumbbell-press", {
    setup: [
      "Set the adjustable bench to a low to moderate incline and, if the seat tilts, raise it a notch so you do not slide down.",
      "Sit with a dumbbell resting upright on each thigh, then lie back and use your thighs to help bring the dumbbells to your shoulders.",
      "Plant your feet flat and pull your shoulder blades back and down into the pad.",
      "Press the dumbbells up over your shoulders to start.",
    ],
    execution: [
      "Take a breath in and lower both dumbbells under control toward the sides of your upper chest.",
      "Stop when your upper arms are about level with your torso and your forearms are vertical.",
      "Press both dumbbells straight up until your elbows are straight and the weights are over your shoulders.",
      "After the last rep, lower the dumbbells to your shoulders, then to your thighs, and sit up.",
    ],
    cues: [
      cue(
        "bench-angle",
        "setup",
        "Choose a low to moderate incline and use the same setting each session. In bench press studies that compared angles, upper-chest EMG peaked at a 30-degree incline in one study and was higher at 44 and 56 degrees than flat in another, while front-shoulder EMG was highest at 60 degrees in the first study and higher at every incline than flat in the second. These studies measured muscle activity, not muscle growth.",
        ["rodriguez-ridao-2020-bench-inclination-emg", "trebs-2010-chest-press-angles-emg"],
      ),
      cue("shoulder-blades-set", "setup", "Keep your shoulder blades pulled back and down against the pad throughout the set."),
      cue("wrists-stacked", "bottom", "Keep each wrist straight and directly above its elbow at the bottom of the rep."),
      cue(
        "full-range-of-motion",
        "bottom",
        "Lower the dumbbells until your upper arms are about level with your torso, to the same depth on every rep.",
      ),
      cue("vertical-press-path", "concentric", "Press the dumbbells straight up toward the ceiling, not forward over your stomach."),
    ],
    commonMistakes: [
      mistake(
        "hips-lifting-off-seat",
        "Your hips slide forward and your lower back arches hard, turning the incline into a flat press.",
        "Keep your glutes on the seat and your ribs down. Use lighter dumbbells if you need the arch to finish the rep.",
      ),
      mistake(
        "partial-range",
        "The dumbbells stop well short of chest level.",
        "Use a load that lets you lower until your upper arms are about level with your torso on every rep.",
      ),
      mistake(
        "dumbbells-drifting",
        "The dumbbells drift forward or wobble on the way up.",
        "Keep your forearms vertical and finish each rep with the weights directly over your shoulders.",
      ),
    ],
  }),

  tutorial("smith-machine-bench-press", {
    setup: [
      "Place the bench in the center of the Smith machine and lie down to check that the bar comes down to your lower chest. Slide the bench forward or back until it does.",
      "Set the safety stops as high as they can go without the bar touching them at the bottom of a rep.",
      "Set the bar on hooks you can reach with your arms almost straight.",
      "Lie back, plant your feet flat, pull your shoulder blades back and down, and grip the bar evenly a little wider than your shoulders.",
      "Lift the bar slightly and rotate your wrists to release it from the hooks.",
    ],
    execution: [
      "Take a breath in and lower the bar under control to your lower chest.",
      "Touch your chest lightly with your forearms close to vertical.",
      "Press the bar up along the rails until your elbows are straight.",
      "After the last rep, press to the top and rotate your wrists to hook the bar. Check that both hooks have caught before you let go.",
    ],
    cues: [
      cue(
        "bench-position",
        "setup",
        "Position the bench so the bar meets your lower chest at the bottom and your forearms are vertical there. The bar path is fixed, so the bench position decides where it lands.",
      ),
      cue(
        "grip-width",
        "setup",
        "Grip a little wider than your shoulders, the same distance on each side. In a musculoskeletal-model study of the bench press, grips narrower than 1.5 times shoulder width (measured between the bony tips of the shoulders) lowered the modelled compression at the joint on top of the shoulder.",
        ["noteboom-2024-bench-press-shoulder-loads"],
      ),
      cue("shoulder-blades-set", "setup", "Keep your shoulder blades pulled back and down against the bench for the whole set."),
      cue("controlled-lowering", "eccentric", "Lower the bar at a steady speed and touch your chest lightly."),
      cue("wrists-stacked", "bottom", "Keep your wrists straight and directly above your elbows at the bottom."),
      cue("full-lockout", "top", "Finish each rep with your elbows straight before starting the next one."),
    ],
    commonMistakes: [
      mistake(
        "bar-too-high-on-chest",
        "The bar comes down toward your neck or collarbones because the bench is too far forward.",
        "Rack the bar, slide the bench until the bar lands on your lower chest, and check with an empty bar before loading.",
      ),
      mistake(
        "bouncing-at-bottom",
        "The bar drops quickly and rebounds off your chest.",
        "Slow the last part of the descent and press from a light touch.",
      ),
      mistake(
        "assuming-barbell-load",
        "Loading the Smith machine with the same weight you use on another chest press and missing reps.",
        "Find your working weight on this machine separately. In one study comparing Smith machine, barbell and dumbbell chest presses, the dumbbells were lifted with less load, so loads do not necessarily carry over one-to-one between implements.",
        ["saeterbakken-2011-chest-press-stability"],
      ),
    ],
  }),

  tutorial("machine-chest-press", {
    setup: [
      "Adjust the seat so the handles are level with the middle of your chest when you sit with your back against the pad.",
      "If the machine has a start-position lever or foot pedal, set it so the handles start about level with the front of your chest, not far behind it.",
      "Select the weight with the pin and check that it is fully inserted.",
      "Sit with your back and head against the pad, feet flat on the floor, and pull your shoulder blades back and down.",
      "Grip the handles with your wrists straight and your elbows below shoulder height.",
    ],
    execution: [
      "Press the handles forward until your elbows are straight, keeping your back against the pad.",
      "Pause briefly without letting your shoulders roll forward.",
      "Return under control until your hands are level with the front of your chest.",
      "Stop just before the weight plates touch the stack, then start the next rep. Breathe out as you press and in as you return.",
    ],
    cues: [
      cue(
        "seat-height",
        "setup",
        "Set the seat so the handles line up with the middle of your chest. In one EMG study at 80% of 1RM, during the lifting phase, mid-chest EMG was similar on a chest press machine and the flat bench press, while upper-chest, triceps long head and side-shoulder EMG were lower on the machine.",
        ["coratella-2020-bench-press-variations-chest-press-machine"],
      ),
      cue(
        "shoulder-blades-set",
        "setup",
        "Keep your shoulder blades back and down against the pad from the first rep to the last.",
      ),
      cue("wrists-stacked", "concentric", "Keep your wrists straight and your forearms in line with the direction the handles travel."),
      cue("controlled-lowering", "eccentric", "Let the handles come back at a steady speed. The weight plates should not slam onto the stack."),
      cue(
        "full-range-of-motion",
        "bottom",
        "Bring your hands back to the front of your chest on every rep, then press to straight elbows.",
      ),
    ],
    commonMistakes: [
      mistake(
        "shoulders-rolling-forward",
        "Your shoulders round forward and your upper back leaves the pad at the end of the press.",
        "Stop when your elbows are straight and keep your shoulder blades against the pad. Lower the weight if you have to reach to finish.",
      ),
      mistake(
        "seat-too-low",
        "The handles sit at or above shoulder height and your elbows ride up beside your ears.",
        "Raise the seat until the handles are level with the middle of your chest.",
      ),
      mistake(
        "partial-range",
        "Short, fast reps where the handles barely move.",
        "Reduce the weight and bring your hands back to chest level on each rep.",
      ),
    ],
  }),

  tutorial("plate-loaded-chest-press", {
    setup: [
      "Load the same weight on each side and make sure the plates are pushed fully onto the pegs.",
      "Adjust the seat so the handles are level with the middle of your chest when your back is against the pad.",
      "Sit with your back and head against the pad and your feet flat on the floor or on the footrests.",
      "Pull your shoulder blades back and down and grip the handles with straight wrists.",
    ],
    execution: [
      "Press both handles forward until your elbows are straight. The arms move separately on most of these machines, so push evenly with both.",
      "Pause briefly at the top without letting your shoulders roll forward.",
      "Return under control until your hands are level with the front of your chest.",
      "Stop just before the arms settle on their rests, then start the next rep.",
    ],
    cues: [
      cue("seat-height", "setup", "Set the seat so the handles line up with the middle of your chest and your elbows sit below shoulder height."),
      cue(
        "shoulder-blades-set",
        "setup",
        "Keep your shoulder blades back and down against the pad throughout. In a musculoskeletal-model study of the barbell bench press, pulling the shoulder blades back lowered the modelled backward shear force at the shoulder joint and the modelled rotator cuff activity. This has not been tested on a machine.",
        ["noteboom-2024-bench-press-shoulder-loads"],
      ),
      cue("even-press", "concentric", "Move both handles at the same speed so they reach the top together."),
      cue("controlled-lowering", "eccentric", "Lower the handles at a steady speed without letting the arms drop onto their rests."),
      cue("full-lockout", "top", "Finish each rep with your elbows straight and your back still on the pad."),
    ],
    commonMistakes: [
      mistake(
        "uneven-press",
        "One arm of the machine finishes ahead of the other.",
        "Slow down and match your slower side. You can also press one arm at a time with a lighter load to practice.",
      ),
      mistake(
        "hips-lifting-off-seat",
        "Your hips lift or your lower back arches away from the pad to move the weight.",
        "Keep your glutes on the seat and take a plate off each side.",
      ),
      mistake(
        "partial-range",
        "The handles only travel through the top part of the press.",
        "Use a load that lets you bring your hands back to chest level on every rep.",
      ),
    ],
  }),

  tutorial("plate-loaded-incline-press", {
    setup: [
      "Load the same weight on each side and push the plates fully onto the pegs.",
      "Adjust the seat so the handles start level with your upper chest, just below your collarbones.",
      "Sit with your back and head against the pad and your feet flat.",
      "Pull your shoulder blades back and down and grip the handles with straight wrists.",
    ],
    execution: [
      "Press the handles up and forward along the machine's path until your elbows are straight.",
      "Pause briefly at the top with your back still against the pad.",
      "Return under control until your hands are level with your upper chest.",
      "Stop just before the arms settle on their rests, then start the next rep.",
    ],
    cues: [
      cue("seat-height", "setup", "Set the seat so the handles start level with your upper chest, not above your shoulders."),
      cue("shoulder-blades-set", "setup", "Keep your shoulder blades back and down against the pad for the whole set."),
      cue("wrists-stacked", "concentric", "Keep your wrists straight and your elbows directly behind the handles as you press."),
      cue("controlled-lowering", "eccentric", "Lower the handles at a steady speed, with both sides moving together."),
      cue("full-range-of-motion", "bottom", "Bring your hands back to upper-chest level on every rep, then press to straight elbows."),
    ],
    commonMistakes: [
      mistake(
        "hips-lifting-off-seat",
        "Your hips slide forward or lift off the seat as you press.",
        "Keep your glutes on the seat and your feet flat. Take weight off if you cannot.",
      ),
      mistake(
        "shrugging",
        "Your shoulders rise toward your ears as the handles go up.",
        "Set your shoulder blades down before each rep and stop the press when your elbows are straight.",
      ),
      mistake(
        "partial-range",
        "The handles only move through the top part of the press.",
        "Use a load that lets you return to upper-chest level on every rep.",
      ),
    ],
  }),

  tutorial("push-up", {
    setup: [
      "Place your hands on the floor about shoulder width apart, with your fingers pointing forward.",
      "Step your feet back so you are on your toes with your arms straight and your hands under your shoulders.",
      "Tighten your midsection and squeeze your glutes so your body forms a straight line from head to heels.",
      "Look at the floor a little ahead of your hands so your neck stays in line with your back.",
    ],
    execution: [
      "Bend your elbows and lower your whole body as one piece.",
      "Stop when your chest is just above the floor.",
      "Push the floor away until your elbows are straight, keeping your hips level with your shoulders.",
      "Breathe in on the way down and out on the way up.",
    ],
    cues: [
      cue(
        "straight-body-line",
        "eccentric",
        "Keep your head, shoulders, hips and heels in one straight line for the whole rep.",
      ),
      cue(
        "hand-position",
        "setup",
        "Start with your hands about shoulder width apart. In an EMG study of push-ups, chest and triceps activity were both greater with a narrow hand base than with a wide one.",
        ["cogley-2005-push-up-hand-position-emg"],
      ),
      cue(
        "elbow-angle",
        "eccentric",
        "Let your elbows point back and out at an angle, partway between your ribs and straight out to the sides.",
      ),
      cue(
        "full-range-of-motion",
        "bottom",
        "Lower until your chest is just above the floor on every rep. In a study of standard and knee push-ups, the hands supported a larger share of body mass in the bottom position than at the top.",
        ["suprak-2011-push-up-body-mass-supported"],
      ),
      cue("full-arm-extension", "top", "Finish each rep with your elbows straight and your shoulders over your hands."),
      cue("head-neutral", "eccentric", "Keep your neck in line with your back. Your chest, not your chin or forehead, reaches the floor first."),
    ],
    commonMistakes: [
      mistake(
        "hips-sagging",
        "Your hips drop toward the floor and your lower back arches.",
        "Squeeze your glutes and tighten your midsection before each rep. If you cannot hold the line, make the push-up lighter: at the start of a knee push-up the hands carried 52.9% of body weight compared with 66.4% in a normal push-up, and both hands-elevated and bent-knee push-ups produced lower peak force than other variations.",
        ["gouvali-2005-push-up-variants", "ebben-2011-push-up-variations-kinetics"],
      ),
      mistake(
        "hips-piking",
        "Your hips stick up in the air so your body forms an upside-down V.",
        "Walk your feet back, bring your hips down level with your shoulders, and keep your glutes tight.",
      ),
      mistake(
        "partial-range",
        "Only bending your elbows a little, or reaching for the floor with your head.",
        "Lower your chest to just above the floor. Put a folded towel under your chest as a target, or raise your hands on a bench until you can do full reps.",
      ),
      mistake(
        "outgrowing-bodyweight",
        "Sets run to very high rep counts and stop being challenging.",
        "Add load with a resistance band across your upper back, or raise your feet. In randomized trials, band-resisted push-ups at a 6RM load gave strength gains similar to 6RM bench press training over five weeks, and push-ups matched to a 40% 1RM bench press load increased chest and triceps thickness over eight weeks as bench pressing at that load did. In a separate study, feet-elevated push-ups produced higher peak force than regular push-ups.",
        [
          "calatayud-2015-bench-press-vs-push-up-strength",
          "kikuchi-2017-low-load-bench-press-vs-push-up",
          "ebben-2011-push-up-variations-kinetics",
        ],
      ),
    ],
  }),

  tutorial("dip", {
    setup: [
      "On a dip station, choose a bar width a little wider than your shoulders if the bars are angled. On rings, set them at about hip height and the same height on both sides.",
      "Grip the bars or rings with your palms facing in and step or jump up so your arms are straight and your shoulders are over your hands.",
      "Push your shoulders down away from your ears and tighten your midsection.",
      "Bend your knees or keep your legs straight, whichever lets you clear the floor, and hold them still.",
    ],
    execution: [
      "Bend your elbows and lower yourself under control, letting your torso lean forward a little.",
      "Stop when your upper arms are about parallel to the floor, or earlier if that is as far as you can go comfortably.",
      "Push down into the bars or rings until your elbows are straight.",
      "Breathe in on the way down and out on the way up.",
    ],
    cues: [
      cue("shoulders-down", "setup", "Keep your shoulders pushed down away from your ears, at the top and at the bottom."),
      cue(
        "dip-depth",
        "bottom",
        "Lower until your upper arms are about parallel to the floor, to the same depth on every rep. In a study comparing dip types, bar and ring dips needed less backward shoulder range than bench dips, and peak triceps EMG was higher on bars and rings than on a bench.",
        ["mckenzie-2022-bench-bar-ring-dips"],
      ),
      cue(
        "torso-lean",
        "eccentric",
        "Hold one torso angle through the rep. Many lifters use a slight forward lean for a chest-focused dip and a more upright torso for a triceps-focused dip.",
      ),
      cue("elbow-angle", "eccentric", "Let your elbows bend back behind you rather than swinging wide out to the sides."),
      cue("controlled-lowering", "eccentric", "Lower at a steady speed and come to a stop at the bottom before pushing up."),
      cue("full-arm-extension", "top", "Finish each rep with your elbows straight and your body still."),
    ],
    commonMistakes: [
      mistake(
        "shrugging",
        "Your shoulders rise up to your ears as you lower.",
        "Push the bars or rings down and think about making your neck long before each rep. Use the assisted dip machine if you cannot hold that position.",
      ),
      mistake(
        "partial-range",
        "Only bending your elbows a little before pushing back up.",
        "Lower until your upper arms are about parallel to the floor. Use assistance or fewer reps so that every rep reaches the same depth.",
      ),
      mistake(
        "swinging-legs",
        "Your legs kick or your body swings to help you out of the bottom.",
        "Cross your ankles, squeeze your glutes, and pause for a moment at the bottom of each rep.",
      ),
      mistake(
        "bouncing-at-bottom",
        "Dropping quickly into the bottom and rebounding out of it.",
        "Take the descent slowly enough that you could stop at any point, then push up from a still position.",
      ),
    ],
  }),

  tutorial("assisted-dip", {
    setup: [
      "Select the assistance weight with the pin. On this machine a heavier setting gives you more help, so start with more than you think you need.",
      "If the handles adjust, set them to the dip position, a little wider than your shoulders.",
      "Grip the handles, then place your knees on the pad or your feet on the platform one at a time, following the steps on the machine.",
      "Start with your arms straight, your shoulders pushed down away from your ears, and your torso tall.",
    ],
    execution: [
      "Bend your elbows and lower yourself under control, letting your torso lean forward a little.",
      "Stop when your upper arms are about parallel to the floor.",
      "Push down into the handles until your elbows are straight.",
      "After the last rep, hold the handles, step off the pad one leg at a time, and let the pad rise under control.",
    ],
    cues: [
      cue("shoulders-down", "setup", "Keep your shoulders pushed down away from your ears through the whole rep."),
      cue("dip-depth", "bottom", "Lower until your upper arms are about parallel to the floor, to the same depth on every rep."),
      cue("elbow-angle", "eccentric", "Let your elbows bend back behind you rather than swinging wide out to the sides."),
      cue("controlled-lowering", "eccentric", "Lower at a steady speed. The pad should follow you down, not push you around."),
      cue("full-arm-extension", "top", "Finish each rep with your elbows straight."),
    ],
    commonMistakes: [
      mistake(
        "too-much-assistance",
        "The pad pushes you back up and the reps feel effortless.",
        "Reduce the assistance a little at a time until the last reps of a set are hard but every rep still reaches full depth.",
      ),
      mistake(
        "shrugging",
        "Your shoulders rise up to your ears as you lower.",
        "Push the handles down and set your shoulders low before each rep.",
      ),
      mistake(
        "partial-range",
        "Stopping well above the point where your upper arms are parallel to the floor.",
        "Add assistance so you can reach the same depth on every rep, then reduce it over time.",
      ),
    ],
  }),

  tutorial("cable-fly", {
    setup: [
      "Set both pulleys of the cable crossover to the same height, at about shoulder level or a little above, and attach a single handle to each.",
      "Select the same weight on both stacks.",
      "Take one handle in each hand and step forward to the middle, a pace in front of the pulleys, so the weights lift off the stacks.",
      "Stand with one foot in front of the other, lean your torso forward slightly, and bend your elbows a little.",
    ],
    execution: [
      "Start with your arms open wide and your hands in line with your chest.",
      "Bring your hands together in a wide arc in front of your chest, keeping the same slight bend in your elbows.",
      "Pause briefly when your hands meet.",
      "Open your arms under control until your hands are back in line with your chest, or as far as is comfortable for your shoulders.",
    ],
    cues: [
      cue("elbows-fixed", "concentric", "Keep the same slight bend in your elbows from start to finish, so the movement comes from your shoulders."),
      cue("torso-still", "concentric", "Hold your torso at the same angle through the rep, without rocking forward to move the weight."),
      cue("shoulders-down", "concentric", "Keep your shoulders low and your chest up as your hands come together."),
      cue("controlled-lowering", "eccentric", "Open your arms at a steady speed, without letting the cables pull them back quickly."),
      cue(
        "full-range-of-motion",
        "bottom",
        "Open until your hands are in line with your chest, or to the widest point your shoulders stay comfortable, on every rep.",
      ),
    ],
    commonMistakes: [
      mistake(
        "pressing-instead-of-flying",
        "Your elbows bend more and more so the handles are pushed forward like a press.",
        "Reduce the weight and keep the elbow bend fixed, moving your hands in a wide arc.",
      ),
      mistake(
        "swinging-torso",
        "You lunge or rock your body forward to start each rep.",
        "Take a staggered stance, tighten your midsection, and use a weight you can move with your arms alone.",
      ),
      mistake(
        "shrugging",
        "Your shoulders round forward and rise toward your ears as your hands meet.",
        "Keep your chest up and stop the rep when your hands meet in front of your chest.",
      ),
    ],
  }),

  tutorial("dumbbell-fly", {
    setup: [
      "Set the bench flat and sit on the end with a light dumbbell resting on each thigh.",
      "Lie back, bring the dumbbells to your chest, and press them up over your shoulders with your palms facing each other.",
      "Plant your feet flat and pull your shoulder blades back and down into the bench.",
      "Bend your elbows slightly and keep that bend.",
    ],
    execution: [
      "Open your arms and lower the dumbbells out to the sides in a wide arc, under control.",
      "Stop when your upper arms are about level with your torso, or earlier if that is as far as your shoulders stay comfortable.",
      "Bring the dumbbells back up along the same arc until they are over your shoulders.",
      "After the last rep, bring the dumbbells to your chest before you sit up.",
    ],
    cues: [
      cue("elbows-fixed", "eccentric", "Keep the same slight bend in your elbows on the way down and on the way up."),
      cue("controlled-lowering", "eccentric", "Lower the dumbbells slowly enough that you could stop at any point."),
      cue(
        "full-range-of-motion",
        "bottom",
        "Lower until your upper arms are about level with your torso, or to the lowest point your shoulders stay comfortable, on every rep.",
      ),
      cue("shoulder-blades-set", "setup", "Keep your shoulder blades back and down against the bench throughout the set."),
      cue("weights-over-shoulders", "top", "Finish with the dumbbells over your shoulders, not over your face or stomach."),
    ],
    commonMistakes: [
      mistake(
        "pressing-instead-of-flying",
        "Your elbows bend deeply on the way down and straighten on the way up, turning the fly into a press.",
        "Use lighter dumbbells and hold one elbow angle. Studies at 6RM loads disagree on how the two compare: one found higher chest, front-shoulder and triceps EMG in the barbell bench press than in dumbbell flyes, and another found no difference in chest and front-shoulder EMG amplitude but a shorter relative time of activation in the fly.",
        ["solstad-2020-bench-press-vs-dumbbell-flyes", "welsch-2005-bench-press-dumbbell-fly-emg"],
      ),
      mistake(
        "arms-locked-straight",
        "Your elbows are locked straight, so the dumbbells are as far from your body as they can be.",
        "Unlock your elbows a little before the first rep and keep that bend.",
      ),
      mistake(
        "dropping-into-the-stretch",
        "The dumbbells fall quickly into the bottom and bounce back out.",
        "Lower under control, stop at a depth you can hold for a moment, and reduce the weight if you cannot.",
      ),
    ],
  }),

  tutorial("pec-deck-fly", {
    setup: [
      "Adjust the seat so your upper arms are about level with the floor, just below shoulder height, when you hold the handles or rest your forearms on the pads.",
      "Set the start position of the arms so your hands begin about in line with your chest, not far behind it.",
      "Select the weight with the pin and check that it is fully inserted.",
      "Sit with your back and head against the pad and your feet flat, then take the handles one at a time.",
    ],
    execution: [
      "Bring the handles or pads together in front of your chest in a smooth arc.",
      "Pause briefly when they meet or come close.",
      "Return under control until your hands are back in line with your chest.",
      "Stop just before the weight plates touch the stack, then start the next rep.",
    ],
    cues: [
      cue("seat-height", "setup", "Set the seat so your upper arms are about level with the floor and your elbows sit just below shoulder height."),
      cue("elbows-fixed", "concentric", "Keep the same slight bend in your elbows through the whole rep. On a machine with forearm pads, keep your forearms on the pads."),
      cue("shoulder-blades-set", "concentric", "Keep your upper back and shoulder blades against the pad as the handles come together."),
      cue("controlled-lowering", "eccentric", "Let the handles open at a steady speed. The weight plates should not slam onto the stack."),
      cue(
        "full-range-of-motion",
        "bottom",
        "Open until your hands are in line with your chest, or to the widest point your shoulders stay comfortable, on every rep.",
      ),
    ],
    commonMistakes: [
      mistake(
        "shoulders-rolling-forward",
        "Your shoulders round forward and your upper back leaves the pad as the handles meet.",
        "Keep your chest up and your back against the pad. Lower the weight if you have to hunch to finish the rep.",
      ),
      mistake(
        "start-position-too-far-back",
        "The arms start so far behind you that you have to twist or strain to reach the handles.",
        "Move the start-position pin so your hands begin about in line with your chest.",
      ),
      mistake(
        "jerking-the-weight",
        "Jerking the handles together and letting them fly back open.",
        "Use a weight you can bring together smoothly, pause when the handles meet, and return slowly.",
      ),
    ],
  }),

  tutorial("barbell-overhead-press", {
    setup: [
      "Set the bar in the rack at about upper-chest height.",
      "Grip the bar just outside shoulder width, step under it, and rest it across the front of your shoulders with your forearms vertical and your elbows slightly in front of the bar.",
      "Stand up to lift the bar off the hooks and take one or two short steps back.",
      "Stand with your feet about hip width apart, squeeze your glutes, and tighten your midsection.",
    ],
    execution: [
      "Take a breath in and press the bar straight up, moving your head back slightly to let it pass your face.",
      "Once the bar clears your forehead, bring your head and chest back under it.",
      "Finish with your elbows straight and the bar over your shoulders and the middle of your feet.",
      "Lower the bar under control to the front of your shoulders, moving your head back again as it passes.",
      "After the last rep, walk forward until the bar touches the uprights and lower it onto the hooks.",
    ],
    cues: [
      cue(
        "bar-path",
        "concentric",
        "Move the bar in a near-vertical line close to your face. Your head moves out of the way and back, not the bar around your head.",
      ),
      cue(
        "bar-in-front",
        "bottom",
        "Start and finish each rep with the bar on the front of your shoulders. With an 8-RM load, the front overhead press showed higher front-shoulder and chest EMG, while the behind-the-neck press showed higher rear-shoulder, upper trapezius and triceps EMG in the lowering phase.",
        ["padovan-2025-front-vs-back-overhead-press-emg"],
      ),
      cue("wrists-stacked", "bottom", "Keep your forearms vertical and your wrists directly above your elbows at the bottom."),
      cue(
        "no-lumbar-hyperextension",
        "concentric",
        "Keep your ribs down and your glutes tight so your torso stays upright as the bar goes up.",
      ),
      cue("full-lockout", "top", "Finish with your elbows straight and the bar directly over your shoulders, hips and mid-foot."),
      cue("knees-straight", "concentric", "Keep your knees straight and still. The press comes from your arms and shoulders only."),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "You lean back and arch your lower back to get the bar up.",
        "Squeeze your glutes, pull your ribs down, and lower the load until you can press with an upright torso.",
      ),
      mistake(
        "bar-drifting-forward",
        "The bar loops out in front of your face and finishes ahead of your shoulders.",
        "Start with your forearms vertical, move your head back as the bar passes, then bring your head through so the bar finishes over your shoulders.",
      ),
      mistake(
        "leg-drive",
        "Your knees dip and straighten to bounce the bar off your shoulders.",
        "Lock your knees and squeeze your glutes before each rep, and start every press from a still bar.",
      ),
      mistake(
        "partial-range",
        "Lowering the bar only to forehead or chin height.",
        "Bring the bar back down to the front of your shoulders on every rep.",
      ),
    ],
  }),

  tutorial("dumbbell-shoulder-press", {
    setup: [
      "Stand with your feet about hip width apart and a dumbbell in each hand. If a bench with a back support is free, you can do the same press seated.",
      "Bring the dumbbells up to shoulder height, one at a time if they are heavy, using your legs to help.",
      "Hold them just outside your shoulders with your forearms vertical and your palms facing forward or turned in slightly.",
      "Squeeze your glutes and tighten your midsection.",
    ],
    execution: [
      "Press both dumbbells straight up until your elbows are straight.",
      "Finish with the dumbbells over your shoulders. They do not need to touch.",
      "Lower under control until your hands are about level with your chin or shoulders.",
      "Breathe out as you press and in as you lower.",
    ],
    cues: [
      cue("wrists-stacked", "bottom", "Keep each forearm vertical, with the wrist directly above the elbow, at the bottom of the rep."),
      cue(
        "no-lumbar-hyperextension",
        "concentric",
        "Keep your ribs down and your glutes tight so your torso stays upright as you press.",
      ),
      cue("vertical-press-path", "concentric", "Press the dumbbells straight up, not forward or out to the sides."),
      cue("controlled-lowering", "eccentric", "Lower both dumbbells at the same steady speed to the same height."),
      cue("full-lockout", "top", "Finish each rep with your elbows straight and the dumbbells over your shoulders."),
      cue(
        "standing-or-seated",
        "setup",
        "Choose standing or seated and keep to it when you track your loads. In one study, the standing dumbbell press showed the highest shoulder (deltoid) EMG but the lowest 1-RM, about 7% below the standing barbell press and 10% below the seated dumbbell press.",
        ["saeterbakken-2013-shoulder-press-position-modality"],
      ),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "You lean back and arch your lower back as the dumbbells go up.",
        "Squeeze your glutes and pull your ribs down. Use lighter dumbbells or a bench with a back support if you still lean back.",
      ),
      mistake(
        "partial-range",
        "The dumbbells only come down to the top of your head.",
        "Lower until your hands are about level with your chin or shoulders on every rep.",
      ),
      mistake(
        "leg-drive",
        "Your knees bend and straighten to throw the dumbbells up.",
        "Keep your knees straight and still and start each rep from a pause at the bottom.",
      ),
      mistake(
        "dumbbells-drifting",
        "The dumbbells wobble or drift forward on the way up.",
        "Lower the load and keep your forearms vertical from the bottom to the top.",
      ),
    ],
  }),

  tutorial("machine-shoulder-press", {
    setup: [
      "Adjust the seat so the handles start at about shoulder height when you sit with your back against the pad.",
      "Select the weight with the pin and check that it is fully inserted.",
      "Sit with your back and head against the pad and your feet flat on the floor.",
      "Grip the handles with your wrists straight and your forearms vertical. Use whichever handle position, palms forward or palms facing in, is more comfortable.",
    ],
    execution: [
      "Press the handles up until your elbows are straight, keeping your back against the pad.",
      "Pause briefly at the top without shrugging your shoulders up.",
      "Lower under control until your hands are back at about shoulder height.",
      "Stop just before the weight plates touch the stack, then start the next rep.",
    ],
    cues: [
      cue("seat-height", "setup", "Set the seat so the handles start at about shoulder height, with your elbows below your hands."),
      cue("wrists-stacked", "bottom", "Keep your wrists straight and directly above your elbows at the bottom of the rep."),
      cue(
        "no-lumbar-hyperextension",
        "concentric",
        "Keep your lower back, upper back and head against the pad as you press.",
      ),
      cue("controlled-lowering", "eccentric", "Lower the handles at a steady speed. The weight plates should not slam onto the stack."),
      cue("full-lockout", "top", "Finish each rep with your elbows straight."),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "Your hips slide forward and your lower back arches away from the pad.",
        "Sit all the way back, keep your feet flat, and lower the weight until you can press with your back on the pad.",
      ),
      mistake(
        "seat-too-high",
        "The handles start well below your shoulders and you have to crouch or strain to begin the first rep.",
        "Lower the seat until the handles start at about shoulder height.",
      ),
      mistake(
        "partial-range",
        "The handles only move through the top part of the press.",
        "Reduce the weight and return to about shoulder height on every rep.",
      ),
    ],
  }),

  tutorial("plate-loaded-shoulder-press", {
    setup: [
      "Load the same weight on each side and push the plates fully onto the pegs.",
      "Adjust the seat so the handles start at about shoulder height when your back is against the pad.",
      "Sit with your back and head against the pad and your feet flat on the floor or on the footrests.",
      "Grip the handles with your wrists straight and your forearms vertical.",
    ],
    execution: [
      "Press both handles up along the machine's path until your elbows are straight.",
      "Pause briefly at the top with your back still against the pad.",
      "Lower under control until your hands are back at about shoulder height.",
      "Stop just before the arms settle on their rests, then start the next rep.",
    ],
    cues: [
      cue("seat-height", "setup", "Set the seat so the handles start at about shoulder height, with your elbows below your hands."),
      cue("wrists-stacked", "bottom", "Keep your wrists straight and directly above your elbows at the bottom of the rep."),
      cue("even-press", "concentric", "Move both handles at the same speed so they reach the top together."),
      cue(
        "no-lumbar-hyperextension",
        "concentric",
        "Keep your lower back, upper back and head against the pad as you press.",
      ),
      cue("controlled-lowering", "eccentric", "Lower the handles at a steady speed without letting the arms drop onto their rests."),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "Your hips slide forward and your lower back arches away from the pad.",
        "Sit all the way back and take a plate off each side until you can press with your back on the pad.",
      ),
      mistake(
        "uneven-press",
        "One arm of the machine finishes ahead of the other.",
        "Slow down and match your slower side, or press one arm at a time with a lighter load.",
      ),
      mistake(
        "shrugging",
        "Your shoulders rise toward your ears before your arms start to move.",
        "Set your shoulders low before each rep and stop the press when your elbows are straight.",
      ),
    ],
  }),

  tutorial("smith-machine-shoulder-press", {
    setup: [
      "Set the adjustable bench upright, or one notch back from upright, and place it in the Smith machine so the bar travels just in front of your face down to your collarbones.",
      "Set the bar on hooks you can reach from the seat with your elbows bent, and set the safety stops just below the lowest point the bar will reach.",
      "Sit with your back against the pad and your feet flat, and grip the bar evenly just outside shoulder width.",
      "Check the bar path with an empty bar and slide the bench forward or back if the bar comes too close to your face or too far in front of you.",
      "Lift the bar slightly and rotate your wrists to release it from the hooks.",
    ],
    execution: [
      "Lower the bar under control in front of your face to about chin or collarbone height.",
      "Pause briefly with your forearms vertical.",
      "Press the bar up along the rails until your elbows are straight.",
      "After the last rep, press to the top and rotate your wrists to hook the bar. Check that both hooks have caught before you let go.",
    ],
    cues: [
      cue(
        "bench-position",
        "setup",
        "Position the bench so the bar passes just in front of your face and your forearms are vertical at the bottom. The bar path is fixed, so the bench position decides where it travels.",
      ),
      cue(
        "bar-in-front",
        "eccentric",
        "Lower the bar in front of your head to your chin or collarbones. In a study of the barbell overhead press with an 8-RM load, the front press showed higher front-shoulder and chest EMG, while the behind-the-neck press showed higher rear-shoulder, upper trapezius and triceps EMG in the lowering phase. The sources used here do not cover the Smith machine.",
        ["padovan-2025-front-vs-back-overhead-press-emg"],
      ),
      cue("wrists-stacked", "bottom", "Keep your wrists straight and directly above your elbows at the bottom."),
      cue(
        "no-lumbar-hyperextension",
        "concentric",
        "Keep your back against the pad and your ribs down as you press.",
      ),
      cue("full-lockout", "top", "Finish each rep with your elbows straight."),
    ],
    commonMistakes: [
      mistake(
        "bench-misplaced",
        "You have to lean forward or push your head back hard to get around the bar.",
        "Rack the bar and move the bench until the bar passes just in front of your face with your back on the pad.",
      ),
      mistake(
        "excess-lumbar-arch",
        "Your hips slide forward and your lower back arches away from the pad.",
        "Sit all the way back, keep your feet flat, and reduce the load.",
      ),
      mistake(
        "partial-range",
        "The bar only comes down to the top of your head.",
        "Lower the bar to about chin or collarbone height on every rep.",
      ),
    ],
  }),

  tutorial("landmine-press", {
    setup: [
      "Slide one end of a barbell into the landmine pivot (the hinged sleeve at the floor end of the T-bar row station) and load plates on the free end.",
      "Lift the loaded end to one shoulder and hold the end of the bar sleeve in that hand, with your elbow tucked under it.",
      "Stand facing the pivot in a staggered stance with the opposite foot forward, or kneel on the knee of your pressing side with the other foot in front.",
      "Lean your torso slightly toward the bar, pull your ribs down, and tighten your midsection.",
    ],
    execution: [
      "Press the end of the bar up and forward along its arc until your elbow is straight.",
      "Reach a little further at the top so your shoulder blade moves forward and up with your arm.",
      "Lower under control until your hand is back in front of your shoulder.",
      "Finish all reps on one side, then switch hands and stance and repeat.",
    ],
    cues: [
      cue(
        "press-along-arc",
        "concentric",
        "Press up and forward, following the arc of the bar, with your forearm in line with the bar.",
      ),
      cue(
        "no-lumbar-hyperextension",
        "concentric",
        "Keep your ribs down and your lower back in the same position as your arm goes up.",
      ),
      cue("torso-still", "concentric", "Keep your shoulders and hips facing the pivot, without twisting toward the pressing arm."),
      cue("reach-at-top", "top", "Finish with your elbow straight and reach slightly so your arm ends up in line with your torso."),
      cue("controlled-lowering", "eccentric", "Lower the bar at a steady speed until your hand is back in front of your shoulder."),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "You lean back and arch your lower back as you press.",
        "Lean slightly toward the bar, squeeze the glute of your back leg, and pull your ribs down. Reduce the load if you still lean back.",
      ),
      mistake(
        "torso-twisting",
        "Your torso rotates toward the pressing arm to help move the bar.",
        "Tighten your midsection, keep your chest square to the pivot, and use a weight you can press with your arm alone.",
      ),
      mistake(
        "elbows-flaring",
        "Your elbow swings out to the side so your forearm is no longer behind the bar.",
        "Start each rep with your elbow tucked under the end of the bar and keep it pointing down as you press.",
      ),
    ],
  }),

  tutorial("pike-push-up", {
    setup: [
      "Start in a push-up position with your hands about shoulder width apart.",
      "Walk your feet toward your hands and lift your hips high so your body forms an upside-down V.",
      "Straighten your arms and bring your head between them so your arms, head and torso are in one line.",
      "Keep your legs as straight as your hamstrings allow, with your weight on your hands and toes.",
    ],
    execution: [
      "Bend your elbows and lower the top of your head toward the floor, a little in front of your hands.",
      "Stop when your head is just above the floor. Your head and hands should form a triangle.",
      "Push the floor away until your elbows are straight and your head is back between your arms.",
      "Keep your hips high for the whole rep. Breathe in on the way down and out on the way up.",
    ],
    cues: [
      cue("hips-high", "setup", "Keep your hips up over your shoulders as much as you can, so your torso points toward the floor."),
      cue(
        "head-forward-of-hands",
        "bottom",
        "Lower your head to a point in front of your hands, so your head and hands form a triangle at the bottom.",
      ),
      cue("elbow-angle", "eccentric", "Let your elbows point back and out at an angle, rather than straight out to the sides."),
      cue("full-range-of-motion", "bottom", "Lower until the top of your head is just above the floor on every rep."),
      cue("full-arm-extension", "top", "Finish each rep with your elbows straight and your head between your arms."),
    ],
    commonMistakes: [
      mistake(
        "hips-dropping",
        "Your hips sink as you lower, so the rep turns into an ordinary push-up.",
        "Walk your feet closer to your hands and keep pushing your hips up and back through the whole rep.",
      ),
      mistake(
        "elbows-flaring",
        "Your elbows swing straight out to the sides.",
        "Turn your hands so your fingers point forward and let your elbows travel back at an angle.",
      ),
      mistake(
        "partial-range",
        "Only bending your elbows a little before pushing back up.",
        "Lower until your head is just above the floor. Do fewer reps, or put a folded towel under your head as a target.",
      ),
      mistake(
        "head-between-hands",
        "Your head comes straight down between your hands instead of in front of them.",
        "Shift your weight forward onto your hands as you lower, aiming your head at a spot in front of your fingertips.",
      ),
    ],
  }),
];
