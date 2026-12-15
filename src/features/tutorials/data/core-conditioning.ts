/**
 * Trunk (flexion, rotation, stability), carries and conditioning tutorials.
 * See ../research/WRITER-BRIEF.md for the citation rules these follow.
 *
 * Phase convention for movements that are not a simple down-and-up rep:
 * - holds and carries: posture points that apply for the whole hold or walk use "top";
 * - jumps: takeoff is "concentric", landing is "eccentric", the lowest landing position is "bottom";
 * - continuous conditioning (ropes, sled, jump rope, mountain climber): body position held
 *   throughout uses "top", the driving action uses "concentric".
 */
import { cue, mistake, tutorial, type TutorialText } from "./helpers";

export const CORE_CONDITIONING_TUTORIALS: TutorialText[] = [
  tutorial("crunch", {
    setup: [
      "Lie on your back on a mat or the floor with your knees bent and your feet flat, about hip width apart.",
      "Rest your fingertips lightly behind your ears or cross your arms over your chest.",
      "Look at the ceiling and leave a small gap between your chin and your chest.",
    ],
    execution: [
      "Tighten your midsection, breathe out, and curl your head and shoulders off the floor by bringing your ribs toward your pelvis.",
      "Stop when your shoulder blades are clear of the floor. Your lower back stays down.",
      "Pause briefly, then lower your shoulders and head back to the floor under control.",
      "Breathe in at the bottom and start the next rep from a still position.",
    ],
    cues: [
      cue(
        "partial-curl-up-range",
        "top",
        "Lift only until your shoulder blades leave the floor, with your lower back still down. Across 12 abdominal exercises in one study, partial curl-ups like this generally gave the highest abdominal muscle activity (measured by EMG, the electrical signal of a working muscle) for the estimated compression on the lower spine, and no single exercise trained every abdominal muscle best with minimal spine load.",
        ["axler-1997-abdominal-exercises-low-back-loads"],
      ),
      cue(
        "ribs-to-pelvis",
        "concentric",
        "Curl your spine so your ribs move toward your pelvis, one segment at a time, instead of lifting a stiff, straight torso. A narrative review concluded that spinal flexion exercises such as crunches appear to have a favorable risk-to-reward ratio for people without an existing spinal injury or flexion intolerance.",
        ["contreras-2011-to-crunch-or-not"],
      ),
      cue(
        "brace-trunk",
        "setup",
        "Tighten the whole abdominal wall before you lift, as if preparing to be poked in the stomach. In the curl-up, bracing the abdominal wall enhanced activation of the obliques, the muscles at the sides of the abdomen.",
        ["mcgill-2009-spine-stabilization-exercises"],
      ),
      cue("head-neutral", "concentric", "Keep the gap between your chin and chest the same size from start to finish, with your elbows pointing out to the sides."),
      cue("controlled-lowering", "eccentric", "Lower your shoulders to the floor at the same speed you lifted them, without dropping."),
    ],
    commonMistakes: [
      mistake(
        "pulling-on-neck",
        "Your hands pull your head forward and your chin jams into your chest.",
        "Touch your fingertips to the sides of your head without interlocking them, or cross your arms over your chest, and lead the movement with your ribs.",
      ),
      mistake(
        "sitting-all-the-way-up",
        "You come all the way up to sitting, so the movement turns into a sit-up.",
        "Stop when your shoulder blades are off the floor. In a comparison of muscle activity (EMG), the bent-knee sit-up showed high activity in the rectus femoris, a hip flexor on the front of the thigh.",
        ["escamilla-2006-abdominal-exercises-emg"],
      ),
      mistake(
        "bouncing-at-bottom",
        "You bounce off the floor and throw your arms or head forward to start each rep.",
        "Let your shoulders settle on the floor between reps and lift at a speed you could stop at any point.",
      ),
    ],
  }),

  tutorial("cable-crunch", {
    setup: [
      "Attach a rope handle to a high pulley and pick a light weight for your first set.",
      "Kneel facing the stack, a short step back from it, and hold the rope ends beside your head or against your upper chest.",
      "Sit your hips back slightly so the cable is tight and your hips sit above or just behind your knees.",
      "Tighten your midsection before the first rep.",
    ],
    execution: [
      "Breathe out and curl your spine, bringing your ribs toward your pelvis and your elbows toward your thighs.",
      "Pause when your trunk is fully curled.",
      "Uncurl slowly until your torso is tall again and the weight plates are just short of touching the stack.",
      "Breathe in at the top and repeat.",
    ],
    cues: [
      cue(
        "ribs-to-pelvis",
        "concentric",
        "Round your spine and bring your ribs toward your pelvis, so your upper back curls rather than your whole torso tipping forward. A narrative review of spinal flexion exercises such as crunches concluded they appear to have a favorable risk-to-reward ratio for people without an existing spinal injury or flexion intolerance.",
        ["contreras-2011-to-crunch-or-not"],
      ),
      cue("hips-fixed", "concentric", "Keep your hips at the same height and the same distance from your heels through the whole rep."),
      cue("elbows-fixed", "concentric", "Lock your hands against your head or chest and keep your elbow angle the same, so the rope moves only because your trunk curls."),
      cue("controlled-lowering", "eccentric", "Let the weight pull you back up slowly until your torso is tall, keeping tension on the cable."),
      cue("full-range-of-motion", "top", "Return to a tall, uncurled trunk at the top of every rep before curling again."),
    ],
    commonMistakes: [
      mistake(
        "hips-sitting-back",
        "Your hips drop toward your heels as you come down, so the movement is a sit-back rather than a curl.",
        "Reduce the weight and keep your thighs close to vertical. Watch that the distance between your hips and heels does not change.",
      ),
      mistake(
        "pulling-with-arms",
        "Your arms pull the rope down in front of you while your trunk barely moves.",
        "Pin your hands in one place against your head or chest and think about moving your ribs, not the rope.",
      ),
      mistake(
        "partial-range",
        "The weight is heavy enough that you only move a short distance and the stack lifts you back up.",
        "Use a load you can curl fully and return slowly on every rep.",
      ),
    ],
  }),

  tutorial("machine-ab-crunch", {
    setup: [
      "Adjust the seat so the machine's pivot point lines up with the middle of your trunk, roughly between your lower ribs and your navel.",
      "Hook your feet or shins behind the lower pads if the machine has them, and sit with your back against the pad.",
      "Hold the handles or place your upper chest against the chest pad, depending on the design.",
      "Start with a light weight and do one slow practice rep to check that the pivot moves with your trunk.",
    ],
    execution: [
      "Breathe out and curl your trunk forward, bringing your ribs toward your pelvis.",
      "Pause when you are fully curled.",
      "Return slowly until you are sitting tall, stopping just before the weight plates touch the stack.",
      "Breathe in and repeat.",
    ],
    cues: [
      cue("seat-height", "setup", "Set the seat so the machine's pivot sits level with the middle of your trunk and the pads stay in the same place on your body through the rep."),
      cue("ribs-to-pelvis", "concentric", "Curl your spine so your ribs move toward your pelvis, rather than folding forward at the hips with a straight back."),
      cue("elbows-fixed", "concentric", "Keep your arms in the same position on the handles through the rep, so the pads move only because your trunk curls."),
      cue("controlled-lowering", "eccentric", "Return to upright slowly and keep the weight plates from touching down between reps."),
      cue("no-momentum", "concentric", "Start each rep from a still position and move at an even speed."),
    ],
    commonMistakes: [
      mistake(
        "pulling-with-arms",
        "Your arms and shoulders pull the handles down while your trunk stays almost straight.",
        "Lower the weight, hold the handles loosely, and start the movement by curling your ribs down.",
      ),
      mistake(
        "hips-lifting-off-seat",
        "Your hips slide forward or lift off the seat as you crunch.",
        "Sit back into the seat, secure your feet under the pads, and use a weight you can move without shifting.",
      ),
      mistake(
        "weight-stack-slamming",
        "The weight drops back and the plates bang together at the end of each rep.",
        "Take longer on the return than on the crunch and stop just short of the plates touching.",
      ),
    ],
  }),

  tutorial("reverse-crunch", {
    setup: [
      "Lie on your back on a mat or the floor with your arms by your sides, palms down.",
      "Bend your hips and knees and lift your feet so your thighs point at the ceiling.",
      "Press your lower back gently toward the floor and keep your head down.",
    ],
    execution: [
      "Breathe out and curl your pelvis off the floor, bringing your knees toward your chest.",
      "Stop when your tailbone and lower back have lifted clear of the floor.",
      "Lower your hips back to the floor slowly until your thighs point at the ceiling again.",
      "Pause, breathe in, and repeat without swinging your legs.",
    ],
    cues: [
      cue(
        "pelvis-curls-up",
        "concentric",
        "Roll your pelvis up off the floor so your tailbone lifts, instead of only moving your legs. In one comparison of muscle activity (EMG), a reverse crunch done on a 30-degree incline was among the exercises with the highest activity in the rectus abdominis (the front abdominal muscle) and the internal oblique (a deep side abdominal muscle), above the crunch and the bent-knee sit-up. That result is for the incline version.",
        ["escamilla-2006-abdominal-exercises-emg"],
      ),
      cue("knee-angle-fixed", "concentric", "Keep the same bend in your knees through the whole rep."),
      cue("controlled-lowering", "eccentric", "Lower your hips to the floor slowly, one part of your spine at a time."),
      cue("head-neutral", "top", "Keep your head and shoulders resting on the floor and your arms relaxed by your sides."),
      cue("no-momentum", "bottom", "Bring your thighs to a stop at vertical before starting the next rep."),
    ],
    commonMistakes: [
      mistake(
        "swinging-legs",
        "Your legs swing down toward the floor and back up, and the swing carries your hips up.",
        "Stop with your thighs vertical at the bottom of each rep, pause, and lift your hips from that still position.",
      ),
      mistake(
        "hips-not-lifting",
        "Your knees move toward your chest but your pelvis stays flat on the floor.",
        "Think about lifting your tailbone toward the ceiling. Reduce the range of your legs until you can see your hips leave the floor.",
      ),
      mistake(
        "pushing-with-arms",
        "You press hard into the floor with your hands to lever your hips up.",
        "Turn your palms up or rest your hands on your ribs so your arms cannot help.",
      ),
    ],
  }),

  tutorial("stability-ball-crunch", {
    setup: [
      "Sit on the ball, then walk your feet forward and lean back until the ball supports your lower and middle back.",
      "Place your feet flat on the floor, about shoulder width apart or a little wider, with your knees bent.",
      "Rest your fingertips behind your ears or cross your arms over your chest.",
      "Lean back so your trunk follows the curve of the ball.",
    ],
    execution: [
      "Breathe out and curl your head, shoulders and upper back up off the ball, bringing your ribs toward your pelvis.",
      "Pause when your trunk is fully curled. Your lower back stays on the ball.",
      "Lower slowly until your back rests over the curve of the ball again.",
      "Breathe in and repeat without letting the ball roll.",
    ],
    cues: [
      cue("ball-under-lower-back", "setup", "Position the ball under your lower and middle back, with your hips just lower than your shoulders at the start."),
      cue("ribs-to-pelvis", "concentric", "Curl your ribs toward your pelvis and keep your hips at the same height, so the ball stays still underneath you."),
      cue("feet-planted", "concentric", "Keep both feet flat on the floor and the ball in the same spot through every rep."),
      cue("head-neutral", "concentric", "Keep a small gap between your chin and chest and your elbows out to the sides."),
      cue("controlled-lowering", "eccentric", "Lower back over the ball slowly until your trunk follows its curve again."),
    ],
    commonMistakes: [
      mistake(
        "ball-rolling",
        "The ball rolls back and forth under you as your hips rise and drop.",
        "Widen your feet, keep your hips at one height, and slow the rep down until the ball stays still.",
      ),
      mistake(
        "pulling-on-neck",
        "Your hands pull your head forward and your chin drives into your chest.",
        "Support your head lightly with your fingertips or cross your arms over your chest.",
      ),
      mistake(
        "partial-range",
        "You sit too upright on the ball, so there is almost no movement to do.",
        "Walk your feet forward until the ball is under your lower back and start each rep leaning back over it.",
      ),
    ],
  }),

  tutorial("hanging-leg-raise", {
    setup: [
      "Use a pull-up bar high enough that your feet clear the floor when you hang with straight legs.",
      "Grip the bar with your palms facing forward, hands about shoulder width apart.",
      "Hang with your arms straight, pull your shoulders down away from your ears, and bring your legs together.",
      "Wait until your body is completely still before the first rep.",
    ],
    execution: [
      "Breathe out and raise your legs in front of you, keeping them as straight as you can.",
      "Keep lifting until your legs are at least level with your hips, tilting your pelvis up toward your ribs at the top.",
      "Lower your legs slowly until you are hanging straight again.",
      "Come to a full stop before the next rep. If straight legs are too hard, bend your knees and raise them toward your chest.",
    ],
    cues: [
      cue(
        "pelvis-curls-up",
        "top",
        "Finish each rep by tilting your pelvis up toward your ribs, so your lower back rounds slightly. This is a demanding exercise: in one study the hanging straight leg raise produced the highest abdominal muscle activation of the exercises tested, together with about 3,000 N of modeled spine compression. In another, a hanging knee-up with straps was among the exercises with the highest muscle activity (EMG) in the rectus abdominis (the front abdominal muscle) and the internal oblique (a deep side abdominal muscle).",
        ["mcgill-2015-hanging-leg-raise-body-saw", "escamilla-2006-abdominal-exercises-emg"],
      ),
      cue("torso-still", "concentric", "Keep your torso close to vertical under the bar while your legs move."),
      cue("shoulders-down", "setup", "Hold your shoulders pulled down away from your ears for the whole set, with your arms straight."),
      cue("controlled-lowering", "eccentric", "Lower your legs slowly and stop them directly under you, without letting them swing behind your body."),
      cue("full-range-of-motion", "top", "Raise your legs to at least hip height on every rep, or your knees to at least hip height in the bent-knee version."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "Your body swings back and forth and each rep starts from the back of the swing.",
        "Pause at the bottom until you are still, slow the lowering, and switch to bent knees if you cannot stop the swing.",
      ),
      mistake(
        "partial-range",
        "Your legs rise only a short way and your pelvis never tilts.",
        "Bend your knees to shorten the lever and lift them toward your chest until your pelvis tucks under.",
      ),
      mistake(
        "shrugging",
        "Your shoulders ride up to your ears as you tire.",
        "Reset by pulling your shoulders down before each rep, and end the set when you can no longer hold them there.",
      ),
    ],
  }),

  tutorial("captains-chair-leg-raise", {
    setup: [
      "Step up onto the foot rests and place your forearms flat on the arm pads with your elbows under your shoulders.",
      "Hold the handles and press your back against the back pad.",
      "Step off the foot rests and let your legs hang straight down.",
      "Push down through your forearms so your shoulders stay away from your ears.",
    ],
    execution: [
      "Breathe out and raise your knees toward your chest, or raise straight legs in front of you for a harder version.",
      "Keep lifting until your thighs pass hip height and your pelvis tilts up off the back pad.",
      "Lower your legs slowly until they hang straight down.",
      "Pause for a moment and repeat without swinging.",
    ],
    cues: [
      cue("pelvis-curls-up", "top", "At the top, tilt your pelvis up toward your ribs so your tailbone peels away from the pad."),
      cue("shoulders-down", "setup", "Press down through your forearms and keep your shoulders low and level for the whole set."),
      cue("torso-still", "concentric", "Keep your upper back against the pad while your legs move."),
      cue("controlled-lowering", "eccentric", "Lower your legs slowly until they hang straight, and stop them before they swing behind you."),
      cue("full-range-of-motion", "top", "Bring your thighs to at least hip height on every rep."),
    ],
    commonMistakes: [
      mistake(
        "swinging-legs",
        "Your legs swing behind you at the bottom and the swing starts the next rep.",
        "Stop with your legs hanging straight down, pause, and lift from that still position.",
      ),
      mistake(
        "shrugging",
        "Your body sinks between your shoulders and your shoulders rise toward your ears.",
        "Push the pads down and lift your chest. End the set when you can no longer hold that position.",
      ),
      mistake(
        "partial-range",
        "Your knees rise only a little and your pelvis stays flat against the pad.",
        "Use the bent-knee version and lift until your thighs pass hip height and your pelvis tucks under.",
      ),
    ],
  }),

  tutorial("bicycle-crunch", {
    setup: [
      "Lie on your back on a mat or the floor and rest your fingertips behind your ears with your elbows wide.",
      "Lift your feet and bend your hips and knees so your shins are roughly level with the floor.",
      "Curl your head and shoulder blades off the floor.",
    ],
    execution: [
      "Straighten one leg out just above the floor while you bring the other knee toward your chest.",
      "At the same time, rotate your ribcage so the opposite shoulder moves toward the bent knee.",
      "Switch sides in a smooth, steady rhythm, rotating through the middle each time.",
      "Keep your shoulder blades off the floor until the set is finished, breathing out on each rotation.",
    ],
    cues: [
      cue("rotate-ribcage", "concentric", "Turn your whole ribcage so one shoulder lifts and moves across. Your elbows stay wide rather than folding in toward your knee."),
      cue("shoulder-blades-off-floor", "top", "Keep both shoulder blades off the floor for the whole set."),
      cue("lower-back-on-floor", "eccentric", "Keep your lower back in contact with the floor as each leg straightens. Straighten the leg higher if your back lifts."),
      cue("full-leg-extension", "eccentric", "Straighten the moving leg completely on each rep."),
      cue("steady-tempo", "concentric", "Move at a pace that lets you finish each rotation before starting the next."),
    ],
    commonMistakes: [
      mistake(
        "arms-only-rotation",
        "Your elbows flap toward your knees while your shoulders stay flat.",
        "Keep your elbows wide and think about moving your armpit toward the opposite knee.",
      ),
      mistake(
        "rushing-reps",
        "You pedal your legs fast and your trunk barely rotates.",
        "Slow down and pause for a moment at the end of each rotation.",
      ),
      mistake(
        "pulling-on-neck",
        "Your hands pull your head forward.",
        "Rest your head in your fingertips without gripping, and keep a gap between your chin and chest.",
      ),
    ],
  }),

  tutorial("russian-twist", {
    setup: [
      "Sit on the floor with your knees bent and your heels on the floor.",
      "Hold a medicine ball, one dumbbell by its ends, or a kettlebell by the sides of its handle, close to your chest.",
      "Lean back with a long, straight trunk until you feel your midsection working to hold you there.",
      "Lift your feet just off the floor for a harder version, or keep your heels down.",
    ],
    execution: [
      "Rotate your ribcage and shoulders to one side, letting the weight travel with your chest.",
      "Pause briefly when the weight is beside your hip.",
      "Rotate back through the middle and over to the other side at the same speed.",
      "Breathe steadily and hold the same lean-back angle until the set is finished.",
    ],
    cues: [
      cue("rotate-ribcage", "concentric", "Turn your shoulders and ribcage together so the weight stays in front of your breastbone through the whole twist."),
      cue("chest-up", "top", "Keep your chest lifted and your trunk long while you lean back."),
      cue("torso-angle-fixed", "top", "Hold the same lean-back angle from the first rep to the last."),
      cue("knees-still", "concentric", "Keep your knees pointing at the ceiling while your upper body turns."),
      cue("no-momentum", "concentric", "Twist at a speed that lets you stop the weight at each side."),
    ],
    commonMistakes: [
      mistake(
        "arms-only-rotation",
        "The weight swings from side to side with your arms while your shoulders stay facing forward.",
        "Hold the weight closer to your chest and follow it with your eyes and breastbone.",
      ),
      mistake(
        "slumping-trunk",
        "Your chest drops and your trunk rounds into a slump as you tire.",
        "Sit a little more upright, put your heels down, or use a lighter weight so you can hold a long trunk.",
      ),
      mistake(
        "knees-swinging",
        "Your knees and feet swing in the opposite direction to the weight.",
        "Put your heels on the floor and slow the twist until your legs stay still.",
      ),
    ],
  }),

  tutorial("cable-woodchop", {
    setup: [
      "Set a single pulley at about shoulder height for a level chop, or at the top of the column for a high-to-low chop, and attach a single handle.",
      "Stand side-on to the machine, a step away from it, with your feet a little wider than your shoulders and your knees slightly bent.",
      "Reach across with both hands and hold the handle, one hand over the other, with your arms long.",
      "Tighten your midsection and let your shoulders turn toward the machine.",
    ],
    execution: [
      "Rotate your trunk away from the machine and sweep the handle across your body, down toward your far hip in the high-to-low version.",
      "Let your hips turn with you and pivot on the ball of the foot nearest the machine.",
      "Stop when your chest faces away from the machine and your arms are still long.",
      "Return along the same path slowly until your shoulders face the machine again. Finish your reps, then turn around and repeat on the other side.",
    ],
    cues: [
      cue("rotate-hips-and-trunk", "concentric", "Turn your hips, ribcage and shoulders together, so your hands stay in front of your chest through the whole chop."),
      cue("arms-long", "concentric", "Keep your elbows almost straight and at the same angle from start to finish."),
      cue("back-foot-pivot", "concentric", "Let the heel of the foot nearest the machine lift and turn as you rotate away."),
      cue("controlled-lowering", "eccentric", "Return to the start slowly, keeping the weight plates from touching down between reps."),
      cue("neutral-spine", "top", "Stay tall through the rotation, with your trunk long rather than bending forward or sideways."),
    ],
    commonMistakes: [
      mistake(
        "arms-only-rotation",
        "Your arms pull the handle across while your chest keeps facing the same way.",
        "Lower the weight and keep the handle in line with your breastbone, so it can move only when your trunk turns.",
      ),
      mistake(
        "elbows-bending",
        "Your elbows bend and the handle is pulled in toward your body like a row.",
        "Set your arms long before the rep and hold that elbow angle throughout.",
      ),
      mistake(
        "weight-stack-slamming",
        "The cable snaps you back to the start and the stack bangs down.",
        "Take longer on the return than on the chop and stop just short of the plates touching.",
      ),
    ],
  }),

  tutorial("machine-torso-rotation", {
    setup: [
      "Adjust the seat height so the chest pad or handles sit level with your upper chest and your thighs fit snugly between the leg pads.",
      "Set the start angle so you begin turned to one side, at a rotation you can reach comfortably.",
      "Sit tall with your hips square on the seat and hold the handles or press your chest against the pad.",
      "Start with a light weight and try one slow rep to check the range.",
    ],
    execution: [
      "Breathe out and rotate through your trunk toward the other side, at an even speed.",
      "Stop at the end of the range you can reach without your hips shifting on the seat.",
      "Return slowly to the start, stopping just before the weight plates touch.",
      "Finish your reps, then reset the start angle and repeat in the other direction.",
    ],
    cues: [
      cue("seat-height", "setup", "Set the seat so the pads hold your upper chest and thighs firmly and you can sit tall."),
      cue("start-angle", "setup", "Choose a start angle you can reach while sitting tall with your hips square on the seat."),
      cue("sit-tall", "concentric", "Keep your trunk upright and long through the rotation, without leaning forward or to the side."),
      cue("pelvis-level", "concentric", "Keep both hips down and square on the seat while your trunk turns."),
      cue("controlled-lowering", "eccentric", "Return to the start slowly and keep the weight plates from touching down between reps."),
      cue("no-momentum", "concentric", "Start each rep from a still position and rotate at an even speed."),
    ],
    commonMistakes: [
      mistake(
        "jerking-the-weight",
        "You throw your body into the start of the rotation and the weight carries on by itself.",
        "Lower the weight and take a slow, even count through the turn, pausing at the end.",
      ),
      mistake(
        "pulling-with-arms",
        "Your arms push or pull the handles while your trunk hardly rotates.",
        "Hold the handles lightly and think about turning your breastbone.",
      ),
      mistake(
        "hips-lifting-off-seat",
        "One hip lifts or slides on the seat as you turn.",
        "Reduce the start angle or the weight until both hips stay planted.",
      ),
    ],
  }),

  tutorial("plank", {
    setup: [
      "Kneel on a mat or the floor and place your forearms down with your elbows under your shoulders.",
      "Step one foot back, then the other, so you are on your toes with your feet about hip width apart.",
      "Tighten your midsection and squeeze your glutes.",
      "Look at the floor just in front of your hands.",
    ],
    execution: [
      "Hold a straight line from your head through your hips to your heels.",
      "Breathe steadily while keeping your midsection tight.",
      "End the hold when your hips start to sag or lift, lower your knees to the floor, and rest.",
    ],
    cues: [
      cue(
        "straight-body-line",
        "top",
        "Keep your shoulders, hips and ankles in one straight line. In a study of muscle activity (EMG), the front plank (prone bridge) stayed below 45% of the muscles' maximum voluntary effort. A systematic review found the greatest internal oblique (deep side abdominal) EMG in core stability exercises and the greatest rectus abdominis (front abdominal), external oblique and back-extensor EMG in free-weight exercises, while noting that EMG methods were inconsistent across studies. If the standard position feels easy, the long-lever version below is one option.",
        ["ekstrom-2007-core-hip-rehab-exercises-emg", "oliva-lozano-2020-core-muscle-activity-review"],
      ),
      cue(
        "long-lever-plank",
        "setup",
        "For a harder plank, lengthen the lever and tuck your pelvis under. A plank with a longer lever and a posterior pelvic tilt (tailbone tucked under) produced higher muscle activity (EMG) in the upper and lower abdominals and the external oblique (the outer side abdominal muscle) than the traditional plank, with the longer lever contributing more than the pelvic tilt. Many lifters lengthen the lever by placing the elbows further forward of the shoulders.",
        ["schoenfeld-2014-long-lever-posterior-tilt-plank"],
      ),
      cue("no-lumbar-hyperextension", "top", "Keep your ribs down and your tailbone slightly tucked, so your lower back stays flat rather than arched."),
      cue("head-neutral", "top", "Keep your head in line with your spine, eyes on the floor."),
      cue("shoulders-over-elbows", "setup", "Stack your shoulders directly above your elbows in the standard version and push the floor away so your chest stays lifted between your shoulder blades."),
    ],
    commonMistakes: [
      mistake(
        "hips-sagging",
        "Your hips drop toward the floor and your lower back arches.",
        "Squeeze your glutes and tuck your tailbone. If the sag returns, end the hold and rest, or lower your knees to the floor.",
      ),
      mistake(
        "hips-piking",
        "Your hips rise above the line between your shoulders and heels.",
        "Lower your hips until a side-on view shows one straight line. Film yourself or use a mirror to check.",
      ),
      mistake(
        "holding-breath",
        "You hold your breath for the whole hold.",
        "Take short, steady breaths while keeping your midsection tight.",
      ),
    ],
  }),

  tutorial("side-plank", {
    setup: [
      "Lie on your side on a mat or the floor with your elbow under your shoulder and your forearm pointing straight ahead.",
      "Straighten your legs and stack your feet, or place the top foot on the floor in front of the bottom one.",
      "Stack your top hip and shoulder directly above the bottom ones.",
      "Tighten your midsection before you lift.",
    ],
    execution: [
      "Lift your hips off the floor until your body forms a straight line from head to feet.",
      "Hold that line and breathe steadily.",
      "Lower your hips under control when the line starts to break.",
      "Turn over and repeat on the other side. For an easier version, bend your knees and support yourself on your bottom knee.",
    ],
    cues: [
      cue(
        "straight-body-line",
        "top",
        "Lift your hips until your ear, shoulder, hip and ankle form one line. In a study of muscle activity (EMG) in nine bodyweight exercises, the side bridge produced activity high enough (over 45% of the muscle's maximum voluntary effort) to suggest a strengthening stimulus for the gluteus medius (the muscle on the side of the hip) and the external oblique (the outer side abdominal muscle).",
        ["ekstrom-2007-core-hip-rehab-exercises-emg"],
      ),
      cue(
        "brace-trunk",
        "top",
        "Tighten the whole abdominal wall during the hold. In the side bridge, bracing the abdominal wall enhanced activation of the obliques, the muscles at the sides of the abdomen.",
        ["mcgill-2009-spine-stabilization-exercises"],
      ),
      cue("hips-stacked", "top", "Keep your top hip and shoulder directly above the bottom ones, with your chest facing straight ahead."),
      cue("elbow-under-shoulder", "setup", "Place your supporting elbow directly under your shoulder and push the floor away."),
      cue("head-neutral", "top", "Keep your head in line with your spine, looking straight ahead."),
    ],
    commonMistakes: [
      mistake(
        "hips-sagging",
        "Your bottom hip drops toward the floor.",
        "Push your hips up and forward. Switch to the bent-knee version or end the hold when you cannot keep them up.",
      ),
      mistake(
        "rolling-forward",
        "Your top shoulder and hip roll toward the floor so your chest faces down.",
        "Rest your top hand on your top hip and keep that hip pointing at the ceiling.",
      ),
      mistake(
        "shoulder-sinking",
        "Your body sinks into the supporting shoulder so it rises toward your ear.",
        "Press your forearm into the floor and lift your ribs away from it.",
      ),
    ],
  }),

  tutorial("ab-wheel-rollout", {
    setup: [
      "Kneel on a mat or a folded towel and hold the wheel handles with both hands, palms down.",
      "Place the wheel on the floor under your shoulders with your arms straight.",
      "Tuck your tailbone slightly, pull your ribs down, and tighten your midsection.",
      "Pick a non-slip surface so the wheel rolls in a straight line.",
    ],
    execution: [
      "Roll the wheel forward slowly, letting your hips and shoulders open together so your body lengthens toward the floor.",
      "Stop at the furthest point where your lower back still holds its starting shape.",
      "Pull the wheel back toward your knees by drawing your arms and ribs back, keeping the same trunk shape.",
      "Finish with the wheel under your shoulders, breathe, and repeat.",
    ],
    cues: [
      cue(
        "no-lumbar-hyperextension",
        "bottom",
        "Roll out only as far as you can hold your ribs down and your lower back in its starting shape. Start with a short range: in a comparison of muscle activity (EMG), a wheel roll-out was among the exercises with the highest activity in the rectus abdominis (the front abdominal muscle) and the internal oblique (a deep side abdominal muscle), above the crunch and the bent-knee sit-up.",
        ["escamilla-2006-abdominal-exercises-emg"],
      ),
      cue("hips-and-shoulders-open-together", "eccentric", "Let your hips move forward as the wheel does, so your knees, hips and shoulders stay close to one line."),
      cue("full-arm-extension", "eccentric", "Keep your elbows straight, or at one fixed slight bend, through the whole rep."),
      cue("controlled-lowering", "eccentric", "Roll out slowly enough that you could stop and reverse at any point."),
      cue("brace-trunk", "setup", "Set your ribs down and tailbone tucked before the wheel moves, and hold that position until it is back under your shoulders."),
    ],
    commonMistakes: [
      mistake(
        "hips-sagging",
        "Your hips drop and your lower back arches as the wheel goes out.",
        "Shorten the roll to the point just before the arch appears. Rolling toward a wall gives you a fixed stopping point that you can move back over time.",
      ),
      mistake(
        "hips-staying-back",
        "Your hips stay above your knees and only your arms reach forward.",
        "Let your hips travel forward with the wheel so your thighs and trunk lengthen together.",
      ),
      mistake(
        "hips-leading-return",
        "On the way back, your hips shoot back toward your heels first and your arms follow.",
        "Start the return by pulling the wheel in with straight arms while your trunk keeps its shape.",
      ),
    ],
  }),

  tutorial("pallof-press", {
    setup: [
      "Set a single cable pulley at chest height with a single handle, or anchor a resistance band at chest height.",
      "Stand side-on to the anchor and hold the handle or band with both hands against the middle of your chest.",
      "Step away from the anchor until there is tension, with your feet about shoulder width apart and your knees slightly bent.",
      "Square your hips and shoulders to the front and tighten your midsection.",
    ],
    execution: [
      "Press your hands straight out in front of your chest until your arms are straight.",
      "Hold for a moment without letting the cable or band turn you toward the anchor.",
      "Bring your hands back to your chest slowly along the same line.",
      "Finish your reps, then turn around and repeat facing the other way.",
    ],
    cues: [
      cue(
        "stance-width",
        "setup",
        "Choose the base that lets you stay still, and narrow it to progress. In isometric Pallof press variations, a standing tandem stance (one foot in line ahead of the other) was harder to hold steady than kneeling, and an unstable surface was hardest.",
        ["juan-recio-2025-pallof-press-progressions"],
      ),
      cue("torso-still", "top", "Keep your hips and shoulders facing straight ahead while your arms are out. Nothing should turn toward the anchor."),
      cue("press-straight-from-chest", "concentric", "Press your hands out along a straight line from your breastbone, finishing in front of the middle of your chest."),
      cue(
        "brace-trunk",
        "setup",
        "Tighten your midsection enough to stay still, not as hard as you possibly can. In a study of a set of other torso exercises (including cable pushes and cable walkouts, not the Pallof press), abdominal bracing increased spine stiffness at the expense of more spine load.",
        ["mcgill-2009-standing-torso-exercises"],
      ),
      cue("shoulders-down", "top", "Keep your shoulders low and level as you press out."),
      cue("controlled-lowering", "eccentric", "Return your hands to your chest slowly along the same line."),
    ],
    commonMistakes: [
      mistake(
        "rotating-toward-anchor",
        "Your shoulders or hips turn toward the cable or band as your arms straighten.",
        "Use less resistance or stand closer to the anchor, and press out only as far as you can stay square.",
      ),
      mistake(
        "leaning-away",
        "You lean your whole body away from the anchor to hold the load.",
        "Stand tall with your weight even on both feet and reduce the resistance until you can stay upright.",
      ),
      mistake(
        "hands-drifting",
        "Your hands drift toward the anchor instead of finishing in front of your chest.",
        "Pick a point straight ahead at chest height and press to it on every rep.",
      ),
    ],
  }),

  tutorial("bird-dog", {
    setup: [
      "Kneel on all fours on a mat or the floor with your hands under your shoulders and your knees under your hips.",
      "Find a comfortable middle position for your back, neither rounded up nor sagging down.",
      "Look at the floor just ahead of your hands.",
      "Tighten your midsection before you move.",
    ],
    execution: [
      "Slide one leg back and lift it until it is in line with your trunk, while you reach the opposite arm forward.",
      "Pause with your arm, trunk and leg in one line.",
      "Lower your hand and knee back to the floor under control.",
      "Repeat on the same side or alternate sides, keeping your trunk still throughout.",
    ],
    cues: [
      cue(
        "neutral-spine",
        "concentric",
        "Hold your back in the same position while your arm and leg move, so the movement comes from your hip and shoulder. In a modeling study, single-leg extension with the spine held still gave low lumbar load and mild back-extensor activity, and adding the opposite arm increased the challenge.",
        ["callaghan-1998-extensor-exercises-spine-load"],
      ),
      cue(
        "brace-trunk",
        "setup",
        "Tighten the abdominal wall before you lift. In the bird dog, bracing the abdominal wall enhanced activation of the obliques (the muscles at the sides of the abdomen), and adding movement to the held position (drawing small squares with the hand and foot) enhanced activation of many muscle groups, which gives you a way to progress.",
        ["mcgill-2009-spine-stabilization-exercises"],
      ),
      cue(
        "leg-in-line-with-trunk",
        "top",
        "Lift your leg until it is level with your trunk and no higher, with your toes pointing down. The bird dog produced muscle activity (EMG) in the gluteus maximus, the main buttock muscle, high enough that the study authors suggest it may help strengthen that muscle.",
        ["ekstrom-2007-core-hip-rehab-exercises-emg"],
      ),
      cue("pelvis-level", "top", "Keep both hip bones pointing at the floor. A water bottle resting on your lower back should stay put."),
      cue("head-neutral", "top", "Keep your head in line with your spine, eyes on the floor."),
    ],
    commonMistakes: [
      mistake(
        "hips-rotating-open",
        "Your pelvis tips and the hip of the lifted leg rolls up toward the ceiling.",
        "Lift the leg lower and point your toes at the floor. Practice the leg alone before adding the arm.",
      ),
      mistake(
        "excess-lumbar-arch",
        "Your lower back arches as you lift your leg above the line of your trunk.",
        "Reach your heel toward the wall behind you rather than up, and stop when your leg is level with your back.",
      ),
      mistake(
        "rushing-reps",
        "You swing your arm and leg up and down quickly and your trunk rocks from side to side.",
        "Pause at the top of each rep and move slowly enough that your trunk stays still.",
      ),
    ],
  }),

  tutorial("farmers-carry", {
    setup: [
      "Place two dumbbells or kettlebells of equal weight on the floor, one outside each foot, or stand inside a loaded trap bar.",
      "Check that you have a clear, straight path to walk.",
      "Bend at your hips and knees, grip the handles in the middle, and tighten your midsection.",
      "Stand up tall with your arms straight and the weights by your sides.",
    ],
    execution: [
      "Walk forward with short, steady steps, looking straight ahead.",
      "Keep your trunk upright and the weights quiet by your sides.",
      "Breathe in short, steady breaths as you walk.",
      "At the end of the distance, stop, bend your hips and knees, and set the weights down under control.",
    ],
    cues: [
      cue(
        "stand-tall",
        "top",
        "Walk with your trunk upright and your ribs stacked over your hips, without leaning forward or back. In a spine-model study of strongman events that included the farmer's walk, carrying events challenged different abilities than lifting events, and the authors suggested that loaded carries would enhance lifting-based strength programs.",
        ["mcgill-2009-strongman-carries-trunk"],
      ),
      cue("shoulders-level", "top", "Keep both shoulders at the same height and pulled down away from your ears."),
      cue("weights-quiet", "top", "Keep the weights hanging still by your sides, clear of your legs, with your arms straight."),
      cue("short-steady-steps", "concentric", "Take short, even steps at a pace that keeps your trunk still."),
      cue("head-neutral", "top", "Look straight ahead with your chin level."),
      cue("hip-hinge-pattern", "setup", "Pick the weights up and put them down by bending your hips and knees with your trunk held steady, as in a deadlift."),
    ],
    commonMistakes: [
      mistake(
        "shrugging",
        "Your shoulders creep up toward your ears, or round forward, as your grip tires.",
        "Set your shoulders down before you start walking and put the weights down when you can no longer hold them there.",
      ),
      mistake(
        "weights-swinging",
        "The weights swing or bump against your thighs with each step.",
        "Shorten your steps, slow down, and hold the weights a little away from your legs.",
      ),
      mistake(
        "leaning-torso",
        "You lean forward or sway from side to side as you walk.",
        "Use a lighter load or a shorter distance and keep your eyes on a fixed point ahead.",
      ),
    ],
  }),

  tutorial("suitcase-carry", {
    setup: [
      "Place one dumbbell or kettlebell on the floor beside one foot and check that your walking path is clear.",
      "Bend at your hips and knees, grip the handle in the middle, and tighten your midsection.",
      "Stand up tall with the weight hanging at your side and your free arm relaxed or held slightly out.",
      "Level your shoulders and hips before you take the first step.",
    ],
    execution: [
      "Walk forward with short, steady steps, looking straight ahead.",
      "Keep your trunk vertical, as if you were carrying a weight in each hand.",
      "At the end of the distance, stop and set the weight down by bending your hips and knees.",
      "Switch hands and walk back.",
    ],
    cues: [
      cue(
        "shoulders-level",
        "top",
        "Keep both shoulders at the same height and your trunk vertical. Start lighter than you would for a two-handed carry: in a spine-model study, carrying a load in one hand produced more modeled low-back compression than the same load split between two hands, and 30 kg in one hand produced more than 30 kg in each hand. That finding describes load on the spine, not injury.",
        ["mcgill-2013-carry-one-hand-vs-two"],
      ),
      cue("pelvis-level", "top", "Keep your hips level and directly under your ribs, without pushing the hip out on either side."),
      cue("weights-quiet", "top", "Keep the weight hanging still at your side, clear of your leg, with your arm straight."),
      cue("short-steady-steps", "concentric", "Take short, even steps in a straight line."),
      cue("head-neutral", "top", "Look straight ahead with your chin level."),
    ],
    commonMistakes: [
      mistake(
        "leaning-away",
        "You lean your trunk away from the weight to balance it.",
        "Reduce the load and walk past a mirror or film yourself from the front. Your breastbone should stay over the middle of your hips.",
      ),
      mistake(
        "leaning-toward-weight",
        "The loaded shoulder drops and your trunk bends toward the weight.",
        "Lift your chest, level your shoulders before each walk, and set the weight down when you cannot keep them level.",
      ),
      mistake(
        "weights-swinging",
        "The weight swings or knocks against your leg.",
        "Slow down, shorten your steps, and hold the weight slightly away from your thigh.",
      ),
    ],
  }),

  tutorial("sled-push", {
    setup: [
      "Load the sled and check that the lane in front of it is clear.",
      "Stand behind the sled and grip the upright poles, with your hands at about chest height or lower.",
      "Lean into the sled with your feet staggered, so your body forms a straight line from your head to your back heel.",
      "Tighten your midsection and keep your arms either straight or bent, whichever you choose, for the whole push.",
    ],
    execution: [
      "Drive one foot into the floor behind you to start the sled moving.",
      "Keep pushing with steady, alternating steps, driving each leg back until the hip and knee straighten.",
      "Hold the same forward lean and arm position for the whole distance.",
      "At the end, slow your steps and let the sled stop before you stand up.",
    ],
    cues: [
      cue(
        "sled-load-selection",
        "setup",
        "Choose the load by how much it slows you compared with your unloaded speed, not by a fixed share of your body weight. In a study of sled-push profiling, speed fell linearly as load rose, but the load producing a given slowdown varied widely between athletes: 23 to 42% of body mass for a 25% drop in velocity and 69 to 131% for a 75% drop.",
        ["cahill-2021-sled-push-load-velocity"],
      ),
      cue("straight-body-line", "top", "Keep your head, shoulders, hips and back heel in one line as you lean into the sled."),
      cue("full-hip-extension", "concentric", "Push each leg back until the hip and knee are straight before the foot leaves the floor."),
      cue("arm-position-fixed", "top", "Keep your elbows at one angle for the whole push, either locked straight or bent with your hands near your chest."),
      cue("neutral-spine", "top", "Keep your back flat and your head in line with your spine, looking at the floor a little way ahead."),
    ],
    commonMistakes: [
      mistake(
        "hips-too-high",
        "Your hips rise and your back rounds, so you are bent over the sled with your legs nearly straight.",
        "Drop your hips until your trunk and back leg form one line, and reduce the load if you cannot hold that position.",
      ),
      mistake(
        "arms-collapsing",
        "Your elbows bend and straighten with every step, so the sled moves in surges.",
        "Pick one arm position, tighten your shoulders and midsection, and keep the sled moving at a steady speed.",
      ),
      mistake(
        "short-choppy-steps",
        "You take tiny steps with your feet under your hips and the sled barely moves.",
        "Lean in further and push the floor back behind you with each step.",
      ),
    ],
  }),

  tutorial("battle-rope-waves", {
    setup: [
      "Check that the rope is anchored securely at its middle and pull both ends out to full length.",
      "Take one step toward the anchor so there is a little slack, and hold one end in each hand.",
      "Stand with your feet about shoulder width apart, knees bent and hips back in a partial squat.",
      "Lift your chest and tighten your midsection.",
    ],
    execution: [
      "Raise and lower your arms quickly to send waves down the rope: both arms together for double waves, or one after the other for alternating waves.",
      "Keep the waves even and make each one travel all the way to the anchor.",
      "Hold your squat position and keep your trunk steady while your arms move.",
      "Breathe steadily, work for your planned interval, then lower the rope and rest.",
    ],
    cues: [
      cue(
        "wave-pattern",
        "concentric",
        "Choose alternating or double waves on purpose and keep the pattern clean. In a study of muscle activity (EMG), rope waves produced 51 to 73% of maximum voluntary effort in the front of the shoulder, the external oblique (the outer side abdominal muscle) and the lower-back extensors. Alternating waves gave higher external oblique activity and double waves gave higher lower-back extensor activity.",
        ["calatayud-2015-battle-rope-wave-type-emg"],
      ),
      cue("waves-reach-anchor", "concentric", "Make every wave travel the full length of the rope to the anchor."),
      cue("torso-still", "top", "Keep your chest up and your trunk steady while your arms move, without rocking forward and back."),
      cue("athletic-stance", "top", "Hold the same partial squat for the whole interval, with your weight spread over your whole foot."),
      cue("shoulders-down", "concentric", "Keep your shoulders away from your ears and your grip firm but not clenched."),
    ],
    commonMistakes: [
      mistake(
        "waves-fading",
        "The waves get smaller and stop short of the anchor partway through the interval.",
        "Shorten the work interval or rest longer so every wave reaches the anchor. For reference, in a study of 8 x 30-second rope intervals, 1-minute rests produced higher oxygen consumption, heart rate and blood lactate than 2-minute rests.",
        ["ratamess-2015-battling-rope-metabolism"],
      ),
      mistake(
        "standing-upright",
        "You stand up straight with locked knees as you tire.",
        "Reset your partial squat before each interval and end the interval when you cannot hold it.",
      ),
      mistake(
        "rope-too-tight",
        "The rope is pulled tight, so your arms tug against the anchor and no wave forms.",
        "Step toward the anchor until the rope has a little slack.",
      ),
    ],
  }),

  tutorial("jump-rope", {
    setup: [
      "Check the rope length: stand on the middle of the rope with one foot and pull the handles up. Around armpit height is a common starting length.",
      "Find a flat, clear surface with enough room overhead.",
      "Hold one handle in each hand with your elbows close to your sides and your hands just in front of your hips.",
      "Stand tall with your feet together and the rope resting behind your heels.",
    ],
    execution: [
      "Swing the rope over your head by turning your wrists.",
      "Hop just high enough for the rope to pass under your feet, pushing off the balls of both feet.",
      "Land on the balls of your feet with your knees slightly bent and go straight into the next hop.",
      "Keep an even rhythm and breathe steadily.",
    ],
    cues: [
      cue(
        "soft-landing",
        "eccentric",
        "Land quietly on the balls of both feet with your knees slightly bent. In a motion-analysis study of basic bounce skipping at 105 skips per minute, the vertical force of the ground on the feet at landing and the peak hip and knee adductor moments (a measure of sideways joint loading) were lower than in running and higher than in walking.",
        ["mullerpatan-2021-rope-skip-joint-loading"],
      ),
      cue("small-jumps", "concentric", "Hop only high enough to clear the rope."),
      cue("wrists-turn-rope", "concentric", "Turn the rope with your wrists while your elbows stay close to your sides."),
      cue("stand-tall", "top", "Keep your trunk upright and your eyes forward rather than watching your feet."),
      cue("steady-tempo", "concentric", "Keep the same time between hops, one hop for each turn of the rope."),
    ],
    commonMistakes: [
      mistake(
        "jumping-too-high",
        "You jump high and tuck your knees or kick your heels back to clear the rope.",
        "Practice small hops without the rope, then add the rope and keep the same hop height.",
      ),
      mistake(
        "arms-swinging-wide",
        "Your arms drift out wide and circle from the shoulders, and the rope catches your feet.",
        "Keep your elbows by your ribs and turn only your wrists. If the rope still catches, check its length.",
      ),
      mistake(
        "double-bounce",
        "You take an extra small hop between each turn of the rope.",
        "Turn the rope slightly faster and count one hop for each turn.",
      ),
    ],
  }),

  tutorial("medicine-ball-slam", {
    setup: [
      "Use a slam ball that does not bounce, on a floor that can take the impact, with clear space around you.",
      "Stand with your feet about shoulder width apart and the ball on the floor between them.",
      "Bend your hips and knees with your back flat and pick the ball up with both hands.",
      "Stand tall holding the ball at your chest.",
    ],
    execution: [
      "Lift the ball overhead with your arms long, rising onto the balls of your feet.",
      "Throw the ball down hard at the floor just in front of your feet, bending your hips and knees as your arms come down.",
      "Follow the ball down so you finish in a partial squat with your arms long.",
      "Pick the ball up from the floor with your back flat and stand up into the next rep.",
    ],
    cues: [
      cue("full-overhead-reach", "top", "Reach the ball fully overhead with your hips and knees straight before each slam."),
      cue("hip-hinge-pattern", "concentric", "Bend your hips and knees as you throw, so your whole body follows the ball down."),
      cue("ball-lands-close", "concentric", "Aim the ball at a spot on the floor just in front of your toes."),
      cue("neutral-spine", "bottom", "Keep your back flat and your chest up as you squat to pick the ball up."),
      cue("no-lumbar-hyperextension", "top", "At the top, keep your ribs down as your arms go overhead, rather than leaning back."),
    ],
    commonMistakes: [
      mistake(
        "arms-only-slam",
        "You stay upright and throw the ball with your arms alone.",
        "Start each rep tall with the ball overhead and finish it in a partial squat with your hands near your knees.",
      ),
      mistake(
        "lower-back-rounding",
        "You fold forward with straight legs to pick the ball up.",
        "Bend your knees and sit your hips back so you can reach the ball with a flat back.",
      ),
      mistake(
        "ball-rebounding",
        "The ball bounces back up toward your face.",
        "Use a non-bounce slam ball and keep your head back from the line of the ball as it lands.",
      ),
    ],
  }),

  tutorial("box-jump", {
    setup: [
      "Choose a stable box at a height you can land on comfortably in a partial squat, and check that it will not slide.",
      "Stand facing the box, about one short step away from it.",
      "Set your feet about hip to shoulder width apart.",
      "Pick a spot in the middle of the box top to land on.",
    ],
    execution: [
      "Swing your arms back as you dip quickly by bending your hips and knees.",
      "Swing your arms forward and up and jump, straightening your hips, knees and ankles.",
      "Land with both feet fully on the box at the same time, bending your knees and hips to absorb the landing.",
      "Stand up tall on the box, then step down one foot at a time and reset before the next jump.",
    ],
    cues: [
      cue(
        "soft-landing",
        "eccentric",
        "Land quietly and let your knees and hips bend as you touch down. In recreational female athletes landing from a countermovement jump (a dip followed straight away by a jump), simply being told to land softly immediately reduced the peak force of the ground on the feet and increased peak knee bend. Landing on a box is a different task from the landing in that study.",
        ["milner-2012-verbal-instruction-landing"],
      ),
      cue(
        "knees-track-toes",
        "eccentric",
        "Keep each knee pointing the same way as the toes of that foot on takeoff and on landing. Landing mechanics respond to practice: in studies of young female athletes, training programs lasting four weeks or more increased knee bend and reduced inward knee motion during jump landings.",
        ["ramachandran-2025-nmt-landing-biomechanics-meta", "myer-2006-plyometric-vs-balance-training"],
      ),
      cue(
        "land-on-target",
        "eccentric",
        "Aim for a spot in the middle of the box and land with your whole foot on it. Giving yourself a target outside your body is one way to cue the landing: athletes given external-focus verbal instructions or video instruction improved jump-landing technique within one short session and retained the change one week later.",
        ["welling-2017-landing-instruction-retention"],
      ),
      cue("full-hip-extension", "concentric", "Straighten your hips, knees and ankles fully as you leave the floor."),
      cue("landing-depth", "bottom", "Land in a partial squat, at about the same depth you dipped to before takeoff."),
      cue("full-lockout", "top", "Stand up fully on the box before stepping down."),
    ],
    commonMistakes: [
      mistake(
        "knees-caving",
        "Your knees drop inward as you land.",
        "Lower the box and practice landing with your knees in line with your toes. In one prospective study of 205 female athletes, the 9 who later ruptured an ACL (a major knee ligament) had landed with a greater inward knee angle and about 20% higher force from the ground at screening. This is an association from a small number of injuries in sport, not evidence about gym box jumps.",
        ["hewett-2005-knee-valgus-acl-prospective"],
      ),
      mistake(
        "box-too-high",
        "You only reach the box by pulling your knees up to your chest and landing in a deep tuck.",
        "Use a lower box that you can land on in a partial squat with your chest up.",
      ),
      mistake(
        "heavy-landing",
        "You land loudly with stiff legs or on your toes at the edge of the box.",
        "Stand slightly closer, aim for the middle of the box, and try to make the landing as quiet as you can.",
      ),
      mistake(
        "rebounding-off-floor",
        "You jump backward off the box and bounce straight into the next rep.",
        "Step down one foot at a time and reset your stance before each jump.",
      ),
    ],
  }),

  tutorial("burpee", {
    setup: [
      "Clear a space on the floor a little longer than your body.",
      "Stand tall with your feet about hip width apart and your arms by your sides.",
      "Tighten your midsection before the first rep.",
    ],
    execution: [
      "Bend your hips and knees and place your hands on the floor just in front of your feet, about shoulder width apart.",
      "Jump or step your feet back into a straight-arm plank, then lower your chest to the floor.",
      "Push back up to the plank and jump or step your feet forward so they land outside or just behind your hands.",
      "Stand up and jump straight up, reaching your arms overhead.",
      "Land with bent knees and go into the next rep at a pace you can keep up.",
    ],
    cues: [
      cue("straight-body-line", "bottom", "In the plank and the push-up, keep your shoulders, hips and heels in one line."),
      cue("wrists-stacked", "setup", "Place your hands flat on the floor, about shoulder width apart, so your shoulders are over your wrists in the plank."),
      cue("feet-land-flat", "concentric", "When your feet come forward, land them flat and wide enough that your heels are down before you stand."),
      cue("full-hip-extension", "top", "Straighten your hips and knees fully in the jump."),
      cue("soft-landing", "eccentric", "Land from the jump quietly, on both feet, with your knees bending."),
      cue("knees-track-toes", "eccentric", "Keep your knees pointing the same way as your toes when you land and when you squat down."),
    ],
    commonMistakes: [
      mistake(
        "hips-sagging",
        "Your hips drop and your lower back arches when your feet shoot back or when you push up from the floor.",
        "Tighten your midsection and glutes before your feet go back. Step back one foot at a time if you cannot hold the line.",
      ),
      mistake(
        "heels-lifting",
        "Your feet land close together on your toes and you stand up with a rounded back.",
        "Land your feet wider, just outside your hands, with your heels down, then lift your chest as you stand.",
      ),
      mistake(
        "partial-range",
        "You skip the chest-to-floor part or the full jump as you tire.",
        "Slow the pace or step instead of jumping your feet, and keep every part of the rep the same.",
      ),
    ],
  }),

  tutorial("mountain-climber", {
    setup: [
      "Place your hands flat on the floor, about shoulder width apart, and step your feet back into a straight-arm plank.",
      "Stack your shoulders over your wrists and spread your fingers.",
      "Set a straight line from your head to your heels and tighten your midsection.",
    ],
    execution: [
      "Drive one knee forward toward your chest and lightly touch the toes down, or keep the foot off the floor.",
      "Switch legs, sending the first foot back to the plank as the other knee comes forward.",
      "Keep alternating at a steady pace while your hips stay at the same height.",
      "Breathe steadily and stop the set when your hips start to bounce or lift.",
    ],
    cues: [
      cue("wrists-stacked", "top", "Keep your shoulders directly over your wrists for the whole set."),
      cue("pelvis-level", "top", "Keep your hips at the same height as in your starting plank, without bouncing or twisting as your legs switch."),
      cue("straight-body-line", "top", "Keep the back leg straight so your head, hips and back heel form one line."),
      cue("knee-drive", "concentric", "Bring each knee forward under your chest as far as you can without your hips rising."),
      cue("head-neutral", "top", "Look at the floor just in front of your hands."),
    ],
    commonMistakes: [
      mistake(
        "hips-piking",
        "Your hips rise high so your body forms an upside-down V.",
        "Slow down and lower your hips back to plank height. Shorten the knee drive until you can keep them there.",
      ),
      mistake(
        "hips-bouncing",
        "Your hips bounce up and down with every switch.",
        "Reduce your speed and switch legs with lighter foot contacts.",
      ),
      mistake(
        "shoulders-behind-hands",
        "Your shoulders drift back behind your hands and your weight shifts toward your feet.",
        "Push the floor away and bring your shoulders forward over your wrists before each set.",
      ),
    ],
  }),

  tutorial("jump-squat", {
    setup: [
      "Stand on a flat, non-slip surface with your feet about shoulder width apart and your toes turned out a little.",
      "Hold your arms in front of your chest or by your sides.",
      "Tighten your midsection and keep your whole foot on the floor.",
    ],
    execution: [
      "Bend your hips and knees and lower into a squat under control, swinging your arms back if you use them.",
      "Without pausing long, push the floor away and jump straight up, straightening your hips, knees and ankles.",
      "Land on both feet at the same time, on the balls of your feet first and then your heels, bending your knees and hips to absorb the landing.",
      "Reset your stance and balance before the next jump.",
    ],
    cues: [
      cue(
        "soft-landing",
        "eccentric",
        "Land quietly and let your knees bend as you touch down. In recreational female athletes landing from a countermovement jump (a dip followed straight away by a jump), simply being told to land softly immediately reduced the peak force of the ground on the feet and increased peak knee bend.",
        ["milner-2012-verbal-instruction-landing"],
      ),
      cue(
        "knees-track-toes",
        "eccentric",
        "Keep each knee pointing the same way as the toes of that foot as you dip, take off and land. Landing mechanics respond to practice: in studies of young female athletes, training programs lasting four weeks or more increased knee bend and reduced inward knee motion during jump landings.",
        ["ramachandran-2025-nmt-landing-biomechanics-meta", "myer-2006-plyometric-vs-balance-training"],
      ),
      cue("full-hip-extension", "concentric", "Straighten your hips, knees and ankles fully as you leave the floor."),
      cue("squat-depth", "bottom", "Dip to the same depth before every jump, with your heels down."),
      cue("neutral-spine", "bottom", "Keep your chest up and your trunk in the same shape through the dip and the landing."),
      cue("feet-land-together", "eccentric", "Land with both feet touching down at the same moment, in the same stance you jumped from."),
    ],
    commonMistakes: [
      mistake(
        "knees-caving",
        "Your knees drop inward as you land or as you push off.",
        "Jump lower and practice landing with your knees in line with your toes. In one prospective study of 205 female athletes, the 9 who later ruptured an ACL (a major knee ligament) had landed with a greater inward knee angle and about 20% higher force from the ground at screening. This is an association from a small number of injuries in sport, not evidence about gym jump squats.",
        ["hewett-2005-knee-valgus-acl-prospective"],
      ),
      mistake(
        "heavy-landing",
        "You land loudly with stiff, nearly straight legs.",
        "Try to make each landing as quiet as you can. In one study, athletes given instructions that directed attention outside the body, or shown video instruction, improved jump-landing technique within one short session and kept the change a week later.",
        ["welling-2017-landing-instruction-retention"],
      ),
      mistake(
        "partial-range",
        "The dip gets shallower and the jumps lower as you tire.",
        "End the set when jump height drops, and rest long enough to repeat the same dip and jump.",
      ),
    ],
  }),
];
