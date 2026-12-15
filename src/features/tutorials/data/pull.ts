/**
 * Upper-body pulling tutorials: pulldowns, pull-ups, pullovers and rows.
 * Written to ../research/WRITER-BRIEF.md. In these tutorials the "bottom" phase is the
 * stretched end of the rep (arms long) and the "top" phase is the end of the pull.
 */
import { cue, mistake, tutorial, type TutorialText } from "./helpers";

export const PULL_TUTORIALS: TutorialText[] = [
  tutorial("lat-pulldown", {
    setup: [
      "Attach a long straight or slightly angled bar to the high pulley and select your weight.",
      "Adjust the thigh pad so it sits snugly on top of your thighs with your feet flat on the floor. You should not be able to lift off the seat.",
      "Stand up, take an overhand grip on the bar (palms facing away) somewhere between shoulder width and about twice shoulder width, then sit down and tuck your thighs under the pad.",
      "Start with your arms straight overhead, chest lifted, and your torso leaning back just a little so the bar can pass in front of your face.",
    ],
    execution: [
      "Draw your shoulders down away from your ears, then pull your elbows down and slightly back.",
      "Bring the bar in front of your face to your upper chest, keeping your torso angle the same.",
      "Pause briefly with the bar at or just above your upper chest.",
      "Let the bar rise under control until your arms are straight again. Breathe out as you pull and in as the bar returns.",
    ],
    cues: [
      cue(
        "grip-width",
        "setup",
        "Use an overhand grip at a width that feels comfortable, between shoulder width and about twice shoulder width. Studies disagree on grip width. With overhand grips at 1, 1.5 and 2 times shoulder (biacromial) width, lat, trapezius and infraspinatus EMG over the whole movement was similar and the six-rep load was slightly lower with the wide grip, while an earlier study in 10 men found higher lat EMG with a wide-grip front pulldown than a close-grip one. In another front-pulldown study an overhand grip gave higher lat EMG than an underhand grip, with no effect of grip type on biceps EMG.",
        ["andersen-2014-lat-pulldown-grip-width", "signorile-2002-lat-pulldown-hand-position", "lusk-2010-lat-pulldown-grip-forearm"],
      ),
      cue(
        "bar-to-front",
        "concentric",
        "Pull the bar down in front of your face to your upper chest. Across 23 EMG studies, a front bar path was the lat pulldown setup most consistently associated with higher lat EMG. In one study at 80% of one-rep max, lat EMG did not differ between front and behind-the-neck pulldowns, and in another with an 8RM load the front pulldown showed greater lat and chest muscle excitation during the descending phase.",
        ["difonza-2026-latissimus-emg-review", "sperandei-2009-lat-pulldown-types", "padovan-2024-front-back-pulldown"],
      ),
      cue("shoulders-down", "concentric", "Start each rep by drawing your shoulders down away from your ears, then lead the pull with your elbows."),
      cue("torso-still", "concentric", "Keep the same slight backward lean from the first rep to the last. Your torso should not rock back as the bar comes down."),
      cue(
        "full-arm-extension",
        "bottom",
        "Let your arms straighten fully overhead at the end of each rep while your thighs stay under the pad. Range of motion has been tested in training: in trained lifters, 8 weeks of upper-body training with either full range of motion or partial reps in the stretched part of the range gave similar improvements in lat pulldown 10RM.",
        ["wolf-2025-lengthened-partials-vs-full-rom"],
      ),
      cue("controlled-lowering", "eccentric", "Return the bar smoothly. The weight stack should not drop or pull you up off the seat."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "You throw your torso backward to start each rep and the bar ends up near your stomach.",
        "Lower the weight, set a slight lean before the first rep, and hold it. Only your arms and shoulder blades should move.",
      ),
      mistake(
        "shrugging",
        "Your shoulders stay up by your ears and the pull looks like an arm curl.",
        "Practice with a light load: shoulders down first, then elbows down. Coaching can change how the lift is performed: after verbal technique instruction, untrained women increased lat EMG in a light wide-grip front pulldown, without a reduction in biceps EMG.",
        ["snyder-2009-lat-pulldown-instruction"],
      ),
      mistake(
        "pulling-behind-neck",
        "You pull the bar behind your head, pushing your head forward to make room.",
        "Pull to the front of your body instead. The front path is at least as well supported for the lats (see the bar path cue). In a cross-sectional comparison of 123 weight-training men and 36 controls, reporting exercises in the 'high-five' arm position (behind-the-neck pulldowns and military press) was associated with clinical signs of looseness at the front of the shoulder (anterior instability). That study shows a link, not a cause.",
        ["kolber-2013-anterior-instability-weight-training", "difonza-2026-latissimus-emg-review"],
      ),
      mistake(
        "partial-range",
        "The bar stops at forehead height or your elbows never straighten at the top.",
        "Pick a load that lets you reach your upper chest and return to straight arms on every rep.",
      ),
    ],
  }),

  tutorial("plate-loaded-pulldown", {
    setup: [
      "Load the same weight on both sides of the machine and make sure the plates are pushed fully onto the pegs.",
      "Adjust the seat so that you can just reach the handles with straight arms while seated, and set the thigh pad snugly on top of your thighs.",
      "Stand to take the handles, then sit down, slide your thighs under the pad and place your feet flat on the floor.",
      "Start with your arms straight overhead and your chest lifted. If the machine has a chest pad, keep your chest against it.",
    ],
    execution: [
      "Draw your shoulders down, then pull your elbows down toward your sides.",
      "Follow the machine's path until your hands are about level with your shoulders or upper chest.",
      "Pause briefly, then let the handles rise under control until your arms are straight.",
      "Breathe out as you pull and in as the handles return.",
    ],
    cues: [
      cue("seat-height", "setup", "Set the seat so your arms can straighten fully overhead while your thighs stay pinned under the pad."),
      cue("shoulders-down", "concentric", "Begin the pull by drawing your shoulders down away from your ears, then drive your elbows toward your hips."),
      cue("torso-still", "concentric", "Keep your torso in the same position against the seat or pad for the whole set."),
      cue("even-arms", "concentric", "On machines with independent arms, move both handles at the same speed so they finish level."),
      cue("full-arm-extension", "bottom", "Let your arms reach straight at the end of each rep without letting the plates crash onto the frame."),
    ],
    commonMistakes: [
      mistake(
        "hips-lifting-off-seat",
        "Your hips rise off the seat as the handles go up, or you jump up to start each rep.",
        "Tighten the thigh pad, reduce the load, and keep your feet flat and thighs pressed up into the pad.",
      ),
      mistake(
        "swinging-torso",
        "You lean far back and heave the handles down.",
        "Hold your chest tall or on the pad and use a load you can pull with only your arms and shoulder blades moving.",
      ),
      mistake(
        "partial-range",
        "The handles travel only through the middle of the range.",
        "Reduce the load until you can reach shoulder level at the end of the pull and straight arms on the return.",
      ),
    ],
  }),

  tutorial("single-arm-cable-pulldown", {
    setup: [
      "Set the pulley to its highest position and attach a single handle.",
      "Kneel on one or both knees facing the machine, or sit on a bench placed in front of it, far enough back that the cable has tension with your arm straight.",
      "Hold the handle in one hand with your arm reaching up along the line of the cable. Rest your free hand on your thigh or hip.",
      "Square your hips and shoulders to the machine and tighten your midsection.",
    ],
    execution: [
      "Draw your working shoulder down, then pull your elbow down toward the side of your ribs.",
      "Finish with your hand near the front of your shoulder and your elbow close to your side.",
      "Pause briefly, then let the handle rise under control until your arm is straight and your shoulder is reaching up.",
      "Complete all reps on one side, then repeat on the other.",
    ],
    cues: [
      cue("shoulders-down", "concentric", "Lower the shoulder of your working arm away from your ear before your elbow starts to bend."),
      cue("elbow-to-side", "top", "Finish with your elbow beside your ribs, pointing at the floor, not flared out or pulled behind your back."),
      cue("torso-still", "concentric", "Keep your chest facing the machine. Your trunk should not twist or lean to the side as you pull."),
      cue("full-arm-extension", "bottom", "Let your arm straighten fully and reach up at the end of each rep while the weight stays off the stack."),
      cue("controlled-lowering", "eccentric", "Return the handle at a steady speed so the weight never pulls your shoulder up sharply."),
    ],
    commonMistakes: [
      mistake(
        "twisting-torso",
        "Your trunk rotates toward the working arm and bends sideways to finish the rep.",
        "Use less weight, keep both hips pointing at the machine, and stop the pull when your elbow reaches your side.",
      ),
      mistake(
        "shrugging",
        "Your shoulder stays lifted toward your ear through the pull.",
        "Reach up fully between reps, then set the shoulder down before each pull.",
      ),
      mistake(
        "jerking-the-weight",
        "You yank the handle down and let the stack drop back.",
        "Count about two seconds on the way up and start each pull from a dead stop.",
      ),
    ],
  }),

  tutorial("band-lat-pulldown", {
    setup: [
      "Check the band for nicks or tears, then anchor it securely above head height: over a pull-up bar, on a high hook, or with a door anchor in a closed, latched door.",
      "Kneel or sit facing the anchor and hold one end or handle in each hand, palms facing forward or facing each other.",
      "Move back until the band is lightly stretched when your arms are straight and reaching up toward the anchor.",
      "Lift your chest and tighten your midsection.",
    ],
    execution: [
      "Draw your shoulders down, then pull your elbows down and out toward your sides.",
      "Finish with your hands beside your shoulders or upper chest. The band is hardest here, so hold for a moment.",
      "Let your arms straighten slowly, resisting the band as it shortens.",
      "Breathe out as you pull and in as you return.",
    ],
    cues: [
      cue("band-tension", "setup", "Set up far enough from the anchor that the band is still lightly stretched when your arms are straight."),
      cue("shoulders-down", "concentric", "Start by drawing your shoulders down away from your ears, then lead with your elbows."),
      cue("full-range-of-motion", "top", "Pull until your hands reach shoulder height on every rep, even as the band gets harder near the end."),
      cue("controlled-lowering", "eccentric", "Return slowly. The band should not snap your arms back up."),
      cue("torso-still", "concentric", "Stay tall with your ribs down. Your lower back should not arch more as you pull."),
    ],
    commonMistakes: [
      mistake(
        "partial-range",
        "Your hands stop at head height because the band is too strong at the end of the pull.",
        "Use a lighter band or move a little closer to the anchor so you can finish at shoulder height.",
      ),
      mistake(
        "slack-band",
        "The band goes slack before your arms are straight.",
        "Move farther from the anchor or kneel lower so there is tension through the whole rep.",
      ),
      mistake(
        "excess-lumbar-arch",
        "You lean back and arch your lower back to finish each rep.",
        "Tighten your midsection, keep your ribs down, and choose a band you can pull without changing your torso position.",
      ),
    ],
  }),

  tutorial("pull-up", {
    setup: [
      "Use a bar high enough that you can hang with straight arms. Use a step or box to reach it if you need one.",
      "Grip the bar overhand (palms facing away) at shoulder width or slightly wider, with your thumbs wrapped around the bar.",
      "Hang with your arms straight, then tighten your midsection and bring your legs together, straight or with knees bent behind you.",
      "Let any swing settle before the first rep.",
    ],
    execution: [
      "Draw your shoulders down away from your ears, then pull your elbows down toward your ribs.",
      "Keep pulling until your chin is above the bar, with your chest moving toward it.",
      "Lower yourself under control until your arms are straight again.",
      "Breathe out on the way up and in on the way down. Step down onto the box after your last rep.",
    ],
    cues: [
      cue(
        "grip-width",
        "setup",
        "Use an overhand grip about shoulder width apart. In a motion-analysis study, wide-grip and palms-toward-you pull-ups showed shoulder and shoulder-blade movement patterns that the authors link to a higher risk of pinching under the bony roof of the shoulder (sub-acromial impingement), compared with a standard front pull-up. The study measured movement, not injuries.",
        ["prinold-2016-pullup-scapula-kinematics"],
      ),
      cue(
        "full-arm-extension",
        "bottom",
        "Start every rep from a hang with your elbows straight.",
      ),
      cue("shoulders-down", "concentric", "Begin the pull by drawing your shoulders down away from your ears before your elbows bend."),
      cue(
        "chin-over-bar",
        "top",
        "Finish each rep with your chin above the bar without craning your neck. Both grips work the lats hard: in an EMG study the lats were highly active in the pull-up and the chin-up, with higher lower-trapezius EMG in the pull-up and higher biceps and chest EMG in the chin-up.",
        ["youdas-2010-pullup-chinup-muscle-emg"],
      ),
      cue(
        "straight-body-line",
        "concentric",
        "Keep your trunk and legs still, without swinging or kicking. In an EMG study, adding a kip (a swing and hip drive) to the pull-up raised abdominal and hip-flexor EMG and lowered biceps EMG compared with a strict pull-up.",
        ["dinunzio-2019-kipping-pullup"],
      ),
      cue("controlled-lowering", "eccentric", "Lower yourself at a steady speed all the way to straight arms. Do not drop into the hang."),
    ],
    commonMistakes: [
      mistake(
        "partial-range",
        "Your reps start with bent elbows or stop with your eyes level with the bar.",
        "Count only reps that go from straight arms to chin over the bar. If you cannot do that yet, use a band, the assisted pull-up machine, or slow lowering-only reps.",
      ),
      mistake(
        "swinging-torso",
        "You swing your legs or kick to get over the bar.",
        "Pause in the hang until you are still, squeeze your legs together, and tighten your midsection before each pull.",
      ),
      mistake(
        "shrugging",
        "Your shoulders stay up by your ears for the whole rep.",
        "Practice the first part alone: hang with straight arms and pull your shoulders down without bending your elbows, then add the full pull.",
      ),
    ],
  }),

  tutorial("chin-up", {
    setup: [
      "Use a bar high enough that you can hang with straight arms. Use a step or box to reach it if you need one.",
      "Grip the bar underhand (palms facing you) about shoulder width apart, with your thumbs wrapped around the bar.",
      "Hang with your arms straight, tighten your midsection and bring your legs together.",
      "Let any swing settle before the first rep.",
    ],
    execution: [
      "Draw your shoulders down, then pull your elbows down and in toward your ribs.",
      "Keep pulling until your chin is above the bar.",
      "Lower yourself under control until your arms are straight again.",
      "Breathe out on the way up and in on the way down. Step down onto the box after your last rep.",
    ],
    cues: [
      cue(
        "grip-width",
        "setup",
        "Take a palms-toward-you grip about shoulder width apart. In one EMG study, biceps and chest EMG were higher in the chin-up than the overhand pull-up, lower-trapezius EMG was higher in the pull-up, and the lats were highly active in both. Another study found peak and average muscle activation over a full rep were similar across underhand, overhand, neutral and rope grips.",
        ["youdas-2010-pullup-chinup-muscle-emg", "dickie-2017-pullup-variations-emg"],
      ),
      cue("full-arm-extension", "bottom", "Start every rep from a hang with your elbows straight."),
      cue("shoulders-down", "concentric", "Begin the pull by drawing your shoulders down away from your ears before your elbows bend."),
      cue("chin-over-bar", "top", "Finish each rep with your chin above the bar and your elbows close to your ribs, without craning your neck."),
      cue(
        "straight-body-line",
        "concentric",
        "Keep your trunk and legs still, without swinging or kicking. In a study of the pull-up, adding a kip (a swing and hip drive) raised abdominal and hip-flexor EMG and lowered biceps EMG compared with strict reps.",
        ["dinunzio-2019-kipping-pullup"],
      ),
      cue("controlled-lowering", "eccentric", "Lower yourself at a steady speed all the way to straight arms."),
    ],
    commonMistakes: [
      mistake(
        "partial-range",
        "Your elbows never straighten at the bottom, or your chin stops below the bar.",
        "Count only reps that go from straight arms to chin over the bar. Use a band or the assisted machine until you can.",
      ),
      mistake(
        "swinging-torso",
        "You swing your legs or pull your knees up to get over the bar.",
        "Pause in the hang until you are still, and keep your legs together and quiet.",
      ),
      mistake(
        "shoulder-discomfort-underhand",
        "The underhand grip feels uncomfortable in your shoulders, wrists or elbows.",
        "Try an overhand or palms-facing grip at shoulder width. In a motion-analysis study, palms-toward-you and wide-grip pull-ups showed shoulder and shoulder-blade movement patterns that the authors link to a higher risk of sub-acromial impingement (pinching at the top of the shoulder), compared with a standard front pull-up. A review of EMG studies found pull-up grip variations gave broadly similar lat activation.",
        ["prinold-2016-pullup-scapula-kinematics", "difonza-2026-latissimus-emg-review"],
      ),
    ],
  }),

  tutorial("assisted-pull-up", {
    setup: [
      "Select the assistance weight. On this machine a heavier setting gives more help, so it makes the exercise easier.",
      "Step up on the foot pegs and grip the upper handles overhand, about shoulder width apart.",
      "Place one knee and then the other on the knee pad (or step onto the platform on a standing model) and keep hold of the handles as the pad takes your weight.",
      "Lower yourself until your arms are straight, with your trunk upright and your midsection tight.",
    ],
    execution: [
      "Draw your shoulders down, then pull your elbows down toward your ribs.",
      "Keep pulling until your chin is above the level of the handles.",
      "Lower yourself under control until your arms are straight, without letting the weight stack touch down.",
      "After the last rep, pull yourself to the top, step one foot at a time back onto the pegs, and let the pad rise slowly.",
    ],
    cues: [
      cue(
        "grip-width",
        "setup",
        "Use the handles that put your hands about shoulder width apart, in whichever grip is most comfortable. In unassisted pull-ups, peak and average muscle activation over a full rep were similar across underhand, overhand, neutral and rope grips.",
        ["dickie-2017-pullup-variations-emg"],
      ),
      cue("full-arm-extension", "bottom", "Lower until your elbows are straight on every rep."),
      cue("shoulders-down", "concentric", "Begin the pull by drawing your shoulders down away from your ears before your elbows bend."),
      cue("chin-over-bar", "top", "Finish each rep with your chin above the level of your hands."),
      cue("straight-body-line", "concentric", "Keep your trunk upright and your hips over your knees. Do not push your hips back or bounce on the pad."),
      cue("controlled-lowering", "eccentric", "Lower at a steady speed. The pad should not drop you to the bottom."),
    ],
    commonMistakes: [
      mistake(
        "bouncing-at-bottom",
        "You drop quickly and use the rebound of the pad to start the next rep.",
        "Pause for a moment with straight arms before each pull.",
      ),
      mistake(
        "partial-range",
        "You stop with bent elbows at the bottom or with your chin below your hands at the top.",
        "Add a little more assistance so you can complete the full range, then reduce it over time.",
      ),
      mistake(
        "too-much-assistance",
        "The machine lifts you and the last reps of the set feel as easy as the first.",
        "Reduce the assistance one step at a time until the set is challenging while still reaching full range.",
      ),
    ],
  }),

  tutorial("straight-arm-pulldown", {
    setup: [
      "Set the pulley to its highest position and attach a straight bar or rope.",
      "Grip the attachment overhand at about shoulder width and step back until the weight lifts off the stack with your arms reaching up and forward.",
      "Stand with feet hip width apart and knees slightly bent, and lean forward a little from the hips with your back flat.",
      "Set a slight bend in your elbows and tighten your midsection.",
    ],
    execution: [
      "Keeping the same elbow bend, sweep your hands down in an arc toward your thighs.",
      "Stop when the bar reaches your thighs, or when your hands pass your hips with a rope.",
      "Pause briefly, then let your arms rise under control along the same arc until they are just above shoulder height or as far as the cable allows.",
      "Breathe out as you pull down and in as you return.",
    ],
    cues: [
      cue("elbows-fixed", "concentric", "Keep a slight, unchanging bend in your elbows. All of the movement should come from your shoulders."),
      cue("torso-still", "concentric", "Hold the same slight forward lean throughout. Your trunk should not bob up and down with the bar."),
      cue("shoulders-down", "concentric", "Keep your shoulders away from your ears as your arms come down."),
      cue("full-range-of-motion", "top", "Bring the bar all the way to your thighs on each rep."),
      cue("controlled-lowering", "eccentric", "Let your arms rise slowly until they are overhead, without the stack touching down."),
    ],
    commonMistakes: [
      mistake(
        "elbows-bending",
        "Your elbows bend as the bar comes down and straighten at the bottom, so the rep looks like a triceps pushdown.",
        "Lower the weight, set a slight elbow bend before the first rep, and keep it identical throughout.",
      ),
      mistake(
        "swinging-torso",
        "You dip your chest and use your bodyweight to push the bar down.",
        "Stand a little farther from the machine, brace your midsection, and keep your trunk at one angle.",
      ),
      mistake(
        "shrugging",
        "Your shoulders rise toward your ears as your arms go up and stay there on the next pull.",
        "Set your shoulders down before each rep and use a lighter load.",
      ),
    ],
  }),

  tutorial("dumbbell-pullover", {
    setup: [
      "Check that the dumbbell's plates or heads are secure, since it will pass over your face.",
      "Lie on your back along a flat bench with your head supported at the end and your feet flat on the floor.",
      "Hold one dumbbell with both hands, palms cupped under the inside of the upper plate or head, and press it up over your chest.",
      "Set a slight bend in your elbows, keep your ribs down, and tighten your midsection.",
    ],
    execution: [
      "Lower the dumbbell in an arc back over your head, keeping the same elbow bend.",
      "Stop when your upper arms are about in line with your ears, or earlier if your shoulders feel tight or your ribs start to lift.",
      "Pull the dumbbell back along the same arc until it is over your chest.",
      "Breathe in as you lower and out as you return.",
    ],
    cues: [
      cue("elbows-fixed", "eccentric", "Keep the same slight elbow bend from start to finish, so the movement comes from your shoulders."),
      cue(
        "comfortable-depth",
        "bottom",
        "Lower only as far as your shoulders allow without discomfort, to about where your upper arms line up with your ears. A meta-analysis of 12 studies (not specific to the pullover) found that training at longer versus shorter average muscle lengths produced similar muscle growth, with only trivial differences.",
        ["varovic-2025-muscle-length-regional-hypertrophy"],
      ),
      cue("no-lumbar-hyperextension", "bottom", "Keep your ribs down and your lower back in the same position on the bench as the dumbbell goes back."),
      cue(
        "finish-over-chest",
        "top",
        "Finish each rep with the dumbbell above your chest, arms close to vertical. Expect to feel your chest as well as your lats: in an EMG study of the barbell pullover (not the dumbbell version), chest (pectoralis major) EMG was higher than lat EMG.",
        ["marchetti-2011-barbell-pullover-pec-lat-emg"],
      ),
      cue("controlled-lowering", "eccentric", "Lower the dumbbell slowly and stay in control of it the whole time it is behind your head."),
    ],
    commonMistakes: [
      mistake(
        "elbows-bending",
        "Your elbows bend more as the dumbbell goes back and straighten on the way up, like a triceps extension.",
        "Use a lighter dumbbell and lock in a slight elbow bend before you start.",
      ),
      mistake(
        "excess-lumbar-arch",
        "Your ribs flare and your lower back arches off the bench at the bottom.",
        "Stop the descent at the point where your ribs start to lift, and keep your feet planted and your midsection tight.",
      ),
      mistake(
        "elbows-flaring",
        "Your elbows spread wide apart as the dumbbell goes behind your head.",
        "Keep your elbows pointing forward and about shoulder width apart throughout.",
      ),
    ],
  }),

  tutorial("seated-cable-row", {
    setup: [
      "Attach a close-grip (V) handle or a bar to the low pulley and select your weight.",
      "Sit on the bench and place your feet on the footplates with your knees slightly bent.",
      "Reach forward by bending at the hips, take the handle, and sit back until your torso is upright and your arms are straight with the weight off the stack.",
      "Lift your chest and tighten your midsection. Keep the slight knee bend.",
    ],
    execution: [
      "Pull the handle toward your lower ribs or upper stomach, driving your elbows back close to your sides.",
      "Finish with your elbows just behind your torso and your shoulder blades drawn back.",
      "Pause briefly, then let your arms straighten under control, allowing your shoulder blades to move forward while your torso stays upright.",
      "Breathe out as you pull and in as you return. After the last rep, bend at the hips to set the weight down.",
    ],
    cues: [
      cue("torso-still", "concentric", "Keep your torso close to upright for the whole set. A small amount of movement is fine, but you should not rock back and forth to move the weight."),
      cue(
        "shoulder-blades-set",
        "top",
        "Finish each rep with your shoulder blades drawn back and your chest tall. This is a coaching convention more than a proven requirement: in one EMG study, mid-trapezius and rhomboid EMG was highest in the seated row compared with pulldowns, and deliberately retracting the shoulder blades in the seated row did not change it.",
        ["lehman-2004-row-scapular-retraction-emg"],
      ),
      cue("elbow-angle", "concentric", "Keep your elbows close to your sides with a close-grip handle, and bring the handle to your lower ribs."),
      cue("neutral-spine", "eccentric", "Hold your chest up and your lower back in the same shape as your arms reach forward. Let the reach come from your shoulders."),
      cue("full-arm-extension", "bottom", "Let your arms straighten fully between reps with the weight still off the stack."),
      cue("shoulders-down", "concentric", "Keep your shoulders away from your ears as you pull."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "You lean far forward on the return and throw your torso back to start each rep.",
        "Lower the weight and keep your torso near upright. Think of your trunk as fixed and your arms as the only moving parts.",
      ),
      mistake(
        "lower-back-rounding",
        "Your lower back slumps and your chest drops as the handle goes forward.",
        "Sit tall, bend your knees a little more, and stop the reach when your arms are straight.",
      ),
      mistake(
        "shrugging",
        "Your shoulders hunch up toward your ears as the handle reaches your body.",
        "Pull toward your lower ribs instead of your chest, and use a load you can finish with your shoulders down.",
      ),
      mistake(
        "partial-range",
        "The handle stops well short of your torso, or your elbows never straighten.",
        "Choose a load that lets the handle touch or nearly touch your body on every rep and return to straight arms.",
      ),
    ],
  }),

  tutorial("machine-seated-row", {
    setup: [
      "Adjust the seat so that the chest pad sits against your breastbone and the handles are at about lower-chest height.",
      "Adjust the chest pad forward or back so that you can just reach the handles with straight arms while your chest stays on the pad.",
      "Select your weight, place your feet flat on the floor or footrests, and take the handles.",
      "Sit tall with your chest against the pad and your arms straight, with the weight lifted just off the stack.",
    ],
    execution: [
      "Pull the handles toward your torso, driving your elbows straight back.",
      "Finish with your elbows just behind your torso and your shoulder blades drawn back, chest still on the pad.",
      "Pause briefly, then let your arms straighten under control.",
      "Breathe out as you pull and in as you return.",
    ],
    cues: [
      cue(
        "pad-alignment",
        "setup",
        "Keep your chest in contact with the pad from the first rep to the last. One reason to choose this machine is lower demand on the lower-back muscles: in an EMG study, a free-weight bent-over row gave higher erector spinae (lower-back muscle) EMG than a machine row.",
        ["saeterbakken-2015-row-variations-trunk-emg"],
      ),
      cue("seat-height", "setup", "Set the seat so the handles line up with your lower chest and your forearms stay in line with the direction of pull."),
      cue("shoulder-blades-set", "top", "Finish each rep with your shoulder blades drawn back and your elbows just behind your torso."),
      cue("shoulders-down", "concentric", "Keep your shoulders away from your ears as you pull."),
      cue("full-arm-extension", "bottom", "Let your arms straighten fully between reps without the weight stack touching down."),
      cue("controlled-lowering", "eccentric", "Return the handles at a steady speed instead of letting the weight pull your arms forward."),
    ],
    commonMistakes: [
      mistake(
        "chest-leaving-pad",
        "Your chest comes off the pad and you lean back to finish each rep.",
        "Lower the weight and keep light pressure on the pad throughout. If you cannot reach the handles, move the pad instead of leaning.",
      ),
      mistake(
        "shrugging",
        "Your shoulders rise toward your ears as you pull.",
        "Check the seat height so the handles are at lower-chest level, and think about pulling your elbows back and down.",
      ),
      mistake(
        "partial-range",
        "The pad is set so far back that your arms cannot straighten, or you stop the pull early.",
        "Reset the chest pad so the weight is just off the stack with straight arms, then pull until your elbows pass your torso.",
      ),
    ],
  }),

  tutorial("plate-loaded-row", {
    setup: [
      "Load the same weight on both sides and push the plates fully onto the pegs.",
      "Adjust the seat so that the chest pad sits against your breastbone and the handles are at about lower-chest height.",
      "Sit with your chest on the pad and feet flat on the floor or footrests, then reach forward and take the handles. On some machines you need to stand slightly to reach them.",
      "Start with your arms straight and the weight lifted off its rest.",
    ],
    execution: [
      "Pull the handles back, driving your elbows past your sides.",
      "Finish with your elbows just behind your torso and your shoulder blades drawn back, chest still on the pad.",
      "Pause briefly, then let your arms straighten under control.",
      "Breathe out as you pull and in as you return. Lower the weight gently onto its rest after the last rep.",
    ],
    cues: [
      cue(
        "pad-alignment",
        "setup",
        "Keep your chest against the pad for the whole set. In an EMG study, a machine row gave lower erector spinae (lower-back muscle) EMG than a free-weight bent-over row.",
        ["saeterbakken-2015-row-variations-trunk-emg"],
      ),
      cue("seat-height", "setup", "Set the seat so the handles line up with your lower chest when your arms are straight."),
      cue("shoulder-blades-set", "top", "Finish each rep with your shoulder blades drawn back and your elbows just behind your torso."),
      cue("even-arms", "concentric", "On machines with independent arms, pull both handles at the same speed so they finish level."),
      cue("full-arm-extension", "bottom", "Let your arms straighten fully between reps without the plates crashing onto the rest."),
      cue("controlled-lowering", "eccentric", "Return the handles at a steady speed."),
    ],
    commonMistakes: [
      mistake(
        "chest-leaving-pad",
        "You push away from the pad and lean back to move the weight.",
        "Take a plate off and keep your breastbone on the pad from start to finish.",
      ),
      mistake(
        "twisting-torso",
        "Your trunk twists from side to side, or one handle finishes ahead of the other.",
        "Slow down and watch that both hands arrive together. If one side is clearly weaker, row one arm at a time with the same load and reps. Expect more trunk work that way: in a study of rows, one-arm rows gave higher external oblique (side abdominal) EMG than two-arm rows.",
        ["saeterbakken-2015-row-variations-trunk-emg"],
      ),
      mistake(
        "partial-range",
        "You pull only through the middle of the range.",
        "Use a load that lets your elbows pass your torso and your arms straighten on every rep.",
      ),
    ],
  }),

  tutorial("standing-cable-row", {
    setup: [
      "Set the pulley at about lower-chest to waist height and attach a close-grip handle, rope or bar.",
      "Take the handle with both hands and step back until the weight lifts off the stack with your arms straight.",
      "Stand with feet hip to shoulder width apart, or one foot in front of the other, with your knees slightly bent.",
      "Sit your hips back a little so you can counterbalance the weight, lift your chest, and tighten your midsection.",
    ],
    execution: [
      "Pull the handle toward your lower ribs, driving your elbows back close to your sides.",
      "Finish with your elbows just behind your torso and your shoulder blades drawn back.",
      "Pause briefly, then let your arms straighten under control.",
      "Breathe out as you pull and in as you return. Keep your stance and trunk still throughout.",
    ],
    cues: [
      cue("brace-trunk", "setup", "Tighten your midsection before the first rep and keep it tight. The cable should not pull your chest forward."),
      cue("torso-still", "concentric", "Hold the same trunk angle for the whole set. Do not lean back to finish the pull."),
      cue("feet-planted", "setup", "Keep both feet flat and your knees slightly bent, with your weight balanced over the middle of your feet."),
      cue("shoulder-blades-set", "top", "Finish each rep with your shoulder blades drawn back and your elbows just behind your torso."),
      cue("full-arm-extension", "bottom", "Let your arms straighten fully between reps while your trunk stays where it is."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "You rock forward as the handle goes out and lean back to pull it in.",
        "Reduce the load, take a staggered stance, and keep your trunk fixed while your arms do the work.",
      ),
      mistake(
        "pulled-off-balance",
        "The weight drags you forward onto your toes.",
        "Bend your knees a little more, sit your hips back, or use a lighter load. This exercise is limited by how much weight you can counterbalance.",
      ),
      mistake(
        "shrugging",
        "Your shoulders rise toward your ears as you pull.",
        "Lower the pulley slightly and pull toward your lower ribs with your shoulders down.",
      ),
    ],
  }),

  tutorial("barbell-bent-over-row", {
    setup: [
      "Stand with the loaded bar over the middle of your feet, feet about hip to shoulder width apart.",
      "Push your hips back and bend your knees slightly to reach the bar. Grip it overhand, a little wider than shoulder width.",
      "Flatten your back, tighten your midsection, and lift the bar to just below your knees, with your torso leaning forward somewhere between parallel to the floor and about halfway up.",
      "Let your arms hang straight down from your shoulders with your neck in line with your spine.",
    ],
    execution: [
      "Pull the bar up toward your lower ribs or upper stomach, driving your elbows up and back.",
      "Touch or nearly touch your torso while your trunk angle stays the same.",
      "Lower the bar under control until your arms are straight.",
      "Breathe out as you pull, or hold your breath through each rep and breathe between reps. Set the bar down by bending at the hips and knees.",
    ],
    cues: [
      cue("hip-hinge-pattern", "setup", "Set your position by pushing your hips back with a slight knee bend, so your torso leans forward from the hips, not from a rounded back."),
      cue("neutral-spine", "concentric", "Keep your back flat from hips to head through every rep: lower back neither rounding nor over-arching."),
      cue(
        "brace-trunk",
        "setup",
        "Tighten your midsection before each rep and keep it tight. This row asks a lot of your trunk: of three rowing exercises compared in one study, the bent-over row gave the largest load on the lower (lumbar) spine, and in another a free-weight bent-over row gave higher erector spinae (lower-back muscle) EMG than a machine row. Neither study measured injuries.",
        ["fenwick-2009-rowing-exercises-spine", "saeterbakken-2015-row-variations-trunk-emg"],
      ),
      cue("torso-still", "concentric", "Hold the same torso angle for the whole set. Your chest should not rise as the bar comes up."),
      cue("bar-close-to-body", "concentric", "Pull the bar in a straight line to your lower ribs or upper stomach, keeping it close to your thighs."),
      cue("full-arm-extension", "bottom", "Let your arms straighten fully at the bottom of each rep."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "Your torso jerks upright with each rep, so the bar moves because your hips do.",
        "Take weight off and keep your torso angle fixed. If you want a stricter version, rest the bar on the floor between reps.",
      ),
      mistake(
        "lower-back-rounding",
        "Your lower back rounds as the set goes on.",
        "Reset your hip hinge, tighten your midsection, and end the set when you can no longer hold your back position. A chest-supported or machine row lets you keep training your back when your trunk position is the limit.",
      ),
      mistake(
        "partial-range",
        "The bar stops well short of your torso.",
        "Use a load you can touch to your lower ribs with a brief pause.",
      ),
      mistake(
        "grip-failing-first",
        "Your grip gives out before your back feels worked.",
        "Lifting straps are an option. In deadlift sets at 80% of one-rep max, straps reduced grip fatigue and increased perceived grip security compared with no straps. The sources used here do not cover straps in rows.",
        ["jukic-2021-lifting-straps-deadlift"],
      ),
    ],
  }),

  tutorial("t-bar-row", {
    setup: [
      "Load plates onto the free end of the bar and secure them with a collar. Smaller plates allow a longer range before they touch your chest.",
      "Stand astride the bar on the footplates (or on the floor either side of it) with feet about shoulder width apart.",
      "Push your hips back, bend your knees slightly, and take the handles. On a chest-supported station, lean your chest on the pad instead.",
      "Flatten your back, tighten your midsection, and lift the bar off its rest so your arms hang straight.",
    ],
    execution: [
      "Pull the handles toward your lower chest or upper stomach, driving your elbows up and back.",
      "Finish when the plates reach your torso or your elbows pass your sides, with your trunk angle unchanged.",
      "Lower the bar under control until your arms are straight.",
      "Breathe out as you pull. After the last rep, bend your hips and knees to set the bar down.",
    ],
    cues: [
      cue("hip-hinge-pattern", "setup", "Lean forward by pushing your hips back with a slight knee bend, with your weight over the middle of your feet."),
      cue("neutral-spine", "concentric", "Keep your back flat from hips to head through every rep: lower back neither rounding nor over-arching."),
      cue(
        "brace-trunk",
        "setup",
        "On a free-standing T-bar, tighten your midsection before each rep and keep it tight. The closest studied lift is the barbell bent-over row, which in one study gave the largest load on the lower (lumbar) spine of three rowing exercises compared. The T-bar row itself was not tested.",
        ["fenwick-2009-rowing-exercises-spine"],
      ),
      cue("torso-still", "concentric", "Hold the same torso angle for the whole set. Your chest should not rise as the bar comes up."),
      cue("full-range-of-motion", "top", "Pull until the plates reach your torso or your elbows pass your sides, and return to straight arms."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "You stand up with each rep and heave the bar with your hips and legs.",
        "Reduce the load and keep your torso angle fixed from the first rep to the last.",
      ),
      mistake(
        "lower-back-rounding",
        "Your lower back rounds as you reach down or as the set goes on.",
        "Bend your knees a little more, reset your hip hinge, and end the set when you can no longer hold your back position.",
      ),
      mistake(
        "partial-range",
        "Large plates hit your chest early, or the bar only moves a short distance.",
        "Load the bar with smaller-diameter plates and use a weight you can pull to your torso.",
      ),
    ],
  }),

  tutorial("dumbbell-row", {
    setup: [
      "Place one dumbbell (or kettlebell) on the floor beside a sturdy support such as a bench or rack.",
      "Stand in a staggered stance, push your hips back, and put your free hand on the support. If you have nothing to lean on, rest your free hand on your front thigh.",
      "Flatten your back so your torso is between parallel to the floor and about halfway up, with shoulders and hips square to the floor.",
      "Pick up the weight with the other hand and let that arm hang straight down from your shoulder.",
    ],
    execution: [
      "Pull the weight up toward your hip, driving your elbow up and back close to your side.",
      "Finish with your elbow just above the level of your back, without rotating your trunk.",
      "Lower the weight under control until your arm is straight and your shoulder blade has moved forward.",
      "Complete all reps on one side, then switch.",
    ],
    cues: [
      cue("neutral-spine", "setup", "Keep your back flat from hips to head, with your neck in line with your spine."),
      cue(
        "torso-still",
        "concentric",
        "Keep your shoulders and hips square to the floor as you pull. Resisting the twist is part of the exercise: in an EMG study, one-arm rows gave higher external oblique (side abdominal) EMG than two-arm rows.",
        ["saeterbakken-2015-row-variations-trunk-emg"],
      ),
      cue("elbow-to-hip", "concentric", "Pull your elbow toward your hip in a slight arc, keeping it close to your side."),
      cue("full-arm-extension", "bottom", "Let your arm straighten fully and your shoulder blade move forward at the bottom, without your trunk dropping."),
      cue("controlled-lowering", "eccentric", "Lower the weight at a steady speed. Do not let it drop."),
    ],
    commonMistakes: [
      mistake(
        "twisting-torso",
        "Your chest opens toward the ceiling to get the weight up.",
        "Use a lighter weight and stop the pull when your elbow reaches just above your back. Imagine balancing a glass of water between your shoulder blades.",
      ),
      mistake(
        "jerking-the-weight",
        "You jerk the weight up with your legs and hips.",
        "Pause for a moment at the bottom of each rep and start the pull smoothly.",
      ),
      mistake(
        "lower-back-rounding",
        "Your back rounds and your head drops as you tire.",
        "Push your hips back, press your free hand firmly into the support, and reset a flat back before the next rep.",
      ),
      mistake(
        "shrugging",
        "The weight travels straight up toward your armpit with your shoulder hiked.",
        "Aim the weight at your hip and keep your shoulder away from your ear.",
      ),
    ],
  }),

  tutorial("chest-supported-dumbbell-row", {
    setup: [
      "Set an adjustable bench to a low incline, steep enough that the dumbbells will not touch the floor when your arms hang straight.",
      "Place a dumbbell on each side of the bench near its head.",
      "Lie face down with your chest on the top of the pad and your head clear of the end. Plant your toes on the floor, or kneel on the seat if that is more stable.",
      "Pick up the dumbbells and let your arms hang straight down, palms facing each other.",
    ],
    execution: [
      "Pull both dumbbells up, driving your elbows up and back.",
      "Finish with your elbows just above the level of your back and your shoulder blades drawn together, chest still on the pad.",
      "Pause briefly, then lower the dumbbells under control until your arms are straight.",
      "Breathe out as you pull and in as you lower.",
    ],
    cues: [
      cue("pad-alignment", "setup", "Keep your chest and stomach in contact with the bench for the whole set."),
      cue("elbow-angle", "concentric", "Keep your elbows at a moderate angle from your sides, about halfway between tucked and straight out, and pull them up and back."),
      cue("shoulder-blades-set", "top", "Finish each rep with your shoulder blades drawn together and a brief pause."),
      cue("head-neutral", "concentric", "Keep your neck in line with your spine. Do not crane your chin up as you pull."),
      cue("full-arm-extension", "bottom", "Let your arms hang fully straight at the bottom of every rep."),
    ],
    commonMistakes: [
      mistake(
        "chest-leaving-pad",
        "Your chest lifts off the bench and your lower back arches to finish each rep.",
        "Use lighter dumbbells and keep your breastbone pressed into the pad.",
      ),
      mistake(
        "shrugging",
        "Your shoulders hunch toward your ears as the dumbbells come up.",
        "Think about pulling your elbows toward your hips, and keep your neck long.",
      ),
      mistake(
        "partial-range",
        "The dumbbells hit the floor or the bench frame before your arms are straight, or the pull stops short.",
        "Raise the bench one notch or move up the pad, and use a weight you can pause with at the top.",
      ),
    ],
  }),

  tutorial("inverted-row", {
    setup: [
      "Set a bar in a rack or Smith machine at about waist height and make sure it is locked or held securely in the hooks, or set suspension trainer or ring handles at about the same height. A higher bar or handles makes the exercise easier.",
      "Sit under the bar or handles and grip at shoulder width or slightly wider. On a bar, use an overhand or underhand grip.",
      "Walk your feet forward and straighten your legs so you hang underneath with your arms straight and your heels on the floor. Bend your knees and plant your feet to make it easier.",
      "Lift your hips so your body forms a straight line from ankles to shoulders, and tighten your glutes and midsection.",
    ],
    execution: [
      "Pull your chest up toward the bar or handles, driving your elbows back.",
      "Finish with your chest touching or nearly touching the bar, or with your hands beside your ribs on handles, body still in a straight line.",
      "Lower yourself under control until your arms are straight.",
      "Breathe out as you pull and in as you lower.",
    ],
    cues: [
      cue(
        "straight-body-line",
        "concentric",
        "Hold a straight line from ankles to shoulders through the whole rep. Done this way the inverted row is a strong back exercise: in an EMG study of bodyweight inverted rows, the biceps, lats, lower trapezius and rear shoulder muscles all reached very high EMG (over 61% of maximum voluntary contraction) with either grip.",
        ["youdas-2016-inverted-row-grip-emg"],
      ),
      cue("chest-to-bar", "top", "Pull until your chest reaches the bar or your hands are level with your ribs."),
      cue("shoulder-blades-set", "top", "Finish with your shoulder blades drawn back, not with your shoulders rolled forward."),
      cue("full-arm-extension", "bottom", "Lower until your elbows are straight on every rep while your hips stay lifted."),
      cue(
        "feet-planted",
        "setup",
        "Keep both feet on the floor and change difficulty with bar height or by bending your knees. In the same EMG study, lifting one leg did not change muscle activation.",
        ["youdas-2016-inverted-row-grip-emg"],
      ),
      cue("head-neutral", "concentric", "Keep your neck in line with your spine. Lead with your chest, not your chin."),
    ],
    commonMistakes: [
      mistake(
        "hips-sagging",
        "Your hips drop toward the floor so your body bends at the waist.",
        "Squeeze your glutes and tighten your midsection before each rep. If your hips still drop, raise the bar or bend your knees.",
      ),
      mistake(
        "partial-range",
        "Your chest stops well short of the bar.",
        "Raise the bar or handles until you can touch your chest to the bar on every rep. Of three rows compared in one study, the inverted row gave the highest lat and upper-back activation with the lowest load on the lower (lumbar) spine. The sources used here do not cover different bar heights.",
        ["fenwick-2009-rowing-exercises-spine"],
      ),
      mistake(
        "chin-reaching",
        "You poke your chin toward the bar while your chest stays low.",
        "Keep your chin tucked slightly and judge the rep by where your chest finishes.",
      ),
      mistake(
        "shrugging",
        "Your shoulders hunch toward your ears at the top.",
        "Pull toward your lower chest and keep your shoulders away from your ears.",
      ),
    ],
  }),

  tutorial("band-row", {
    setup: [
      "Check the band for nicks or tears, then anchor it securely at about chest to waist height: around a rack upright or with a door anchor in a closed, latched door. For a seated version, loop it around the middle of both feet with your legs out in front.",
      "Hold one end or handle in each hand, palms facing each other.",
      "Step or sit back until the band is lightly stretched with your arms straight.",
      "Stand with knees slightly bent (or sit tall), lift your chest, and tighten your midsection.",
    ],
    execution: [
      "Pull your hands toward your lower ribs, driving your elbows back close to your sides.",
      "Finish with your elbows just behind your torso and your shoulder blades drawn back. The band is hardest here, so hold for a moment.",
      "Let your arms straighten slowly, resisting the band.",
      "Breathe out as you pull and in as you return.",
    ],
    cues: [
      cue("band-tension", "setup", "Set up far enough from the anchor that the band is still lightly stretched when your arms are straight."),
      cue("torso-still", "concentric", "Keep your trunk upright and still. Do not lean back to finish the pull."),
      cue("shoulder-blades-set", "top", "Finish each rep with your shoulder blades drawn back and a brief hold."),
      cue("full-range-of-motion", "top", "Pull until your hands reach your ribs on every rep, even as the band gets harder near the end."),
      cue("controlled-lowering", "eccentric", "Return slowly. The band should not snap your arms forward."),
    ],
    commonMistakes: [
      mistake(
        "partial-range",
        "Your hands stop well in front of your body because the band is too strong at the end.",
        "Use a lighter band or stand closer to the anchor so your elbows can pass your torso.",
      ),
      mistake(
        "slack-band",
        "The band goes slack before your arms are straight.",
        "Step farther from the anchor so there is tension through the whole rep.",
      ),
      mistake(
        "swinging-torso",
        "You lean back and use your bodyweight to stretch the band.",
        "Take a staggered stance, tighten your midsection, and keep your trunk fixed while your arms move.",
      ),
      mistake(
        "shrugging",
        "Your shoulders rise toward your ears as you pull.",
        "Pull toward your lower ribs and keep your shoulders down.",
      ),
    ],
  }),
];
