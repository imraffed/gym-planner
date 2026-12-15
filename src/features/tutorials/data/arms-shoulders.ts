/**
 * Arms and shoulders: triceps, side delts, biceps and rear delts.
 * Written to ../research/WRITER-BRIEF.md. Evidence statements say no more than the
 * `supports` sentence of the cited source; everything else is a coaching cue.
 */
import { cue, mistake, tutorial, type TutorialText } from "./helpers";

/** Kolber 2014 is cross-sectional: the wording keeps it an association. */
const RAISE_HEIGHT_EVIDENCE =
  "In a study of recreational weight trainers, clinical signs of shoulder impingement were associated with doing lateral raises above 90 degrees, which is the point where the upper arm is level with the shoulder. That study shows a link, not a cause.";

/** Coratella 2023 studied the curl at an 8RM load; the grip finding is EMG only. */
const SUPINATED_GRIP_EVIDENCE =
  "In a study of the curl at an 8-rep-max load, biceps EMG during the lift was higher with a palms-up grip than with a neutral or palms-down grip.";

export const ARMS_SHOULDERS_TUTORIALS: TutorialText[] = [
  tutorial("cable-triceps-pushdown", {
    setup: [
      "Set the pulley to its highest position and attach a straight bar, angled bar or rope. Pick the one that feels best on your wrists and elbows.",
      "Stand facing the stack, about a foot length away, feet hip width apart, with a slight forward lean from the hips.",
      "Grip the attachment and pull it down until your upper arms are by your sides and your forearms are about level with the floor. This is the start position.",
    ],
    execution: [
      "Push the attachment down by straightening your elbows, keeping your upper arms still.",
      "Finish with your elbows straight and the attachment near your thighs. Pause briefly.",
      "Let your forearms rise under control until they are about level with the floor or a little higher, without your elbows drifting forward.",
      "Breathe out as you push down and in as you return.",
    ],
    cues: [
      cue("elbows-fixed", "concentric", "Keep your elbows in one place beside your ribs. Only your forearms move."),
      cue("full-lockout", "bottom", "Straighten your elbows completely at the bottom of each rep."),
      cue("controlled-lowering", "eccentric", "Let the weight pull your forearms back up slowly. The stack should not clang between reps."),
      cue("torso-still", "concentric", "Hold the same slight forward lean from the first rep to the last."),
      cue(
        "upper-arm-at-side",
        "setup",
        "Start every rep with your upper arms hanging by your sides. In a 12-week study of cable elbow extensions, the triceps grew when trained with the arm at the side, and grew more in the arm trained overhead, so an overhead extension is a useful companion to the pushdown.",
        ["maeo-2023-triceps-overhead-vs-neutral"],
      ),
    ],
    commonMistakes: [
      mistake(
        "elbows-drifting",
        "Your elbows swing forward as the attachment comes up and back as you push down, so the shoulders do part of the work.",
        "Lower the weight and hold your upper arms against your sides. Stop the return where your elbows would start to move.",
      ),
      mistake(
        "swinging-torso",
        "You lean over the attachment and drop your body weight onto it to get the rep moving.",
        "Set your lean before the first rep and keep it. If you cannot finish a rep without bobbing, the weight is too heavy for this set.",
      ),
      mistake(
        "partial-range",
        "You stop short of straight elbows at the bottom or cut the return short at the top.",
        "Use a load that lets you straighten your elbows fully and bring your forearms back to at least level on every rep.",
      ),
    ],
  }),

  tutorial("band-triceps-pushdown", {
    setup: [
      "Anchor the band above head height: loop it over a pull-up bar, a rack crossbar or a door anchor. Check the anchor holds before you load it.",
      "Stand facing the anchor and grip the band with both hands, palms down or palms facing each other, about shoulder width apart.",
      "Step back until the band is lightly stretched with your upper arms by your sides and your forearms about level with the floor.",
      "Stand with feet hip width apart and a slight forward lean from the hips.",
    ],
    execution: [
      "Push your hands down toward your thighs by straightening your elbows.",
      "Straighten your elbows fully and hold for a moment. The band is at its tightest here.",
      "Let the band pull your forearms back up slowly until they are about level with the floor.",
      "Keep some stretch on the band at the top so it never goes slack between reps.",
    ],
    cues: [
      cue("elbows-fixed", "concentric", "Keep your elbows beside your ribs. Only your forearms move."),
      cue("full-lockout", "bottom", "Finish each rep with your elbows completely straight, even though the band is hardest there."),
      cue("controlled-lowering", "eccentric", "Resist the band on the way up. Do not let it snap your hands back."),
      cue("band-tension", "setup", "Stand far enough from the anchor that the band is already lightly stretched at the top of the rep."),
      cue("torso-still", "concentric", "Hold the same slight forward lean throughout the set."),
    ],
    commonMistakes: [
      mistake(
        "partial-range",
        "You stop before your elbows are straight because the band gets harder toward the bottom.",
        "Use a lighter band or stand a little closer to the anchor so you can lock out every rep.",
      ),
      mistake(
        "elbows-drifting",
        "Your elbows lift forward as your hands come up, turning the return into a shoulder movement.",
        "Stop the return when your forearms are about level with the floor and keep your upper arms against your sides.",
      ),
      mistake(
        "band-snapping-back",
        "You let the band pull your hands up quickly after each rep.",
        "Count a slow return on every rep. If you cannot control it, switch to a lighter band.",
      ),
    ],
  }),

  tutorial("overhead-cable-triceps-extension", {
    setup: [
      "Attach a rope to the pulley. Set the pulley low, near the floor, or at about head height. Either works: pick the one that lets you get into position easily.",
      "Grip the rope with both hands, turn to face away from the stack, and bring your hands behind your head with your elbows pointing forward and up.",
      "Take a step away from the stack into a split stance, one foot ahead of the other, and lean forward slightly if the pulley is high.",
      "Tighten your midsection so your ribs stay down and your lower back does not arch.",
    ],
    execution: [
      "Straighten your elbows to drive your hands up and forward, keeping your upper arms where they are.",
      "Finish with your elbows straight and your arms in line with your ears.",
      "Bend your elbows and lower your hands behind your head under control, as far as your elbows comfortably bend.",
      "Breathe out as you straighten your arms and in as you lower.",
    ],
    cues: [
      cue(
        "arms-overhead",
        "setup",
        "Keep your upper arms up beside your head for the whole set. After 12 weeks of cable elbow extensions, triceps muscle volume measured by MRI increased more in the arm trained overhead than in the arm trained at the side (whole triceps +19.9% vs +13.9%), even though the overhead arm used lighter loads.",
        ["maeo-2023-triceps-overhead-vs-neutral"],
      ),
      cue("elbows-fixed", "concentric", "Keep your elbows pointing forward and in the same place. Only your forearms move."),
      cue("full-range-of-motion", "bottom", "Lower your hands behind your head until your elbows are bent as far as is comfortable before you extend again."),
      cue("full-lockout", "top", "Straighten your elbows completely at the end of each rep."),
      cue("no-lumbar-hyperextension", "concentric", "Keep your ribs down and your lower back in the same position as you press. Your trunk should not arch backward."),
    ],
    commonMistakes: [
      mistake(
        "elbows-flaring",
        "Your elbows spread wide to the sides as you lower the rope.",
        "Point your elbows forward and keep them about shoulder width apart. Lower the weight if they keep spreading.",
      ),
      mistake(
        "excess-lumbar-arch",
        "Your lower back arches and your ribs flare as the rope comes behind your head.",
        "Use a split stance, tighten your midsection before each rep and lean slightly forward from the hips.",
      ),
      mistake(
        "upper-arms-dropping",
        "Your upper arms drop forward toward the floor as you extend, so the rep turns into a pushdown.",
        "Keep your arms beside your ears. Expect to use less weight than you do with your arms at your sides: in the 12-week cable study the overhead arm trained with lower loads and still gained more triceps volume.",
        ["maeo-2023-triceps-overhead-vs-neutral"],
      ),
    ],
  }),

  tutorial("dumbbell-overhead-triceps-extension", {
    setup: [
      "Stand with feet hip width apart, or sit upright on a bench if one is free. Hold one dumbbell with both hands, palms cupped under the top plate and thumbs wrapped around the handle.",
      "Lift the dumbbell overhead until your elbows are straight and the handle hangs vertically behind your hands.",
      "Bring your upper arms close to your head with your elbows pointing forward.",
      "Tighten your midsection so your ribs stay down.",
    ],
    execution: [
      "Bend your elbows and lower the dumbbell behind your head under control, keeping your upper arms still.",
      "Stop when your elbows are bent as far as is comfortable and the dumbbell is behind your neck.",
      "Straighten your elbows to lift the dumbbell back overhead.",
      "Finish with your elbows straight and the dumbbell above your head, then begin the next rep.",
    ],
    cues: [
      cue(
        "full-range-of-motion",
        "bottom",
        "Lower the dumbbell until your elbows are deeply bent on every rep. In overhead dumbbell elbow extensions, triceps EMG during the lift was higher in the first and middle parts of the elbow range than in the final part, for both the long and lateral heads.",
        ["alves-2018-triceps-shoulder-position-emg"],
      ),
      cue(
        "arms-overhead",
        "setup",
        "Keep your upper arms up beside your head. In a 12-week study that used a cable rather than a dumbbell, triceps muscle volume increased more in the arm trained overhead than in the arm trained at the side.",
        ["maeo-2023-triceps-overhead-vs-neutral"],
      ),
      cue("elbows-fixed", "eccentric", "Keep your elbows pointing forward and in the same place as the dumbbell goes down and comes up."),
      cue("full-lockout", "top", "Straighten your elbows completely at the top."),
      cue("no-lumbar-hyperextension", "concentric", "Keep your ribs down and your lower back in the same position. Your trunk should not lean back as you press."),
    ],
    commonMistakes: [
      mistake(
        "elbows-flaring",
        "Your elbows spread out to the sides as the dumbbell goes down.",
        "Keep your elbows about shoulder width apart and pointing forward. Use a lighter dumbbell if they keep spreading.",
      ),
      mistake(
        "partial-range",
        "You lower the dumbbell only a few inches before pressing it back up.",
        "Lower until your elbows are fully bent. The early and middle parts of the lift are where triceps EMG was highest in overhead dumbbell extensions.",
        ["alves-2018-triceps-shoulder-position-emg"],
      ),
      mistake(
        "excess-lumbar-arch",
        "Your lower back arches and your ribs flare as the dumbbell goes behind your head.",
        "Tighten your midsection before each rep, or sit on a bench with back support if your gym has one.",
      ),
    ],
  }),

  tutorial("skull-crusher", {
    setup: [
      "Load an EZ-curl bar, or pick a light fixed barbell, and sit on the end of a flat bench with the bar resting on your thighs.",
      "Grip the bar palms down, hands about shoulder width apart. On an EZ bar use the inner angled sections.",
      "Lie back and press the bar up until your arms are straight over your shoulders. Keep your head, upper back and hips on the bench and your feet flat on the floor.",
      "If the load is challenging, ask someone to hand you the bar and take it from you.",
    ],
    execution: [
      "Bend your elbows and lower the bar under control toward your forehead or just behind the top of your head, keeping your upper arms still.",
      "Stop when your elbows are bent as far as is comfortable and the bar is just above your head or the bench.",
      "Straighten your elbows to bring the bar back over your shoulders.",
      "Finish with your elbows straight. After the last rep, bring the bar down to your chest and sit up with it.",
    ],
    cues: [
      cue("elbows-fixed", "eccentric", "Keep your upper arms still and your elbows pointing at the ceiling. Only your forearms move."),
      cue(
        "full-range-of-motion",
        "bottom",
        "Lower the bar until your elbows are deeply bent on every rep. In a study of the lying extension done with dumbbells, lateral-head triceps EMG during the lift was higher in the first and middle parts of the elbow range than in the final part.",
        ["alves-2018-triceps-shoulder-position-emg"],
      ),
      cue("controlled-lowering", "eccentric", "Lower the bar slowly enough that you could stop it at any point above your head."),
      cue("full-lockout", "top", "Straighten your elbows completely at the top of each rep."),
      cue("wrists-stacked", "concentric", "Keep your wrists straight, with your knuckles pointing the same way as your forearms."),
    ],
    commonMistakes: [
      mistake(
        "elbows-flaring",
        "Your elbows spread wide as the bar comes down.",
        "Keep your elbows about shoulder width apart. Use less weight or the angled grips of an EZ bar if a straight bar makes this hard.",
      ),
      mistake(
        "upper-arms-rocking",
        "Your upper arms swing back toward your head on the way down and forward on the way up, turning the rep into a pullover.",
        "Fix your upper arms in one position and keep them there. Reduce the load until you can.",
      ),
      mistake(
        "dropping-the-bar",
        "The bar falls quickly toward your head and you catch it at the bottom.",
        "Use a load you can lower slowly and pause above your head before each lift.",
      ),
    ],
  }),

  tutorial("machine-triceps-extension", {
    setup: [
      "Adjust the seat so your upper arms rest flat on the pad and your elbows line up with the machine's pivot point, usually marked on the side of the arm.",
      "Sit with your back against the back pad, if there is one, and your feet flat on the floor.",
      "Grip the handles with your elbows bent. Your elbows and the backs of your upper arms should stay in contact with the pad.",
      "Pick a load you can move through the whole range without your elbows lifting.",
    ],
    execution: [
      "Push the handles away by straightening your elbows.",
      "Finish with your elbows straight and pause briefly.",
      "Let the handles return under control until your elbows are bent as far as the machine allows without the weight stack resting.",
      "Breathe out as you push and in as you return.",
    ],
    cues: [
      cue("pad-alignment", "setup", "Line your elbows up with the machine's pivot point so the handles follow the same arc as your forearms."),
      cue("elbows-fixed", "concentric", "Keep your elbows and upper arms pressed into the pad for the whole rep."),
      cue("full-lockout", "bottom", "Straighten your elbows completely at the end of the push."),
      cue("controlled-lowering", "eccentric", "Return slowly, and reverse just before the weight stack touches down."),
      cue("torso-still", "concentric", "Keep your chest and shoulders in the same place. They should not drop forward over the handles."),
    ],
    commonMistakes: [
      mistake(
        "elbows-lifting-off-pad",
        "Your elbows come up off the pad as you push.",
        "Lower the seat or the load until your upper arms stay flat on the pad from start to finish.",
      ),
      mistake(
        "swinging-torso",
        "You lean your body weight over the handles to finish the rep.",
        "Sit tall against the back pad and reduce the weight so your arms do the pushing.",
      ),
      mistake(
        "partial-range",
        "You move the handles through only the middle of the range.",
        "Start each rep from a deep elbow bend and finish with straight elbows.",
      ),
    ],
  }),

  tutorial("close-grip-bench-press", {
    setup: [
      "Set the bar hooks so you can unrack with only a small elbow bend. In a squat rack, set the safety pins or arms just above chest height when you are lying on the bench.",
      "Lie down with your eyes under the bar, feet flat on the floor, and pull your shoulder blades back and down into the bench.",
      "Grip the bar with your hands about shoulder width apart, thumbs wrapped around the bar. Your hands should not touch each other.",
      "Lift the bar off the hooks and bring it over your shoulders with your elbows straight.",
    ],
    execution: [
      "Lower the bar under control to your lower chest, with your elbows staying closer to your sides than in a regular bench press.",
      "Touch your chest lightly without bouncing.",
      "Press the bar up and slightly back until it is over your shoulders again.",
      "Finish with your elbows straight. After the last rep, move the bar back until it touches the uprights, then lower it onto the hooks.",
    ],
    cues: [
      cue(
        "grip-width",
        "setup",
        "Take a grip about shoulder width apart. In bench press studies, narrower grips produced larger elbow joint moments (more turning force for the elbow muscles to produce) and higher triceps EMG than wide grips.",
        ["mausehund-2022-bench-press-joint-moments", "larsen-2021-grip-width-bench-press-kinetics", "saeterbakken-2021-grip-width-bench-press"],
      ),
      cue(
        "shoulder-blades-set",
        "setup",
        "Pull your shoulder blades back and keep them pinned to the bench. In a computer-model study of the bench press, drawing the shoulder blades back, or gripping narrower than 1.5 times shoulder-bone width, lowered the modelled backward shearing force at the shoulder joint and rotator cuff activity.",
        ["noteboom-2024-bench-press-shoulder-loads"],
      ),
      cue("elbow-angle", "eccentric", "Keep your elbows fairly close to your sides as the bar comes down, not pointing straight out."),
      cue("wrists-stacked", "bottom", "Keep your wrists straight and directly above your elbows when the bar is on your chest."),
      cue("full-lockout", "top", "Straighten your elbows fully at the top of each rep."),
      cue("feet-planted", "concentric", "Keep your feet flat on the floor and your hips on the bench as you press."),
    ],
    commonMistakes: [
      mistake(
        "grip-too-narrow",
        "Your hands are touching or nearly touching, and your wrists bend sideways at the bottom.",
        "Move your hands out to about shoulder width so your wrists stay straight over your elbows.",
      ),
      mistake(
        "too-much-load",
        "You load the bar with your regular bench press weight and the reps grind or shorten.",
        "Start lighter than your regular bench press. In a study comparing bench press grip widths, the 6-rep-max load was lowest with a narrow grip.",
        ["saeterbakken-2021-grip-width-bench-press"],
      ),
      mistake(
        "bouncing-at-bottom",
        "The bar drops and rebounds off your chest.",
        "Lower slowly enough to touch your chest lightly, then press.",
      ),
      mistake(
        "elbows-flaring",
        "Your elbows swing out wide partway through the press.",
        "Reduce the load and keep your elbows on the same path going up as they took coming down.",
      ),
    ],
  }),

  tutorial("bench-dip", {
    setup: [
      "Use a flat bench, the flat seat end of an adjustable bench or a sturdy plyo box that will not slide. Push it against a wall if it moves.",
      "Sit on the edge and place your hands on the edge beside your hips, fingers pointing forward over the edge.",
      "Walk your feet out and slide your hips just off the front of the bench, arms straight. Bend your knees with feet flat to make it easier, or straighten your legs with heels on the floor to make it harder.",
      "Lift your chest and draw your shoulders down, away from your ears.",
    ],
    execution: [
      "Bend your elbows and lower your hips straight down, keeping your back close to the bench.",
      "Stop when your shoulders feel a comfortable stretch, at the latest when your upper arms are about level with the floor.",
      "Press through the heels of your hands and straighten your elbows to lift yourself back up.",
      "Finish with your elbows straight and your shoulders still down.",
    ],
    cues: [
      cue(
        "dip-depth",
        "bottom",
        "Lower only as far as your shoulders stay comfortable. In a study comparing dip styles, bench dips needed a greater range of shoulder extension (the upper arm travelling behind the body) than bar or ring dips.",
        ["mckenzie-2022-bench-bar-ring-dips"],
      ),
      cue("back-close-to-bench", "eccentric", "Keep your back within a few inches of the bench edge on the way down and up."),
      cue("shoulders-down", "bottom", "Keep your shoulders down, away from your ears, and your chest lifted at the bottom."),
      cue("elbows-point-back", "eccentric", "Bend your elbows straight back behind you, not out to the sides."),
      cue("full-lockout", "top", "Straighten your elbows completely at the top of each rep."),
    ],
    commonMistakes: [
      mistake(
        "hips-drifting-forward",
        "Your hips move away from the bench as you lower, so your arms reach further behind you.",
        "Bring your feet closer and lower your hips straight down, brushing the bench edge with your back.",
      ),
      mistake(
        "shrugging",
        "Your shoulders rise toward your ears and roll forward at the bottom.",
        "Shorten the range to where you can keep your chest up and shoulders down, and bend your knees to take some weight onto your feet.",
      ),
      mistake(
        "partial-range",
        "You bend your elbows only slightly and bob up and down at the top.",
        "Bend your knees to make the rep easier, then lower until your shoulders feel a comfortable stretch before pressing up.",
      ),
    ],
  }),

  tutorial("diamond-push-up", {
    setup: [
      "Kneel on the floor and place your hands close together under your chest. Touching thumbs and index fingers to form a diamond is the classic position. Hands a few inches apart is fine if that suits your wrists.",
      "Step your feet back so your body forms a straight line from head to heels, feet about hip width apart.",
      "Tighten your midsection and squeeze your glutes.",
      "To make it easier, keep your knees on the floor or put your hands on a bench.",
    ],
    execution: [
      "Bend your elbows and lower your chest toward your hands, keeping your elbows close to your sides.",
      "Stop when your chest is just above your hands.",
      "Push the floor away and straighten your elbows, keeping your body in one line.",
      "Breathe in on the way down and out on the way up.",
    ],
    cues: [
      cue(
        "hand-position",
        "setup",
        "Place your hands close together under your chest. In an EMG study of push-up hand positions, both triceps and chest activity were greater with a narrow hand base than with a wide one.",
        ["cogley-2005-push-up-hand-position-emg"],
      ),
      cue("straight-body-line", "eccentric", "Keep your head, shoulders, hips and heels in one straight line all the way down and up."),
      cue("elbow-angle", "eccentric", "Let your elbows travel back along your ribs as you lower, not straight out to the sides."),
      cue("full-range-of-motion", "bottom", "Lower until your chest is just above your hands on every rep."),
      cue("full-lockout", "top", "Straighten your elbows completely at the top."),
    ],
    commonMistakes: [
      mistake(
        "hips-sagging",
        "Your hips drop toward the floor and your lower back arches.",
        "Squeeze your glutes and tighten your midsection. If you cannot hold the line, do the set from your knees or with your hands on a bench.",
      ),
      mistake(
        "partial-range",
        "You lower only halfway before pushing back up.",
        "Switch to an easier version, knees down or hands raised, that lets you bring your chest to your hands. In one study the hands carried 52.9% of body weight at the start of a knee push-up, compared with 66.4% in a normal push-up.",
        ["gouvali-2005-push-up-variants"],
      ),
      mistake(
        "elbows-flaring",
        "Your elbows swing out wide and your shoulders roll forward over your hands.",
        "Move your hands slightly apart and a little lower, under your lower chest, and keep your elbows brushing your ribs.",
      ),
    ],
  }),

  tutorial("dumbbell-lateral-raise", {
    setup: [
      "Pick dumbbells lighter than you think you need. Stand with feet hip width apart and the dumbbells hanging at your sides, palms facing your thighs.",
      "Stand tall with a slight bend in your elbows that stays the same for the whole set.",
      "Draw your shoulders down, away from your ears, and tighten your midsection.",
    ],
    execution: [
      "Raise both arms out to the sides, leading with your elbows, with your palms facing the floor.",
      "Stop when your upper arms are about level with your shoulders.",
      "Lower the dumbbells slowly back to your sides.",
      "Stop just short of your thighs and begin the next rep without swinging.",
    ],
    cues: [
      cue(
        "neutral-arm-rotation",
        "concentric",
        "Raise with your palms facing the floor, thumbs and little fingers level, and only a slight elbow bend. In an EMG study of lateral raise variations, side (medial) deltoid EMG was greater in this neutral position than with the arm turned out (thumbs up) or with a bent elbow.",
        ["coratella-2020-lateral-raise-variations-emg"],
      ),
      cue(
        "raise-height",
        "top",
        "Stop the raise when your upper arms are level with your shoulders. " + RAISE_HEIGHT_EVIDENCE,
        ["kolber-2014-impingement-weight-training"],
      ),
      cue("shoulders-down", "concentric", "Keep your shoulders down, away from your ears, as your arms rise."),
      cue("torso-still", "concentric", "Keep your trunk upright and still. Your hips and knees do not help the lift."),
      cue("controlled-lowering", "eccentric", "Lower the dumbbells more slowly than you raised them."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "You lean back or dip your knees to throw the dumbbells up.",
        "Use lighter dumbbells and start each rep from a dead stop with the dumbbells just off your thighs.",
      ),
      mistake(
        "thumbs-down",
        "You tip the front of the dumbbells down at the top, as if pouring water from a jug.",
        "Keep your palms facing the floor instead. In an EMG study of lateral raise variations, turning the arm in during the raise increased rear deltoid and upper trapezius EMG, and side deltoid EMG was greatest in the neutral position. A review of shoulder rehabilitation exercises also reports that raising the arm in the thumb-down ('empty can') position involves shoulder-blade tilting that reduces the space under the bony roof of the shoulder, compared with the thumb-up position.",
        ["coratella-2020-lateral-raise-variations-emg", "escamilla-2009-shoulder-rehab-exercises"],
      ),
      mistake(
        "shrugging",
        "Your shoulders hike up toward your ears as the dumbbells rise.",
        "Reduce the load and think about pushing the dumbbells out toward the walls instead of up.",
      ),
    ],
  }),

  tutorial("cable-lateral-raise", {
    setup: [
      "Set the pulley to its lowest position and attach a single handle.",
      "Stand side-on to the stack with the working arm furthest from it. Hold the handle with that hand so the cable crosses in front of your body.",
      "Take a small step away from the stack so the weight is lifted off the stack at the start. Hold the frame with your free hand for balance.",
      "Stand tall with a slight, fixed bend in the working elbow.",
    ],
    execution: [
      "Raise your arm out to the side, leading with your elbow, palm facing the floor.",
      "Stop when your upper arm is about level with your shoulder.",
      "Lower your arm slowly until your hand is in front of your hip, keeping tension on the cable.",
      "Finish all reps on one side, then turn around and repeat with the other arm.",
    ],
    cues: [
      cue(
        "neutral-arm-rotation",
        "concentric",
        "Raise with your palm facing the floor and only a slight elbow bend. In an EMG study of lateral raise variations, side deltoid EMG was greater with this neutral arm position than with the arm turned out or the elbow bent.",
        ["coratella-2020-lateral-raise-variations-emg"],
      ),
      cue(
        "raise-height",
        "top",
        "Stop when your upper arm is level with your shoulder. " + RAISE_HEIGHT_EVIDENCE,
        ["kolber-2014-impingement-weight-training"],
      ),
      cue("torso-still", "concentric", "Stay upright. Do not lean away from the stack to finish the rep."),
      cue("shoulders-down", "concentric", "Keep the working shoulder down, away from your ear."),
      cue("controlled-lowering", "eccentric", "Lower slowly and reverse before the weight touches the stack."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "You lean or twist away from the machine to get the handle moving.",
        "Hold the frame with your free hand, lower the weight and start each rep from a still position.",
      ),
      mistake(
        "shrugging",
        "Your shoulder hikes up toward your ear as your arm rises.",
        "Reduce the load and reach the handle out to the side, away from your body.",
      ),
      mistake(
        "elbow-bending",
        "Your elbow bends more as you lift, so your hand ends up in front of your chest.",
        "Set a slight bend before the first rep and keep it. Your hand should stay as far from your body as your elbow at the top.",
      ),
    ],
  }),

  tutorial("machine-lateral-raise", {
    setup: [
      "Adjust the seat so your shoulder joints line up with the machine's pivot points, usually marked on the frame.",
      "Sit with your chest or back against the pad, depending on the machine, and your feet flat on the floor.",
      "Place your arms against the pads, just above the elbows or on the forearms as the machine is built, and hold the handles lightly.",
      "Draw your shoulders down, away from your ears.",
    ],
    execution: [
      "Raise your arms out to the sides by pushing through the pads with your elbows, not by pulling on the handles.",
      "Stop when your upper arms are about level with your shoulders.",
      "Lower the pads slowly until your arms are close to your sides.",
      "Reverse just before the weight stack touches down.",
    ],
    cues: [
      cue("seat-height", "setup", "Set the seat so the middle of each shoulder is level with the machine's pivot point."),
      cue("pad-alignment", "concentric", "Keep your arms in contact with the pads and push with your elbows. Your hands only rest on the handles."),
      cue(
        "raise-height",
        "top",
        "Stop when your upper arms are level with your shoulders. " + RAISE_HEIGHT_EVIDENCE,
        ["kolber-2014-impingement-weight-training"],
      ),
      cue("shoulders-down", "concentric", "Keep your shoulders down, away from your ears, as the pads rise."),
      cue("controlled-lowering", "eccentric", "Lower the pads more slowly than you raised them."),
    ],
    commonMistakes: [
      mistake(
        "shrugging",
        "Your shoulders hike up toward your ears as you lift.",
        "Lower the weight and check the seat height: if the seat is too low, the pads push your shoulders up.",
      ),
      mistake(
        "swinging-torso",
        "You rock your trunk to start each rep.",
        "Keep your chest or back against the pad and start each rep from a pause at the bottom.",
      ),
      mistake(
        "weight-stack-resting",
        "You let the stack come to rest between reps and bounce out of the bottom.",
        "Stop the lowering just before the plates touch and lift again smoothly.",
      ),
    ],
  }),

  tutorial("band-lateral-raise", {
    setup: [
      "Stand on the middle of the band with one or both feet. A wider stance or a shorter grip on the band makes it harder.",
      "Hold one end or handle in each hand at your sides, palms facing your thighs. For one arm at a time, stand on the band and hold one end.",
      "Stand tall with a slight, fixed bend in your elbows and the band just taut at the bottom.",
    ],
    execution: [
      "Raise your arms out to the sides, leading with your elbows, palms facing the floor.",
      "Stop when your upper arms are about level with your shoulders. The band is at its tightest here.",
      "Lower your arms slowly, resisting the band all the way down.",
      "Pause at the bottom without letting the band go slack, then repeat.",
    ],
    cues: [
      cue(
        "neutral-arm-rotation",
        "concentric",
        "Raise with your palms facing the floor and only a slight elbow bend. In an EMG study of lateral raise variations, side deltoid EMG was greater with this neutral arm position than with the arm turned out or the elbow bent.",
        ["coratella-2020-lateral-raise-variations-emg"],
      ),
      cue(
        "raise-height",
        "top",
        "Stop when your upper arms are level with your shoulders. " + RAISE_HEIGHT_EVIDENCE,
        ["kolber-2014-impingement-weight-training"],
      ),
      cue("controlled-lowering", "eccentric", "Resist the band on the way down. It should not pull your arms back to your sides."),
      cue("shoulders-down", "concentric", "Keep your shoulders down, away from your ears."),
      cue("torso-still", "concentric", "Keep your trunk upright and still while your arms move."),
    ],
    commonMistakes: [
      mistake(
        "partial-range",
        "You stop well below shoulder height because the band gets much harder near the top.",
        "Use a lighter band or stand on it with one foot so you can raise your upper arms level with your shoulders.",
      ),
      mistake(
        "shrugging",
        "Your shoulders rise toward your ears as the band tightens.",
        "Switch to a lighter band and reach your hands out to the sides.",
      ),
      mistake(
        "band-snapping-back",
        "You let the band pull your arms down quickly.",
        "Count a slow lowering on every rep.",
      ),
    ],
  }),

  tutorial("barbell-curl", {
    setup: [
      "Use a straight barbell, an EZ-curl bar or a fixed barbell. Load it evenly and fit collars if the plates are loose.",
      "Grip the bar palms up, hands about shoulder width apart. On an EZ bar use the outer angled sections.",
      "Stand tall with feet hip width apart, elbows by your sides and the bar resting against your thighs.",
      "Tighten your midsection before the first rep.",
    ],
    execution: [
      "Bend your elbows and curl the bar up in an arc toward your shoulders, keeping your upper arms by your sides.",
      "Stop when your forearms are close to your upper arms and your elbows are still under your shoulders.",
      "Lower the bar slowly until your elbows are straight.",
      "Breathe out as you curl and in as you lower.",
    ],
    cues: [
      cue(
        "bar-choice",
        "setup",
        "Use whichever bar is more comfortable for your wrists. Biceps and brachioradialis (the large forearm muscle that also bends the elbow) EMG differed little between straight-bar and EZ-bar curls, and the study's authors describe the choice as a matter of comfort.",
        ["marcolin-2018-curl-variants-emg"],
      ),
      cue("elbows-fixed", "concentric", "Keep your elbows beside your ribs as the bar comes up."),
      cue("torso-still", "concentric", "Stand tall and keep your trunk still. Your hips and lower back do not help the lift."),
      cue("full-arm-extension", "bottom", "Straighten your elbows at the bottom of every rep."),
      cue("controlled-lowering", "eccentric", "Lower the bar more slowly than you lifted it."),
      cue("wrists-stacked", "concentric", "Keep your wrists straight, in line with your forearms, as you curl."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "You lean back and thrust your hips to swing the bar up.",
        "Reduce the load, or stand with your back and head against a wall for a set to feel a strict rep.",
      ),
      mistake(
        "elbows-drifting",
        "Your elbows travel forward and up, so the bar finishes resting over your shoulders.",
        "Keep your elbows under your shoulders and stop the curl when your forearms meet your upper arms.",
      ),
      mistake(
        "partial-range",
        "You stop the lowering with your elbows still clearly bent.",
        "Use a load that lets you straighten your elbows at the bottom of each rep.",
      ),
    ],
  }),

  tutorial("dumbbell-curl", {
    setup: [
      "Stand with feet hip width apart, a dumbbell in each hand, arms straight at your sides.",
      "Turn your palms to face forward, or start with palms facing your thighs and turn them up as you lift.",
      "Keep your elbows beside your ribs and tighten your midsection.",
    ],
    execution: [
      "Bend your elbows and curl the dumbbells up toward your shoulders, palms up. Lift both together or alternate arms.",
      "Stop when your forearms are close to your upper arms, elbows still by your sides.",
      "Lower the dumbbells slowly until your elbows are straight.",
      "Breathe out as you curl and in as you lower.",
    ],
    cues: [
      cue(
        "palms-up",
        "concentric",
        "Have your palms facing up for the lifting part of the rep. " + SUPINATED_GRIP_EVIDENCE,
        ["coratella-2023-biceps-curl-handgrips"],
      ),
      cue(
        "full-range-of-motion",
        "concentric",
        "Curl from straight elbows to fully bent. In an EMG study, the standard dumbbell curl kept activity of the long head of the biceps high through the whole range of motion.",
        ["oliveira-2009-dumbbell-curl-shoulder-position"],
      ),
      cue("elbows-fixed", "concentric", "Keep your elbows beside your ribs as the dumbbells come up."),
      cue("torso-still", "concentric", "Keep your trunk upright and still, including when you alternate arms."),
      cue("controlled-lowering", "eccentric", "Lower the dumbbells more slowly than you lifted them."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "You rock back or twist toward the lifting arm to get the dumbbell moving.",
        "Use lighter dumbbells, or sit on a bench with your back supported if one is free.",
      ),
      mistake(
        "elbows-drifting",
        "Your elbows swing forward as you curl, so your shoulders take over at the top.",
        "Keep your elbows under your shoulders and stop when your forearms meet your upper arms.",
      ),
      mistake(
        "partial-range",
        "You reverse the rep with your elbows still bent at the bottom.",
        "Straighten your elbows at the bottom of each rep before curling again.",
      ),
    ],
  }),

  tutorial("hammer-curl", {
    setup: [
      "Stand with feet hip width apart, a dumbbell in each hand, arms straight at your sides.",
      "Turn your palms to face your thighs, thumbs pointing forward. This is the grip for the whole set.",
      "Keep your elbows beside your ribs and tighten your midsection.",
    ],
    execution: [
      "Bend your elbows and curl the dumbbells up, thumbs leading, with your palms still facing each other.",
      "Stop when the top of each dumbbell is near the front of your shoulder.",
      "Lower the dumbbells slowly until your elbows are straight.",
      "Lift both together or alternate arms, without twisting your trunk.",
    ],
    cues: [
      cue(
        "neutral-grip",
        "concentric",
        "Keep your palms facing each other from start to finish. In a study of the curl at an 8-rep-max load, biceps EMG was lower with this neutral grip than with a palms-up grip, and EMG of the brachioradialis (the large forearm muscle that also bends the elbow) was slightly higher palms-up as well, so that study does not show the brachioradialis working harder with the hammer grip.",
        ["coratella-2023-biceps-curl-handgrips"],
      ),
      cue("elbows-fixed", "concentric", "Keep your elbows beside your ribs as the dumbbells come up."),
      cue("torso-still", "concentric", "Keep your trunk upright and still."),
      cue("full-arm-extension", "bottom", "Straighten your elbows at the bottom of every rep."),
      cue("controlled-lowering", "eccentric", "Lower the dumbbells more slowly than you lifted them."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "You lean back and heave the dumbbells up.",
        "Use lighter dumbbells and start each rep from a still, straight-arm position.",
      ),
      mistake(
        "grip-rotating",
        "Your palms turn up partway through the curl, so it becomes a regular curl.",
        "Keep your thumbs pointing at the ceiling at the top of the rep and your knuckles facing out to the sides.",
      ),
      mistake(
        "elbows-drifting",
        "Your elbows swing forward and the dumbbells finish over your shoulders.",
        "Keep your elbows under your shoulders and stop when your forearms meet your upper arms.",
      ),
    ],
  }),

  tutorial("incline-dumbbell-curl", {
    setup: [
      "Set an adjustable bench to a moderate recline, well short of flat, and sit back with your head, upper back and hips against the pad.",
      "Hold a dumbbell in each hand and let your arms hang straight down behind the line of your body, palms facing forward.",
      "Plant your feet flat on the floor and keep your shoulders back against the bench.",
      "Start lighter than you use for standing curls.",
    ],
    execution: [
      "Bend your elbows and curl the dumbbells up, palms up, keeping your upper arms hanging straight down.",
      "Stop when your forearms are close to your upper arms and your elbows have not moved forward.",
      "Lower the dumbbells slowly until your elbows are straight and your arms hang behind your body again.",
      "Breathe out as you curl and in as you lower.",
    ],
    cues: [
      cue(
        "full-range-of-motion",
        "concentric",
        "Curl from fully straight elbows to fully bent. In an EMG study, the incline dumbbell curl kept activity of the long head of the biceps high through the whole range of motion.",
        ["oliveira-2009-dumbbell-curl-shoulder-position"],
      ),
      cue("upper-arms-vertical", "concentric", "Keep your upper arms hanging straight down toward the floor. Your elbows stay behind your trunk as you curl."),
      cue("shoulder-blades-set", "setup", "Keep your shoulders and the back of your head against the bench for the whole set."),
      cue(
        "palms-up",
        "concentric",
        "Have your palms facing up as you lift. " + SUPINATED_GRIP_EVIDENCE,
        ["coratella-2023-biceps-curl-handgrips"],
      ),
      cue("controlled-lowering", "eccentric", "Lower slowly into the straight-arm position. Do not let the dumbbells drop."),
    ],
    commonMistakes: [
      mistake(
        "elbows-drifting",
        "Your elbows swing forward as you curl, which takes away the arms-behind-the-body position.",
        "Use lighter dumbbells and keep your upper arms pointing at the floor.",
      ),
      mistake(
        "shoulders-rolling-forward",
        "Your shoulders and head lift off the bench as you curl.",
        "Press your shoulders and head back into the pad before each rep. Raise the backrest a notch if the stretch at the front of the shoulder is uncomfortable.",
      ),
      mistake(
        "partial-range",
        "You stop the lowering early, with your elbows still bent.",
        "Lower until your arms hang straight on every rep.",
      ),
    ],
  }),

  tutorial("preacher-curl", {
    setup: [
      "Adjust the seat or pad so the top edge of the pad sits in your armpits and the backs of your upper arms lie flat on the pad.",
      "Use an EZ-curl bar, a fixed barbell or one dumbbell at a time. Grip palms up, hands about shoulder width apart on a bar.",
      "Sit or stand with your chest against the pad and your feet flat on the floor.",
      "Take the bar from the rest, or have someone hand it to you, with your elbows slightly bent.",
    ],
    execution: [
      "Lower the weight slowly until your elbows are almost straight, keeping your upper arms on the pad.",
      "Pause for a moment at the bottom without relaxing your arms.",
      "Curl the weight up until your forearms are about vertical.",
      "Stop there and begin lowering again. Return the bar to the rest after the last rep.",
    ],
    cues: [
      cue(
        "full-arm-extension",
        "bottom",
        "Lower until your elbows are almost straight on every rep. In the dumbbell preacher curl, biceps EMG was high only over a short range near the start of the lift, and in untrained women doing dumbbell preacher curls for 8 weeks, training the bottom half of the range gave greater growth of the lower biceps and a greater full-range strength gain than training the top half.",
        ["oliveira-2009-dumbbell-curl-shoulder-position", "pedrosa-2023-arm-curl-initial-final-rom"],
      ),
      cue("pad-alignment", "setup", "Keep your armpits against the top of the pad and the backs of your upper arms flat on it."),
      cue("controlled-lowering", "eccentric", "Lower slowly, especially over the last part where your elbows are nearly straight."),
      cue("elbows-fixed", "concentric", "Keep your elbows on the pad and about shoulder width apart as you curl."),
      cue("wrists-stacked", "concentric", "Keep your wrists straight, in line with your forearms."),
    ],
    commonMistakes: [
      mistake(
        "partial-range",
        "You lower only halfway and work the top half of the curl.",
        "Reduce the load and lower until your elbows are almost straight. In an 8-week study of dumbbell preacher curls in untrained women, training only the top half of the range gave less growth of the lower biceps and a smaller full-range strength gain than training the bottom half.",
        ["pedrosa-2023-arm-curl-initial-final-rom"],
      ),
      mistake(
        "bouncing-at-bottom",
        "You drop the weight into the bottom and rebound out of it.",
        "Lower under control and pause briefly with your elbows nearly straight before curling.",
      ),
      mistake(
        "hips-lifting-off-seat",
        "You lift your hips and lean back to pull the weight up.",
        "Stay seated with your chest against the pad. If the rep will not move without leaning, the load is too heavy.",
      ),
      mistake(
        "elbows-lifting-off-pad",
        "Your elbows come up off the pad near the top of the curl.",
        "Stop the curl when your forearms are about vertical and keep your upper arms pressed into the pad.",
      ),
    ],
  }),

  tutorial("cable-curl", {
    setup: [
      "Set the pulley to its lowest position and attach a straight bar, EZ bar or single handle.",
      "Grip the attachment palms up, hands about shoulder width apart on a bar.",
      "Stand tall facing the stack and take a small step back so the weight is lifted off the stack with your arms straight.",
      "Keep your elbows beside your ribs and tighten your midsection.",
    ],
    execution: [
      "Bend your elbows and curl the attachment up toward your shoulders.",
      "Stop when your forearms are close to your upper arms, elbows still by your sides.",
      "Lower slowly until your elbows are straight, keeping tension on the cable.",
      "Breathe out as you curl and in as you lower.",
    ],
    cues: [
      cue(
        "palms-up",
        "setup",
        "Grip with your palms facing up. " + SUPINATED_GRIP_EVIDENCE,
        ["coratella-2023-biceps-curl-handgrips"],
      ),
      cue("elbows-fixed", "concentric", "Keep your elbows beside your ribs as the attachment comes up."),
      cue("torso-still", "concentric", "Stand tall and keep your trunk still. Do not lean back against the pull of the cable."),
      cue("full-arm-extension", "bottom", "Straighten your elbows at the bottom of every rep."),
      cue("controlled-lowering", "eccentric", "Lower slowly and reverse just before the weight touches the stack."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "You lean back and use your body weight to pull the attachment up.",
        "Reduce the load and keep your shoulders stacked over your hips for the whole rep.",
      ),
      mistake(
        "elbows-drifting",
        "Your elbows travel forward as you curl.",
        "Keep your elbows under your shoulders and stop when your forearms meet your upper arms.",
      ),
      mistake(
        "weight-stack-resting",
        "You stand so close that the stack rests at the bottom of each rep.",
        "Step back until the plates stay lifted when your arms are straight.",
      ),
    ],
  }),

  tutorial("machine-biceps-curl", {
    setup: [
      "Adjust the seat so the backs of your upper arms lie flat on the pad and your elbows line up with the machine's pivot point.",
      "Sit with your chest against the pad, if there is one, and your feet flat on the floor.",
      "Grip the handles palms up with your elbows slightly bent.",
      "Pick a load you can move from nearly straight elbows to fully bent without lifting off the seat.",
    ],
    execution: [
      "Curl the handles toward your shoulders, keeping your upper arms on the pad.",
      "Stop when your elbows are fully bent and pause briefly.",
      "Lower the handles slowly until your elbows are almost straight.",
      "Reverse just before the weight stack touches down.",
    ],
    cues: [
      cue("pad-alignment", "setup", "Line your elbows up with the machine's pivot point and keep your upper arms flat on the pad."),
      cue(
        "full-arm-extension",
        "bottom",
        "Lower until your elbows are almost straight on every rep. A review of range-of-motion studies found that training at longer muscle lengths, through a full range or through partial reps in the stretched part of the movement, tends to favor growth in some muscles, including the biceps.",
        ["kassiano-2023-rom-hypertrophy"],
      ),
      cue("controlled-lowering", "eccentric", "Lower the handles more slowly than you lifted them."),
      cue("elbows-fixed", "concentric", "Keep your elbows pressed into the pad as you curl."),
      cue("torso-still", "concentric", "Stay seated and keep your trunk still while your forearms move."),
    ],
    commonMistakes: [
      mistake(
        "hips-lifting-off-seat",
        "You rise off the seat and lean back to move the handles.",
        "Reduce the load and keep your hips down and chest against the pad.",
      ),
      mistake(
        "partial-range",
        "You lower only partway and keep your elbows well bent.",
        "Lower until your elbows are almost straight before starting the next curl.",
      ),
      mistake(
        "elbows-lifting-off-pad",
        "Your elbows lift off the pad near the top.",
        "Check the seat height so your upper arms lie flat, and stop the curl before your elbows lift.",
      ),
    ],
  }),

  tutorial("band-curl", {
    setup: [
      "Stand on the middle of the band with both feet about hip width apart. A wider stance makes it harder.",
      "Hold one end or handle in each hand, palms facing forward, arms straight at your sides.",
      "Adjust your grip or stance so the band is just taut with your arms straight.",
      "Stand tall with your elbows beside your ribs.",
    ],
    execution: [
      "Bend your elbows and curl your hands up toward your shoulders, palms up.",
      "Stop when your forearms are close to your upper arms. The band is at its tightest here.",
      "Lower your hands slowly, resisting the band, until your elbows are straight.",
      "Keep the band taut at the bottom and repeat.",
    ],
    cues: [
      cue(
        "palms-up",
        "concentric",
        "Keep your palms facing up as you curl. " + SUPINATED_GRIP_EVIDENCE + " That study used weights, not bands.",
        ["coratella-2023-biceps-curl-handgrips"],
      ),
      cue("elbows-fixed", "concentric", "Keep your elbows beside your ribs as your hands come up."),
      cue("controlled-lowering", "eccentric", "Resist the band on the way down. It should not pull your hands back."),
      cue("full-arm-extension", "bottom", "Straighten your elbows at the bottom of every rep."),
      cue("torso-still", "concentric", "Stand tall and keep your trunk still."),
    ],
    commonMistakes: [
      mistake(
        "partial-range",
        "You stop the curl early because the band gets harder near the top.",
        "Use a lighter band or a narrower stance so you can bend your elbows fully.",
      ),
      mistake(
        "swinging-torso",
        "You lean back to finish the rep against the tightening band.",
        "Switch to a lighter band and keep your shoulders stacked over your hips.",
      ),
      mistake(
        "band-snapping-back",
        "You let the band pull your arms straight quickly.",
        "Count a slow lowering on every rep.",
      ),
    ],
  }),

  tutorial("face-pull", {
    setup: [
      "Attach a rope to the pulley and set the pulley at about face height.",
      "Grip one end of the rope in each hand, thumbs toward you or palms down, whichever is more comfortable.",
      "Step back until your arms are straight in front of you and the weight is lifted off the stack.",
      "Stand with feet hip width apart or in a split stance, trunk upright.",
    ],
    execution: [
      "Pull the rope toward your face, leading with your elbows and letting them travel out to the sides at about shoulder height.",
      "As the rope nears your face, pull the two ends apart so your hands finish beside your ears.",
      "Pause for a moment with your shoulder blades drawn back.",
      "Straighten your arms slowly back to the start.",
    ],
    cues: [
      cue("elbows-high", "concentric", "Keep your elbows at about shoulder height and pointing out to the sides as you pull."),
      cue("rope-to-face", "top", "Bring the middle of the rope toward your nose or forehead, with your hands finishing beside your ears."),
      cue("hands-rotate-back", "top", "Finish with your knuckles pointing back and your hands at or slightly behind your elbows."),
      cue("torso-still", "concentric", "Keep your trunk upright. Do not lean back as the rope comes toward you."),
      cue("shoulders-down", "concentric", "Keep your shoulders down, away from your ears."),
      cue("controlled-lowering", "eccentric", "Let your arms straighten slowly. The stack should not pull you forward."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "You lean back and use your body weight to move the rope.",
        "Reduce the load and use a split stance so you can stay upright.",
      ),
      mistake(
        "elbows-dropping",
        "Your elbows drop toward your ribs, turning the movement into a row.",
        "Lower the weight and keep your elbows level with your shoulders.",
      ),
      mistake(
        "shrugging",
        "Your shoulders hike up toward your ears as you pull.",
        "Set your shoulders down before each rep and reduce the load if they keep rising.",
      ),
    ],
  }),

  tutorial("cable-reverse-fly", {
    setup: [
      "On a crossover, set both pulleys at about shoulder height with no attachment, or with single handles. On a single cable, set it at shoulder height and work one arm at a time.",
      "On a crossover, take the left cable in your right hand and the right cable in your left hand so the cables cross in front of you.",
      "Step back until your arms are straight in front of your chest and the weights are lifted off the stacks.",
      "Stand tall with a slight, fixed bend in your elbows.",
    ],
    execution: [
      "Pull your hands apart and out to the sides in a wide arc at shoulder height.",
      "Stop when your arms are out to your sides in line with your shoulders.",
      "Return slowly along the same arc until your hands cross in front of you again.",
      "On a single cable, stand side-on to the stack, pull the far arm across and out, and repeat on the other side.",
    ],
    cues: [
      cue("elbow-angle", "concentric", "Keep the same slight elbow bend from start to finish. Your elbows do not bend more as you pull."),
      cue("arms-at-shoulder-height", "concentric", "Move your hands in a level arc at shoulder height."),
      cue("torso-still", "concentric", "Stay upright and still. Do not lean back or twist."),
      cue("shoulders-down", "concentric", "Keep your shoulders down, away from your ears."),
      cue("controlled-lowering", "eccentric", "Return slowly and reverse before the weights touch the stacks."),
    ],
    commonMistakes: [
      mistake(
        "elbows-bending",
        "Your elbows bend and pull back, turning the fly into a row.",
        "Reduce the load and think about reaching your hands out to the side walls.",
      ),
      mistake(
        "swinging-torso",
        "You lean back or twist to start the rep.",
        "Use a split stance, lower the weight and begin each rep from a still position.",
      ),
      mistake(
        "shrugging",
        "Your shoulders rise toward your ears as your arms open.",
        "Set your shoulders down before each rep and use a lighter load.",
      ),
    ],
  }),

  tutorial("dumbbell-reverse-fly", {
    setup: [
      "Pick light dumbbells. Stand with feet hip width apart and knees slightly bent.",
      "Push your hips back and lean forward until your trunk is between halfway and nearly level with the floor, back straight.",
      "Let the dumbbells hang straight down under your shoulders, palms facing each other, with a slight bend in your elbows.",
      "Tighten your midsection and keep your neck in line with your back.",
    ],
    execution: [
      "Raise your arms out to the sides in a wide arc, keeping the slight elbow bend.",
      "Stop when your upper arms are about level with your back.",
      "Lower the dumbbells slowly back under your shoulders.",
      "Keep your trunk at the same angle for the whole set.",
    ],
    cues: [
      cue("hip-hinge-pattern", "setup", "Lean forward by pushing your hips back, with your knees slightly bent and your weight over the middle of your feet."),
      cue("neutral-spine", "concentric", "Keep your back straight and your trunk at the same angle while your arms move."),
      cue("elbow-angle", "concentric", "Keep the same slight elbow bend throughout. The dumbbells travel out to the sides, not back toward your hips."),
      cue(
        "neutral-grip",
        "setup",
        "Start with your palms facing each other. On the reverse fly machine, a palms-facing grip produced higher average rear deltoid EMG than a palms-down grip. This has not been tested with dumbbells in the sources used here.",
        ["schoenfeld-2013-reverse-fly-grip-emg"],
      ),
      cue("controlled-lowering", "eccentric", "Lower the dumbbells slowly. Do not let them drop and swing."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "Your chest bobs up with each rep to throw the dumbbells out.",
        "Use lighter dumbbells and hold your trunk still. Resting your forehead on a high bench or pad is a simple check if one is available.",
      ),
      mistake(
        "elbows-bending",
        "Your elbows bend and pull back toward your hips, turning the fly into a row.",
        "Reduce the load and reach the dumbbells out wide, away from your body.",
      ),
      mistake(
        "lower-back-rounding",
        "Your back rounds as you lean forward or as you tire.",
        "Reset your position: push your hips back, lift your chest slightly and tighten your midsection. Stand up and rest if you cannot hold it.",
      ),
    ],
  }),

  tutorial("machine-reverse-fly", {
    setup: [
      "Set the handles to their rearmost start position so they begin in front of you when you sit facing the pad.",
      "Adjust the seat so the handles are level with your shoulders when your arms are straight out in front.",
      "Sit with your chest against the pad and your feet flat on the floor.",
      "Grip the handles with your arms nearly straight. Use the vertical handles, palms facing each other, if the machine has them.",
    ],
    execution: [
      "Pull the handles apart and back in a wide arc, keeping a slight elbow bend.",
      "Stop when your arms are out to your sides in line with your shoulders.",
      "Return the handles slowly to the front.",
      "Reverse just before the weight stack touches down.",
    ],
    cues: [
      cue(
        "neutral-grip",
        "setup",
        "Grip with your palms facing each other if the machine allows. On the reverse fly machine, this neutral grip produced higher average EMG in the rear deltoid and the infraspinatus (a rotator cuff muscle on the back of the shoulder blade) than a palms-down grip.",
        ["schoenfeld-2013-reverse-fly-grip-emg"],
      ),
      cue("seat-height", "setup", "Set the seat so your hands, elbows and shoulders are at the same height when you hold the handles."),
      cue("torso-still", "concentric", "Keep your chest against the pad for the whole rep."),
      cue("elbow-angle", "concentric", "Keep the same slight elbow bend from start to finish."),
      cue("shoulders-down", "concentric", "Keep your shoulders down, away from your ears, as your arms open."),
      cue("controlled-lowering", "eccentric", "Return the handles more slowly than you pulled them."),
    ],
    commonMistakes: [
      mistake(
        "chest-leaving-pad",
        "Your chest comes off the pad and you lean back to move the handles.",
        "Reduce the load and keep your breastbone pressed into the pad.",
      ),
      mistake(
        "elbows-bending",
        "Your elbows bend and pull back behind you, turning the fly into a row.",
        "Keep your arms long and think about pushing the handles out wide.",
      ),
      mistake(
        "shrugging",
        "Your shoulders rise toward your ears as you pull.",
        "Check that the seat is not too low, set your shoulders down and use a lighter load.",
      ),
    ],
  }),

  tutorial("band-pull-apart", {
    setup: [
      "Hold a light band in front of your chest with both hands, about shoulder width apart, palms down or palms up.",
      "Straighten your arms in front of you at shoulder height, with the band just taut.",
      "Stand tall with feet hip width apart, ribs down and shoulders away from your ears.",
    ],
    execution: [
      "Pull your hands apart and out to the sides, keeping your arms straight and level.",
      "Stop when the band touches your chest and your arms are out to your sides.",
      "Pause for a moment with your shoulder blades drawn together.",
      "Bring your hands back together slowly, resisting the band.",
    ],
    cues: [
      cue("arms-at-shoulder-height", "concentric", "Keep your hands level with your shoulders from start to finish."),
      cue("elbow-angle", "concentric", "Keep your elbows straight or only slightly bent. They do not bend more as the band tightens."),
      cue("band-to-chest", "top", "Pull until the band touches your chest on every rep."),
      cue("shoulders-down", "concentric", "Keep your shoulders down, away from your ears."),
      cue("no-lumbar-hyperextension", "top", "Keep your ribs down and your lower back in the same position as the band reaches your chest."),
      cue("controlled-lowering", "eccentric", "Return slowly. Do not let the band snap your hands together."),
    ],
    commonMistakes: [
      mistake(
        "shrugging",
        "Your shoulders rise toward your ears as you pull.",
        "Use a lighter band or a wider grip and set your shoulders down before each rep.",
      ),
      mistake(
        "excess-lumbar-arch",
        "You lean back and flare your ribs to get the band to your chest.",
        "Tighten your midsection and keep your ribs stacked over your hips. Use a lighter band if you still lean.",
      ),
      mistake(
        "elbows-bending",
        "Your elbows bend and pull back, so your hands barely move apart.",
        "Keep your arms long and reach your hands toward the side walls.",
      ),
    ],
  }),

  tutorial("prone-t-raise", {
    setup: [
      "Lie face down on the floor, on a mat if one is free, with your legs straight and your forehead resting on the floor or a folded towel.",
      "Stretch your arms straight out to the sides at shoulder height so your body forms a T.",
      "Turn your thumbs to point at the ceiling, or keep your palms down if that is more comfortable.",
      "Tighten your glutes and midsection lightly so your lower back stays still.",
    ],
    execution: [
      "Lift both arms off the floor by drawing your shoulder blades together.",
      "Stop when your arms are as high as they go without your chest lifting or your shoulders shrugging.",
      "Hold for a moment at the top.",
      "Lower your arms slowly to the floor and repeat.",
    ],
    cues: [
      cue("arms-at-shoulder-height", "setup", "Keep your arms straight out to the sides, level with your shoulders, so your body makes a T."),
      cue("shoulder-blades-set", "concentric", "Draw your shoulder blades together as your arms lift."),
      cue("head-neutral", "concentric", "Keep your forehead down and your neck long. Do not lift your chin to look forward."),
      cue("torso-still", "concentric", "Keep your chest and ribs on the floor while your arms lift."),
      cue("controlled-lowering", "eccentric", "Lower your arms slowly instead of letting them drop."),
    ],
    commonMistakes: [
      mistake(
        "shrugging",
        "Your shoulders hike up toward your ears as your arms lift.",
        "Slide your shoulders down toward your hips before each rep and lift only as high as you can keep them there.",
      ),
      mistake(
        "chest-lifting",
        "You arch your lower back and lift your chest to raise your hands higher.",
        "Keep your ribs on the floor and squeeze your glutes. The lift is small when done strictly.",
      ),
      mistake(
        "elbows-bending",
        "Your elbows bend and pull toward your ribs.",
        "Keep your arms long and reach your fingertips toward the side walls as you lift.",
      ),
    ],
  }),
];
