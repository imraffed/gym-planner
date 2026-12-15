/**
 * Knee-dominant lower body tutorials: squats, lunges, knee extension and calf raises.
 * Written to ../research/WRITER-BRIEF.md. Evidence statements say no more than the cited
 * source's `supports` sentence; everything else is a coaching cue with no citation.
 */
import { cue, mistake, tutorial, type TutorialText } from "./helpers";

export const KNEE_TUTORIALS: TutorialText[] = [
  tutorial("barbell-front-squat", {
    setup: [
      "Set the bar in the rack at about upper-chest height and set the safety pins or arms just below the lowest point the bar will reach.",
      "Step in close and rest the bar on the front of your shoulders, against the base of your throat without pressing on it. Hold it with your fingertips under the bar just outside your shoulders, or with arms crossed and hands on top of the bar.",
      "Lift your elbows until your upper arms are close to level with the floor, then stand up to lift the bar off the hooks.",
      "Take short steps back and place your feet about shoulder width apart with your toes turned out a little.",
      "Take a breath in and tighten your midsection before each rep.",
    ],
    execution: [
      "Bend your knees and hips together and sit straight down between your feet, keeping your elbows up and your chest tall.",
      "Go as deep as you can while your heels stay down and the bar stays on your shoulders.",
      "Push the floor away and lead with your elbows and chest as you stand up.",
      "Finish standing tall with hips and knees straight, breathe, and reset before the next rep.",
      "After the last rep, walk forward until the bar touches the rack uprights, then lower it onto the hooks.",
    ],
    cues: [
      cue(
        "elbows-high",
        "bottom",
        "Keep your elbows up and pointing forward for the whole rep so the bar stays resting on your shoulders rather than in your hands.",
      ),
      cue(
        "torso-upright",
        "eccentric",
        "Stay as upright as you can and let your knees travel forward. In barbell squats, a more forward shin angle increased the knee extensor (front-thigh) moment and a more forward trunk lean decreased it. In a comparison with back squats, front squats produced similar muscle activity with lower knee compressive forces and knee extensor moments.",
        ["straub-2021-trunk-shank-inclination-knee-moment", "gullett-2009-front-vs-back-squat"],
      ),
      cue(
        "squat-depth",
        "bottom",
        "Squat as deep as you can control with your elbows still up. A large literature review concluded that deep squats do not raise injury risk to the passive tissues of the knee compared with half or quarter squats when technique is learned accurately and load is built up progressively, and in one study a period of full or half squat training did not consistently change knee ligament stability compared with people who did not squat.",
        ["hartmann-2013-squat-depth-knee-spine-load", "chandler-1989-squat-knee-stability"],
      ),
      cue(
        "knees-track-toes",
        "eccentric",
        "Keep each knee pointing the same way as the toes of that foot, on the way down and on the way up.",
      ),
      cue("heels-down", "bottom", "Keep your heels and the balls of your feet pressed into the floor through the whole rep."),
      cue(
        "bar-over-midfoot",
        "concentric",
        "Seen from the side, the bar should stay over the middle of your foot from the top of the rep to the bottom and back.",
      ),
    ],
    commonMistakes: [
      mistake(
        "elbows-dropping",
        "Your elbows drop as you come out of the bottom and the bar rolls forward off your shoulders.",
        "Lower the load and think about driving your elbows up first as you start to stand. If your wrists stop you getting the elbows up, loosen your grip to two or three fingertips under the bar or use the crossed-arm grip.",
      ),
      mistake(
        "upper-back-rounding",
        "Your upper back rounds and your chest folds toward your knees under the bar.",
        "Use a load you can hold tall for every rep, lift your chest before you start each descent, and end the set when you can no longer keep the position.",
      ),
      mistake(
        "partial-range",
        "Cutting the squat high so you can use more weight.",
        "Pick a load that lets you reach the same depth on every rep. Muscle activity alone is not a reason to choose one version over another: at a matched level of effort, EMG amplitude of the glutes, hamstrings and outer front thigh did not differ between front, full and parallel squats.",
        ["contreras-2016-parallel-full-front-squat-emg"],
      ),
    ],
  }),

  tutorial("smith-machine-squat", {
    setup: [
      "Set the bar at about mid-chest height and set the machine's safety stops just below the lowest point the bar will reach.",
      "Step under the bar so it rests across your upper back, on muscle rather than on your neck, and grip it evenly a little wider than your shoulders.",
      "Place your feet about shoulder width apart, under the bar or slightly in front of it, so that you can squat down with your whole foot flat and your back steady against the bar's fixed path.",
      "Stand up to lift the bar and rotate it to release the hooks. Take a breath in and tighten your midsection.",
    ],
    execution: [
      "Bend your knees and hips and lower yourself under control along the bar's track.",
      "Go as deep as you can while keeping your heels down and your trunk position steady.",
      "Push through your whole foot and stand up until your hips and knees are straight.",
      "After the last rep, stand tall and rotate the bar to set the hooks back on the pegs before you let go.",
    ],
    cues: [
      cue(
        "foot-position",
        "setup",
        "Set your feet where you can reach depth with your heels down and your lower back holding its shape. The bar cannot move forward or back for you, so adjust your feet rather than your trunk.",
      ),
      cue(
        "squat-depth",
        "bottom",
        "Lower until your thighs are at least level with the floor if you can hold your trunk position, and reach the same depth on every rep.",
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
        "controlled-lowering",
        "eccentric",
        "Lower at a speed you could stop at any point. In one EMG comparison at a matched heavy load, calf, hamstring and inner front-thigh muscle activity was higher in the free-weight squat than in the Smith machine squat. That is a muscle-activity finding, not a measure of muscle growth.",
        ["schwanbeck-2009-free-weight-vs-smith-squat-emg"],
      ),
    ],
    commonMistakes: [
      mistake(
        "heels-lifting",
        "Your heels come off the floor near the bottom.",
        "Move your feet a little further forward or a little wider and stop the descent where your heels stay down.",
      ),
      mistake(
        "lower-back-rounding",
        "With your feet far in front of the bar, your pelvis tucks under and your lower back rounds at the bottom.",
        "Bring your feet back toward the bar and stop the descent at the depth where your trunk shape stays the same.",
      ),
      mistake(
        "safety-stops-not-set",
        "Squatting without the safety stops set, or without fully hooking the bar at the end of the set.",
        "Before loading, set the stops just below your bottom position and practice rotating the bar onto the hooks with the empty bar.",
      ),
    ],
  }),

  tutorial("leg-press", {
    setup: [
      "Adjust the seat or back pad so that, with your feet on the platform, your hips and lower back rest flat against the pad and your knees can bend deeply without your hips lifting.",
      "Place your feet about shoulder width apart in the middle of the platform with your whole foot on it and your toes turned out a little.",
      "Set the safety stops if the machine has adjustable ones, then press the platform up and release the safety handles.",
      "Hold the handles beside the seat and keep your head against the pad.",
    ],
    execution: [
      "Bend your knees and lower the platform under control, letting your knees travel toward your shoulders in line with your toes.",
      "Stop at the deepest point where your hips and lower back are still flat against the pad.",
      "Push through your whole foot and straighten your legs smoothly without snapping your knees straight at the top.",
      "After the last rep, press to the top and turn the safety handles back in before relaxing your legs.",
    ],
    cues: [
      cue(
        "hips-on-seat",
        "bottom",
        "Keep your hips and lower back in contact with the pad at the bottom of every rep. That contact sets how deep you go.",
      ),
      cue(
        "foot-position",
        "setup",
        "Choose the foot height and toe angle that let you bend your knees deeply with your heels down. In one study, turning the feet out versus pointing them straight did not change muscle activity or knee forces on the leg press, and high versus low foot placement did not change knee forces. In one EMG study of 14 women at a heavy load, a 'low' leg press variation produced greater front-thigh EMG and a 'high' variation greater glute EMG; that is a single small muscle-activity study, so treat it as a hint only.",
        ["escamilla-2001-squat-leg-press-technique-variations", "dasilva-2008-leg-press-variations-emg"],
      ),
      cue(
        "full-range-of-motion",
        "bottom",
        "Lower the platform as far as you can with your hips still down, on every rep. A meta-analysis found that full range of motion training yields greater strength and lower-limb muscle growth than partial range of motion.",
        ["pallares-2021-range-of-motion"],
      ),
      cue(
        "knees-track-toes",
        "eccentric",
        "Keep each knee pointing the same way as the toes of that foot, on the way down and on the way up.",
      ),
      cue("heels-down", "concentric", "Keep your heels flat on the platform and push through the whole foot, not the toes."),
      cue("controlled-lowering", "eccentric", "Lower the platform slowly enough that you could stop it at any point, then reverse without bouncing."),
    ],
    commonMistakes: [
      mistake(
        "hips-lifting-off-seat",
        "At the bottom your hips roll up off the pad and your lower back rounds.",
        "Stop the descent just before your hips start to lift, or move the seat back one notch if the machine allows.",
      ),
      mistake(
        "partial-range",
        "Loading the machine heavily and moving the platform only a short distance.",
        "Take weight off until you can reach your full depth on every rep, and add load only while that depth stays the same.",
      ),
      mistake(
        "hands-on-knees",
        "Pushing on your knees with your hands to finish the rep.",
        "Keep your hands on the handles and lower the load to one your legs can move on their own.",
      ),
      mistake(
        "heels-lifting",
        "Your heels peel off the platform at the bottom.",
        "Move your feet a little higher on the platform and keep pressure through the heel and the ball of the foot together.",
      ),
    ],
  }),

  tutorial("hack-squat", {
    setup: [
      "Step onto the platform and set your back flat against the back pad with your shoulders snug under the shoulder pads.",
      "Place your feet about shoulder width apart in the middle of the platform, toes turned out a little, whole foot flat.",
      "Check that the safety stop is set below the lowest point of your squat if it is adjustable.",
      "Straighten your legs to take the weight, release the safety handles, and take a breath in.",
    ],
    execution: [
      "Bend your knees and lower the carriage under control, keeping your back and head against the pad.",
      "Go as deep as you can with your heels down and your hips and lower back still against the pad.",
      "Push through your whole foot and stand up smoothly until your legs are straight without snapping your knees.",
      "After the last rep, stand to the top and turn the safety handles back in before stepping off.",
    ],
    cues: [
      cue(
        "back-against-pad",
        "eccentric",
        "Keep your hips, upper back and head in contact with the back pad for the whole rep.",
      ),
      cue(
        "squat-depth",
        "bottom",
        "Lower until your thighs are at least level with the platform if you can, and reach the same depth on every rep. In a barbell squat training study, deep squats produced larger gains in front-thigh muscle size than shallow squats. That study did not use a hack squat machine.",
        ["bloomquist-2013-squat-range-of-motion"],
      ),
      cue(
        "knees-track-toes",
        "eccentric",
        "Keep each knee pointing the same way as the toes of that foot, on the way down and on the way up.",
      ),
      cue("heels-down", "bottom", "Keep your heels flat on the platform at the bottom and push through the whole foot."),
      cue("controlled-lowering", "eccentric", "Lower slowly enough that you could stop at any point, then reverse without bouncing off the bottom."),
    ],
    commonMistakes: [
      mistake(
        "hips-lifting-off-seat",
        "Your hips come away from the pad at the bottom and your lower back rounds.",
        "Stop the descent just before your hips start to move off the pad, or place your feet slightly higher on the platform.",
      ),
      mistake(
        "heels-lifting",
        "Your heels lift as your knees travel forward.",
        "Move your feet a little higher or wider on the platform until your heels stay down at your full depth.",
      ),
      mistake(
        "bouncing-at-bottom",
        "Dropping quickly and rebounding off the bottom stop or off your calves.",
        "Take weight off and count a slow descent, with a brief stop at the bottom before you push.",
      ),
      mistake(
        "partial-range",
        "Using more plates than you can lower to full depth.",
        "Reduce the load until every rep reaches the same depth. A meta-analysis found that full range of motion training yields greater strength and lower-limb muscle growth than partial range of motion.",
        ["pallares-2021-range-of-motion"],
      ),
    ],
  }),

  tutorial("pendulum-squat", {
    setup: [
      "Step onto the platform and set your shoulders under the shoulder pads with your back flat against the back pad.",
      "Place your feet about shoulder width apart on the platform with your toes turned out a little. Start in the middle of the platform and adjust until you can squat deep with your heels down.",
      "Check that the range-limit stop is set below your lowest position if the machine has one.",
      "Straighten your legs to take the weight and move the safety lever out of the way.",
    ],
    execution: [
      "Bend your knees and lower yourself under control, letting the pad carry your trunk along the machine's arc.",
      "Go as deep as you can with your heels down and your hips against the pad.",
      "Push through your whole foot and stand up smoothly until your legs are straight.",
      "After the last rep, stand to the top and put the safety lever back before stepping out.",
    ],
    cues: [
      cue(
        "back-against-pad",
        "eccentric",
        "Keep your hips, upper back and head in contact with the pad for the whole rep.",
      ),
      cue(
        "squat-depth",
        "bottom",
        "Lower until your thighs are at least level with the platform if you can, and reach the same depth on every rep.",
      ),
      cue(
        "knees-track-toes",
        "eccentric",
        "Keep each knee pointing the same way as the toes of that foot, on the way down and on the way up.",
      ),
      cue("heels-down", "bottom", "Keep your heels flat on the platform at the bottom and push through the whole foot."),
      cue("controlled-lowering", "eccentric", "Lower slowly enough that you could stop at any point, then reverse without bouncing."),
    ],
    commonMistakes: [
      mistake(
        "heels-lifting",
        "Your heels lift off the platform at the bottom.",
        "Move your feet a little higher on the platform, or stop the descent where your heels stay down.",
      ),
      mistake(
        "hips-lifting-off-seat",
        "Your hips come away from the pad and your lower back rounds at the bottom.",
        "Stop just before your hips start to move off the pad and keep that as your depth until you can go lower in the same position.",
      ),
      mistake(
        "partial-range",
        "Adding plates and shortening the rep.",
        "Reduce the load until every rep reaches the same depth, and add weight only while the depth holds.",
      ),
    ],
  }),

  tutorial("belt-squat", {
    setup: [
      "Fasten the belt so it sits on your hips, below your waist, with the attachment point in front of you.",
      "Stand on the platform with your feet about shoulder width apart, one on each side of the gap, toes turned out a little.",
      "Clip the belt to the machine's lever arm or cable, stand up tall to take the weight, and release the safety handle.",
      "Rest your hands lightly on the handles for balance and take a breath in.",
    ],
    execution: [
      "Bend your knees and hips together and sit down between your feet under control.",
      "Go as deep as you can with your heels down and your trunk position steady.",
      "Push the platform away and stand up until your hips and knees are straight.",
      "After the last rep, stand tall and put the safety handle back before you unclip the belt.",
    ],
    cues: [
      cue(
        "belt-on-hips",
        "setup",
        "Wear the belt across your hips and upper glutes, not around your waist, and keep it there for the whole set.",
      ),
      cue(
        "squat-depth",
        "bottom",
        "Lower until your thighs are at least level with the floor if you can, and reach the same depth on every rep.",
      ),
      cue(
        "knees-track-toes",
        "eccentric",
        "Keep each knee pointing the same way as the toes of that foot, on the way down and on the way up.",
      ),
      cue("heels-down", "bottom", "Keep your heels and the balls of your feet pressed into the platform through the whole rep."),
      cue(
        "hands-light-on-handles",
        "concentric",
        "Use the handles for balance only. Your arms should stay relaxed as you stand up.",
      ),
    ],
    commonMistakes: [
      mistake(
        "pulling-on-handles",
        "Hauling yourself up with your arms as the reps get hard.",
        "Lower the load and hold the handles with open hands or fingertips so your legs do the lifting.",
      ),
      mistake(
        "partial-range",
        "Stopping high, or the weight touching down before you reach your depth.",
        "Reduce the load, and if the weight bottoms out early, stand on the higher foot plates or shorten the belt strap.",
      ),
      mistake(
        "heels-lifting",
        "Your weight shifts to your toes and your heels lift as the belt pulls you forward.",
        "Stand a little further back on the platform so the pull is straight down, and keep pressure through the whole foot.",
      ),
    ],
  }),

  tutorial("goblet-squat", {
    setup: [
      "Hold one dumbbell upright by its top end with both hands under the head, or hold a kettlebell by the sides of its handle, against your chest just under your chin.",
      "Tuck your elbows in under the weight.",
      "Stand with your feet about shoulder width apart and your toes turned out a little.",
      "Take a breath in and tighten your midsection.",
    ],
    execution: [
      "Bend your knees and hips together and sit down between your feet, keeping the weight against your chest.",
      "Go as deep as you can with your heels down. Your elbows should come down inside your knees.",
      "Push the floor away and stand up, keeping your chest tall.",
      "Finish standing with hips and knees straight, breathe, and reset.",
    ],
    cues: [
      cue(
        "weight-close-to-chest",
        "eccentric",
        "Keep the weight touching your chest for the whole rep. In one comparison with the landmine squat, the goblet squat produced greater front-thigh (vastus medialis and lateralis) EMG and greater vertical ground reaction force.",
        ["collins-2021-goblet-vs-landmine-squat"],
      ),
      cue(
        "squat-depth",
        "bottom",
        "Squat as deep as you can control. In a barbell squat EMG study, the relative contribution of the glutes during the lift up increased with squat depth, with no significant depth effect for the front-thigh muscles measured. In barbell squats, knee joint forces generally increase as the knee bends further and peak knee moments were higher in deep than in parallel squats, so work within a pain-free range if you have a knee problem.",
        ["caterisano-2002-squat-depth-emg", "escamilla-2001-squat-knee-biomechanics", "wretenberg-1996-high-low-bar-squat"],
      ),
      cue(
        "knees-travel-forward",
        "eccentric",
        "Let your knees move forward over your toes as far as your squat needs. In barbell squats, keeping the knees behind the toes lowered knee moments but raised hip moments, reduced how far the knees bent, and increased movement between the lower and upper back segments.",
        [
          "lorenzetti-2012-restricted-unrestricted-squat-moments",
          "list-2013-restricted-unrestricted-squat-trunk-kinematics",
        ],
      ),
      cue(
        "knees-track-toes",
        "bottom",
        "Keep each knee pointing the same way as the toes of that foot. At the bottom your elbows sit just inside your knees.",
      ),
      cue("heels-down", "bottom", "Keep your heels and the balls of your feet pressed into the floor through the whole rep."),
      cue(
        "neutral-spine",
        "bottom",
        "Hold the same trunk shape from start to finish: chest up, ribs down, lower back neither rounding nor over-arching.",
      ),
    ],
    commonMistakes: [
      mistake(
        "weight-drifting-forward",
        "The weight moves away from your chest and pulls your upper body forward.",
        "Pin your elbows in under the weight and keep it in contact with your chest. Use a lighter weight if your arms give out before your legs.",
      ),
      mistake(
        "heels-lifting",
        "Your heels come off the floor near the bottom.",
        "Stop the descent where your heels stay down, or try small plates under your heels. In one squat study, novice squatters had greater lower-back (L4/L5) moments than regular weight trainers late in the lift on a flat floor, and that difference disappeared with the heels raised.",
        ["sayers-2020-heel-elevation-squat-spine"],
      ),
      mistake(
        "lower-back-rounding",
        "Your pelvis tucks under and your lower back rounds at the very bottom.",
        "Stop just above the point where your trunk shape changes and work on depth gradually. Holding a steady trunk is a technique convention rather than a proven injury rule: a meta-analysis of lifting studies found only low-quality evidence, which did not show greater lower-back bending during lifting to be a risk factor for low back pain.",
        ["saraceni-2020-lumbar-flexion-lifting-low-back-pain"],
      ),
    ],
  }),

  tutorial("bodyweight-squat", {
    setup: [
      "Stand with your feet about shoulder width apart and your toes turned out a little.",
      "Hold your arms straight out in front of you or cross them over your chest.",
      "Stand tall, look straight ahead, and spread your weight across your whole foot.",
    ],
    execution: [
      "Bend your knees and hips together and lower yourself under control, as if sitting down between your feet.",
      "Go as deep as you can with your heels down and your chest up.",
      "Push the floor away and stand up until your hips and knees are straight.",
      "Breathe in on the way down and out on the way up.",
    ],
    cues: [
      cue(
        "squat-depth",
        "bottom",
        "Lower until your thighs are at least level with the floor if you can, and reach the same depth on every rep.",
      ),
      cue(
        "knees-track-toes",
        "eccentric",
        "Keep each knee pointing the same way as the toes of that foot. In a squat study, novices showed more side-to-side knee movement than experienced squatters, so watch this from the front while you are learning.",
        ["lorenzetti-2018-how-to-squat-stance-foot-angle"],
      ),
      cue(
        "foot-position",
        "setup",
        "Use the toe angle that feels comfortable and lets you reach depth. In a partial-weight squat, turning the feet inward or outward had little to no effect on EMG amplitude of the front-thigh muscles measured.",
        ["murray-2013-squat-foot-position-quadriceps-emg"],
      ),
      cue("heels-down", "bottom", "Keep your heels and the balls of your feet pressed into the floor through the whole rep."),
      cue(
        "neutral-spine",
        "bottom",
        "Hold the same trunk shape from start to finish: chest up, lower back neither rounding nor over-arching.",
      ),
      cue("full-hip-extension", "top", "Finish every rep standing fully upright with hips and knees straight."),
    ],
    commonMistakes: [
      mistake(
        "knees-caving",
        "Your knees drift inward as you lower or stand up.",
        "Slow down and push your knees out in line with your toes. If it keeps happening, check your ankle mobility: in studies of double-leg squats, simulating tight calves with a forefoot wedge increased inward knee movement, and in people whose knees moved inward a heel lift removed it. A book or small plates under your heels is a simple test.",
        ["macrum-2012-ankle-dorsiflexion-squat-knee-valgus", "padua-2012-medial-knee-displacement-heel-lift"],
      ),
      mistake(
        "heels-lifting",
        "Your heels come off the floor and your weight rolls onto your toes.",
        "Widen your stance slightly, reach your arms forward as a counterweight, and stop the descent where your heels stay down.",
      ),
      mistake(
        "partial-range",
        "Quick, shallow reps that stop well above your available depth.",
        "Slow the lowering phase and touch a box or bench set at your target depth on every rep.",
      ),
    ],
  }),

  tutorial("dumbbell-lunge", {
    setup: [
      "Hold a dumbbell or kettlebell in each hand with your arms hanging straight at your sides.",
      "Stand tall with your feet hip width apart and clear space in front of you for a long step.",
      "Pull your shoulders back and down and tighten your midsection.",
    ],
    execution: [
      "Step forward with one leg and plant the whole foot.",
      "Bend both knees and lower yourself under control until your rear knee is just above the floor.",
      "Push through the front foot to drive yourself back to the start position.",
      "Repeat on the same leg or alternate legs, and do the same number of reps on each side.",
    ],
    cues: [
      cue(
        "step-length",
        "setup",
        "Take a step long enough that your front heel stays down at the bottom. In a lunge study, forward lunges with a longer step placed the greatest demand on the hip extensor muscles (glutes and hamstrings).",
        ["riemann-2013-lunge-direction-step-length"],
      ),
      cue(
        "torso-position",
        "eccentric",
        "Keep your trunk upright or leaning slightly forward from the hips with a straight back. In a forward lunge study, leaning the trunk forward increased hip extensor loading and glute and hamstring EMG in the front leg, while leaning back changed neither joint loading nor muscle activity.",
        ["farrokhi-2008-lunge-trunk-position"],
      ),
      cue("front-heel-down", "bottom", "Keep the heel of your front foot flat on the floor at the bottom and as you push back."),
      cue(
        "knees-track-toes",
        "eccentric",
        "Keep your front knee pointing the same way as the toes of that foot, on the way down and on the way up.",
      ),
      cue("rear-knee-depth", "bottom", "Lower until your rear knee is just above the floor, without resting it on the floor."),
      cue("pelvis-level", "bottom", "Keep your hips level and facing forward, without one side dropping or twisting."),
    ],
    commonMistakes: [
      mistake(
        "knees-caving",
        "Your front knee wobbles or falls inward as you land or push back.",
        "Use lighter weights, step slightly out to the side so your feet are hip width apart rather than on one line, and keep the knee over the middle of the foot.",
      ),
      mistake(
        "short-step",
        "Stepping so short that your front heel lifts and you balance on your toes.",
        "Take a longer step and plant the whole foot before you start to lower.",
      ),
      mistake(
        "partial-range",
        "Dipping only a little because the dumbbells are heavy.",
        "Reduce the load until your rear knee reaches just above the floor on every rep.",
      ),
      mistake(
        "swinging-torso",
        "Throwing your upper body back to get out of the bottom.",
        "Push the floor away with your front leg and keep your trunk angle the same until you are standing.",
      ),
    ],
  }),

  tutorial("bulgarian-split-squat", {
    setup: [
      "Stand facing away from a bench or box that is about knee height, holding a dumbbell in each hand at your sides.",
      "Reach one foot back and rest the top of that foot, or the ball of the foot, on the bench.",
      "Hop your front foot forward until you can lower straight down with your front heel flat. Keep your feet hip width apart side to side.",
      "Stand tall, square your hips to the front, and tighten your midsection.",
    ],
    execution: [
      "Bend your front knee and hip and lower yourself straight down under control.",
      "Go down until your rear knee is just above the floor, or as low as you can with your front heel down.",
      "Push through your front foot and stand up until your front leg is straight.",
      "Finish all reps on one leg, then switch sides and match the reps.",
    ],
    cues: [
      cue(
        "front-leg-loaded",
        "concentric",
        "Drive up with the front leg and let the rear foot rest on the bench for balance. In a comparison with the back squat, hip joint moment and work exceeded those at the knee and ankle in both exercises, and knee demand was relatively lower in the Bulgarian split squat.",
        ["mackey-2021-bulgarian-split-squat-vs-back-squat"],
      ),
      cue(
        "foot-position",
        "setup",
        "Set your front foot far enough forward that the heel stays down at the bottom. In split squats, changing the front shin angle changed how far the front knee bent and the knee and hip moments, so small changes in foot distance change how the exercise feels.",
        ["schutz-2014-split-squat-step-length-tibia-angle"],
      ),
      cue("front-heel-down", "bottom", "Keep the heel of your front foot flat on the floor through the whole rep."),
      cue(
        "knees-track-toes",
        "eccentric",
        "Keep your front knee pointing the same way as the toes of that foot, on the way down and on the way up.",
      ),
      cue("rear-knee-depth", "bottom", "Lower until your rear knee is just above the floor on every rep."),
      cue("pelvis-level", "bottom", "Keep your hips level and facing forward, without twisting toward the rear leg."),
    ],
    commonMistakes: [
      mistake(
        "pushing-off-rear-leg",
        "Pressing hard into the bench with the rear foot to help you up.",
        "Rest the top of the rear foot on the bench with the ankle relaxed and think of the rear leg as a kickstand.",
      ),
      mistake(
        "front-foot-too-close",
        "Your front foot is so close to the bench that the heel lifts at the bottom.",
        "Move the front foot forward a little at a time until the heel stays flat at full depth.",
      ),
      mistake(
        "knees-caving",
        "Your front knee wobbles or falls inward.",
        "Use lighter dumbbells, or hold one dumbbell and a fixed support with the other hand while you learn the balance, and keep the knee over the middle of the foot.",
      ),
      mistake(
        "partial-range",
        "Shortening the rep as the set gets hard.",
        "Reduce the load and reach the same depth on every rep, pausing briefly at the bottom if needed.",
      ),
    ],
  }),

  tutorial("bodyweight-reverse-lunge", {
    setup: [
      "Stand tall with your feet hip width apart and your hands on your hips or held in front of your chest.",
      "Check that you have clear space behind you for a long step.",
      "Tighten your midsection and put your weight on the leg that will stay in front.",
    ],
    execution: [
      "Step one foot straight back and land on the ball of that foot.",
      "Bend both knees and lower yourself under control until your rear knee is just above the floor.",
      "Push through the front foot and bring the rear foot back to the start.",
      "Repeat on the same leg or alternate legs, and do the same number of reps on each side.",
    ],
    cues: [
      cue("front-heel-down", "bottom", "Keep the heel of your front foot flat on the floor from the step back to the stand up."),
      cue(
        "front-leg-loaded",
        "concentric",
        "Stand up by pushing through the front foot rather than springing off the back foot. A systematic review of EMG studies placed lunges among the exercises with very high gluteus maximus (main glute muscle) activation. EMG measures muscle activity, not muscle growth.",
        ["neto-2020-gluteus-maximus-activation-review"],
      ),
      cue(
        "knees-track-toes",
        "eccentric",
        "Keep your front knee pointing the same way as the toes of that foot, on the way down and on the way up.",
      ),
      cue("rear-knee-depth", "bottom", "Lower until your rear knee is just above the floor, without dropping onto it."),
      cue("torso-position", "eccentric", "Keep your back straight, upright or leaning slightly forward from the hips, and hold that angle through the rep."),
    ],
    commonMistakes: [
      mistake(
        "short-step",
        "Stepping back so short that your front heel lifts at the bottom.",
        "Reach the foot further back so both knees can bend comfortably with the front heel down.",
      ),
      mistake(
        "narrow-stance",
        "Stepping directly behind the front foot, as if on a tightrope, and losing balance.",
        "Step straight back from where the foot started so your feet stay hip width apart side to side.",
      ),
      mistake(
        "knees-caving",
        "Your front knee falls inward as you lower or stand.",
        "Slow the rep down and keep the knee over the middle of the foot. Hold a fixed support with one hand while you learn the movement.",
      ),
    ],
  }),

  tutorial("step-up", {
    setup: [
      "Use a box or bench that will not slide or tip. Start with a height at or below knee level.",
      "Stand facing it and place one whole foot on top, heel included.",
      "Stand tall with your hands on your hips, or hold a fixed support lightly while you learn the movement.",
    ],
    execution: [
      "Lean slightly forward over the top foot and push through it to stand up on the box.",
      "Straighten the top leg fully and stand tall. The trailing foot can touch the box lightly or stay in the air.",
      "Lower the trailing foot back to the floor slowly by bending the top leg.",
      "Finish all reps on one leg, then switch sides and match the reps.",
    ],
    cues: [
      cue(
        "top-leg-drives",
        "concentric",
        "Lift yourself with the leg on the box, with as little push from the floor foot as you can. A systematic review of EMG studies found that step-ups and their variations had the highest gluteus maximus (main glute muscle) activation of the exercises it classified. EMG measures muscle activity, not muscle growth.",
        ["neto-2020-gluteus-maximus-activation-review"],
      ),
      cue("feet-planted", "setup", "Keep the whole top foot on the box, heel included, for every rep."),
      cue(
        "knees-track-toes",
        "concentric",
        "Keep the top knee pointing the same way as the toes of that foot, on the way up and on the way down.",
      ),
      cue("full-hip-extension", "top", "Finish each rep standing fully upright on the box with the hip and knee of the top leg straight."),
      cue("controlled-lowering", "eccentric", "Lower slowly so the trailing foot touches the floor quietly."),
      cue("pelvis-level", "concentric", "Keep your hips level, without the free side dropping as you stand up."),
    ],
    commonMistakes: [
      mistake(
        "pushing-off-floor-foot",
        "Jumping off the bottom foot to get onto the box.",
        "Lift the toes of the floor foot so only the heel touches before each rep, or use a lower box.",
      ),
      mistake(
        "dropping-down",
        "Falling back to the floor instead of lowering.",
        "Count a slow descent on every rep, and lower the box height if you cannot control it.",
      ),
      mistake(
        "knees-caving",
        "The knee of the top leg falls inward as you stand up.",
        "Use a lower box and keep the knee over the middle of the foot. Hold a support with one hand until you can keep the knee steady.",
      ),
    ],
  }),

  tutorial("leg-extension", {
    setup: [
      "Adjust the back pad so that your knees line up with the machine's pivot point and the backs of your knees sit at the edge of the seat.",
      "Set the shin pad so it rests on the front of your lower shins, just above your ankles.",
      "Set the start position so your knees are bent as far as is comfortable.",
      "Sit back against the pad and hold the handles beside the seat.",
    ],
    execution: [
      "Straighten your knees smoothly until your legs are as straight as you can get them.",
      "Pause briefly at the top.",
      "Lower the pad under control back to the start, keeping tension on the weight rather than letting the stack rest.",
      "Breathe out as you lift and in as you lower.",
    ],
    cues: [
      cue(
        "pad-alignment",
        "setup",
        "Line your knee joint up with the machine's pivot and keep the shin pad just above your ankles.",
      ),
      cue(
        "seat-back-angle",
        "setup",
        "If the back pad adjusts, try a more reclined position. In a ten-week study, leg extensions done reclined produced greater rectus femoris (the front-thigh muscle that crosses the hip) thickness gains than sitting upright, with no difference for the outer front-thigh muscle.",
        ["larsen-2025-leg-extension-hip-angle-hypertrophy"],
      ),
      cue(
        "full-range-of-motion",
        "eccentric",
        "Lower all the way to a deep knee bend on every rep. A systematic review found that training at longer muscle lengths, through full range or partial reps in the stretched part of the movement, tends to favor growth in some muscles, including the quadriceps.",
        ["kassiano-2023-rom-hypertrophy"],
      ),
      cue("full-lockout", "top", "Straighten your knees fully and hold the top position for a moment."),
      cue("hips-on-seat", "concentric", "Keep your hips and back against the seat and pad as you lift."),
      cue(
        "foot-position",
        "setup",
        "Point your toes straight up or wherever is comfortable. In one EMG study, turning the leg inward produced the highest inner and outer front-thigh muscle activity and turning it outward the highest rectus femoris activity, but that is a muscle-activity finding only.",
        ["stoutenberg-2005-leg-extension-foot-position-emg"],
      ),
    ],
    commonMistakes: [
      mistake(
        "using-momentum",
        "Kicking the weight up and letting it drop.",
        "Reduce the load, lift smoothly, pause at the top, and lower slowly enough that the stack does not bang.",
      ),
      mistake(
        "hips-lifting-off-seat",
        "Your hips lift off the seat as you push.",
        "Hold the handles firmly, pull yourself down into the seat, and use a load you can lift with your hips still.",
      ),
      mistake(
        "partial-range",
        "Stopping short of straight at the top or starting from a shallow knee bend.",
        "Set the start position deeper and reduce the load until you can reach a full straight knee on every rep.",
      ),
    ],
  }),

  tutorial("reverse-nordic", {
    setup: [
      "Kneel on the floor with your knees about hip width apart and the tops of your feet flat on the floor behind you. Use a mat or folded towel under your knees if you have one.",
      "Rise up so your body is in a straight line from knees to shoulders.",
      "Squeeze your glutes, pull your ribs down, and cross your arms over your chest or hold them out in front.",
    ],
    execution: [
      "Lean back slowly by bending only at the knees, keeping your hips straight.",
      "Go back only as far as you can while holding the straight line and still being able to return.",
      "Pull yourself back to upright by straightening your knees, moving as one piece.",
      "Breathe in as you lean back and out as you come up.",
    ],
    cues: [
      cue(
        "straight-body-line",
        "eccentric",
        "Keep a straight line from knees to shoulders the whole time. Only the knee angle changes.",
      ),
      cue(
        "controlled-lowering",
        "eccentric",
        "Lean back slowly and evenly. In one EMG study, the bodyweight reverse Nordic gave front-thigh (rectus femoris and vastus medialis) activity during the lowering phase similar to a bodyweight single-leg squat, Bulgarian split squat and lunge.",
        ["pereira-2024-reverse-nordic-quadriceps-emg"],
      ),
      cue(
        "full-hip-extension",
        "bottom",
        "Keep your hips pushed forward and your glutes squeezed at the furthest point of the lean.",
      ),
      cue(
        "no-lumbar-hyperextension",
        "bottom",
        "Keep your ribs down so your lower back does not arch as you lean back.",
      ),
      cue(
        "lean-depth",
        "bottom",
        "Use the same lean distance on every rep, and increase it gradually over weeks.",
      ),
    ],
    commonMistakes: [
      mistake(
        "hips-folding",
        "Sitting your hips back toward your heels instead of leaning back from the knees.",
        "Squeeze your glutes before each rep and shorten the lean until you can keep your hips straight.",
      ),
      mistake(
        "excess-lumbar-arch",
        "Arching your lower back and flaring your ribs to reach further back.",
        "Pull your ribs down, stop the lean where your trunk shape changes, and build range from there.",
      ),
      mistake(
        "dropping-down",
        "Falling quickly into the bottom and bouncing or pushing off your hands to return.",
        "Shorten the range to what you can lower slowly, or hold a band or strap anchored in front of you to take some of your weight.",
      ),
    ],
  }),

  tutorial("machine-standing-calf-raise", {
    setup: [
      "Adjust the shoulder pads so that you have to bend your knees slightly to get under them with your feet on the step.",
      "Place the balls of your feet on the edge of the step, hip width apart, with your heels hanging off.",
      "Stand up straight to lift the weight, with your knees straight but not jammed back.",
      "Hold the handles and keep your body upright.",
    ],
    execution: [
      "Lower your heels under control as far below the step as your ankles allow.",
      "Pause briefly in the stretched bottom position.",
      "Push through the balls of your feet and rise as high onto your toes as you can.",
      "Pause briefly at the top, then lower again.",
    ],
    cues: [
      cue(
        "heels-drop-below-step",
        "bottom",
        "Let your heels sink below the level of the step on every rep and pause there. In an eight-week calf raise study, training only the stretched bottom half of the range produced greater inner-calf (medial gastrocnemius) thickness gains than full-range or top-half-only reps.",
        ["kassiano-2023-calf-raise-partial-rom-long-length"],
      ),
      cue(
        "knees-straight",
        "concentric",
        "Keep your knees straight and still so the movement comes from your ankles. In a 12-week study, standing (knee-straight) calf raises produced much greater gastrocnemius (the large upper calf muscle) volume gains than seated (knee-bent) calf raises, while soleus (the deeper calf muscle) gains were similar.",
        ["kinoshita-2023-standing-vs-seated-calf-raise"],
      ),
      cue(
        "foot-position",
        "setup",
        "Point your toes straight ahead or slightly out, whichever is comfortable. In a nine-week calf raise study, toes pointed out produced greater inner-calf thickness gains and toes pointed in greater outer-calf gains, and every foot position produced growth in both parts.",
        ["nunes-2020-calf-raise-foot-position-hypertrophy"],
      ),
      cue("full-ankle-extension", "top", "Rise as high onto the balls of your feet as you can and hold the top for a moment."),
      cue("controlled-lowering", "eccentric", "Lower your heels slowly instead of dropping into the bottom."),
    ],
    commonMistakes: [
      mistake(
        "bouncing-at-bottom",
        "Dropping fast and rebounding out of the bottom.",
        "Reduce the load, lower slowly, and stop briefly at the bottom before each lift.",
      ),
      mistake(
        "knees-bending",
        "Bending and straightening your knees to help the weight up.",
        "Set your knees straight before the first rep and keep them still. Reduce the load if you cannot.",
      ),
      mistake(
        "partial-range",
        "Small, fast reps in the middle of the range with a heavy stack.",
        "Reduce the load until your heels reach below the step and you can rise fully onto your toes on every rep.",
      ),
      mistake(
        "ankles-rolling-out",
        "Your weight rolls onto your little toes at the top.",
        "Keep pressure on the ball of the foot behind the big toe and second toe as you rise.",
      ),
    ],
  }),

  tutorial("machine-seated-calf-raise", {
    setup: [
      "Sit down and place the balls of your feet on the foot bar, hip width apart, with your heels hanging off.",
      "Adjust the knee pad so it rests snugly on your lower thighs just above your knees.",
      "Raise your heels to lift the pad, then move the safety lever out of the way.",
      "Sit upright and hold the handles on the pad.",
    ],
    execution: [
      "Lower your heels under control as far as your ankles allow.",
      "Pause briefly in the stretched bottom position.",
      "Push through the balls of your feet and raise your heels as high as you can.",
      "Pause at the top, then lower again. After the last rep, raise your heels and put the safety lever back.",
    ],
    cues: [
      cue(
        "pad-alignment",
        "setup",
        "Keep the pad on your lower thighs just above the knees, with your shins roughly upright at the start.",
      ),
      cue(
        "heels-drop-below-step",
        "bottom",
        "Let your heels sink below the level of the foot bar on every rep and pause there.",
      ),
      cue("full-ankle-extension", "top", "Raise your heels as high as you can and hold the top for a moment."),
      cue("controlled-lowering", "eccentric", "Lower your heels slowly instead of letting the pad drop."),
      cue(
        "knees-bent-position",
        "setup",
        "Sit with your knees bent under the pad. In a 12-week study, seated (knee-bent) calf raises produced soleus (the deeper calf muscle) volume gains similar to standing calf raises, but much smaller gastrocnemius (the large upper calf muscle) gains, so consider pairing this machine with a straight-knee calf raise.",
        ["kinoshita-2023-standing-vs-seated-calf-raise"],
      ),
    ],
    commonMistakes: [
      mistake(
        "bouncing-at-bottom",
        "Bouncing the pad up and down with no stop at the bottom.",
        "Reduce the load, lower slowly, and stop briefly at the bottom before each lift.",
      ),
      mistake(
        "partial-range",
        "Short reps that never reach a deep stretch or a full rise.",
        "Reduce the load until your heels drop below the foot bar and rise fully on every rep.",
      ),
      mistake(
        "pulling-with-arms",
        "Pulling up on the handles or rocking your body back to move the pad.",
        "Rest your hands on the pad without gripping hard and keep your trunk still.",
      ),
    ],
  }),

  tutorial("leg-press-calf-raise", {
    setup: [
      "Sit in the leg press with your hips and back flat against the pad.",
      "Press the platform up with your whole feet, then slide your feet down one at a time until only the balls of your feet are on the lower edge of the platform, hip width apart.",
      "Keep the safety stops engaged if the machine lets you do the exercise with them in place. If not, set any adjustable stop as high as it goes.",
      "Straighten your knees without jamming them back and hold the handles.",
    ],
    execution: [
      "Let the platform push your toes back toward you under control until you feel a full stretch in your calves.",
      "Pause briefly in the stretched position.",
      "Push the platform away with the balls of your feet until your ankles are fully pointed.",
      "Pause, then lower again. After the last rep, slide your feet back up onto the platform before you turn the safety handles in.",
    ],
    cues: [
      cue(
        "heels-drop-below-step",
        "bottom",
        "Let your heels travel back past the edge of the platform into a full stretch on every rep. In an eight-week calf raise study, training only the stretched bottom half of the range produced greater inner-calf (medial gastrocnemius) thickness gains than full-range or top-half-only reps.",
        ["kassiano-2023-calf-raise-partial-rom-long-length"],
      ),
      cue("knees-straight", "concentric", "Keep your knees straight and still. Only your ankles move."),
      cue("full-ankle-extension", "top", "Push until your ankles are fully pointed and hold for a moment."),
      cue(
        "feet-planted",
        "setup",
        "Keep the whole ball of each foot on the platform, with enough contact that your feet cannot slip off the edge.",
      ),
      cue("controlled-lowering", "eccentric", "Let the platform come back slowly instead of dropping into the stretch."),
    ],
    commonMistakes: [
      mistake(
        "feet-slipping",
        "Only your toes are on the platform and your feet slide toward the edge.",
        "Place the full ball of each foot on the platform, wear shoes with grip, and use a load you can control.",
      ),
      mistake(
        "knees-bending",
        "Bending and straightening your knees so the rep turns into a small leg press.",
        "Set your knees straight, keep them still, and reduce the load until the ankles do all the movement.",
      ),
      mistake(
        "bouncing-at-bottom",
        "Rebounding out of the stretch.",
        "Lower slowly and stop briefly at the bottom before each push.",
      ),
    ],
  }),

  tutorial("smith-machine-calf-raise", {
    setup: [
      "Set the bar at about upper-chest height. If a step or a low, stable block is available, place it under the bar so your heels can drop below your toes. Without one, stand on the floor.",
      "Set the safety stops a little below the height of the bar when your heels are at their lowest.",
      "Step under the bar so it rests across your upper back, with your feet hip width apart. If you are using a step, put the balls of your feet on its edge.",
      "Stand up straight to lift the bar and rotate it to release the hooks.",
    ],
    execution: [
      "Lower your heels under control as far as your ankles allow.",
      "Pause briefly at the bottom.",
      "Push through the balls of your feet and rise as high onto your toes as you can.",
      "Pause at the top, then lower again. After the last rep, rotate the bar back onto the hooks.",
    ],
    cues: [
      cue(
        "heels-drop-below-step",
        "bottom",
        "If you are on a step, let your heels sink below it on every rep and pause there.",
      ),
      cue(
        "knees-straight",
        "concentric",
        "Keep your knees straight and still so the bar rises only because your ankles move. In a 12-week study of standing versus seated calf raises, the standing (knee-straight) version produced much greater gastrocnemius (the large upper calf muscle) volume gains, with similar soleus (the deeper calf muscle) gains.",
        ["kinoshita-2023-standing-vs-seated-calf-raise"],
      ),
      cue("full-ankle-extension", "top", "Rise as high onto the balls of your feet as you can and hold the top for a moment."),
      cue("straight-body-line", "concentric", "Stay upright under the bar with hips and knees straight, without leaning forward or pushing your hips back."),
      cue("controlled-lowering", "eccentric", "Lower your heels slowly instead of dropping."),
    ],
    commonMistakes: [
      mistake(
        "bouncing-at-bottom",
        "Dropping fast and rebounding out of the bottom.",
        "Reduce the load, lower slowly, and stop briefly at the bottom before each lift.",
      ),
      mistake(
        "knees-bending",
        "Bending your knees and using your thighs to move the bar.",
        "Keep your knees straight and still, and reduce the load if they start to bend.",
      ),
      mistake(
        "partial-range",
        "Loading the bar heavily and moving only a short distance.",
        "Reduce the load until you can reach the full stretch and a full rise on every rep.",
      ),
    ],
  }),

  tutorial("dumbbell-calf-raise", {
    setup: [
      "Hold a dumbbell or kettlebell in each hand with your arms hanging straight at your sides.",
      "Stand with your feet hip width apart. If a step or weight plate is available, stand with the balls of your feet on its edge so your heels can drop lower. Otherwise stand on the floor.",
      "Stand tall with your knees straight but not jammed back.",
    ],
    execution: [
      "Push through the balls of your feet and rise as high onto your toes as you can.",
      "Pause briefly at the top.",
      "Lower your heels under control, to the floor or below the edge of the step.",
      "Pause briefly at the bottom before the next rep.",
    ],
    cues: [
      cue("full-ankle-extension", "top", "Rise as high onto the balls of your feet as you can and hold the top for a moment."),
      cue(
        "knees-straight",
        "concentric",
        "Keep your knees straight and still so the movement comes from your ankles.",
      ),
      cue(
        "foot-position",
        "setup",
        "Point your toes straight ahead or slightly out, whichever is comfortable. In a nine-week calf raise study, toes pointed out produced greater inner-calf thickness gains and toes pointed in greater outer-calf gains, and every foot position produced growth in both parts.",
        ["nunes-2020-calf-raise-foot-position-hypertrophy"],
      ),
      cue("controlled-lowering", "eccentric", "Lower your heels slowly instead of dropping."),
      cue("straight-body-line", "concentric", "Rise straight up without leaning forward or swinging the weights."),
    ],
    commonMistakes: [
      mistake(
        "using-momentum",
        "Bobbing up and down quickly and using the swing of the weights.",
        "Slow down, pause at the top and at the bottom, and keep your arms hanging still.",
      ),
      mistake(
        "partial-range",
        "Rising only part of the way onto your toes.",
        "Use lighter weights, or do one leg at a time with a hand on a support, until you can reach your full height on every rep.",
      ),
      mistake(
        "ankles-rolling-out",
        "Your weight rolls onto your little toes at the top.",
        "Keep pressure on the ball of the foot behind the big toe and second toe as you rise.",
      ),
    ],
  }),

  tutorial("bodyweight-calf-raise", {
    setup: [
      "Stand on one foot next to a wall or other fixed support and rest your fingertips on it for balance.",
      "If a step is available, stand with the ball of that foot on its edge so your heel can drop lower. Otherwise stand on the floor.",
      "Lift the other foot off the floor and stand tall with the knee of the working leg straight.",
    ],
    execution: [
      "Push through the ball of your foot and rise as high onto your toes as you can.",
      "Pause briefly at the top.",
      "Lower your heel under control, to the floor or below the edge of the step.",
      "Finish all reps on one leg, then switch sides and match the reps.",
    ],
    cues: [
      cue("full-ankle-extension", "top", "Rise as high onto the ball of your foot as you can and hold the top for a moment."),
      cue(
        "knees-straight",
        "concentric",
        "Keep the knee of the working leg straight and still. In a 12-week study of standing versus seated calf raises, the standing (knee-straight) version produced much greater gastrocnemius (the large upper calf muscle) volume gains, with similar soleus (the deeper calf muscle) gains.",
        ["kinoshita-2023-standing-vs-seated-calf-raise"],
      ),
      cue("controlled-lowering", "eccentric", "Lower your heel slowly instead of dropping."),
      cue(
        "hands-light-on-support",
        "concentric",
        "Touch the support with your fingertips for balance only, without pulling or pushing yourself up.",
      ),
      cue("straight-body-line", "concentric", "Rise straight up, without leaning your trunk forward or pushing your hips back."),
    ],
    commonMistakes: [
      mistake(
        "partial-range",
        "The rise gets lower with every rep as you tire.",
        "End the set when you can no longer reach close to your full height, or finish the set on two legs.",
      ),
      mistake(
        "pulling-on-support",
        "Leaning on the wall or pulling on a rail to get up.",
        "Use fingertips only. If you cannot rise without pulling, do the raise on two legs and lower on one.",
      ),
      mistake(
        "knees-bending",
        "Dipping the knee and springing up.",
        "Set the knee straight before each rep and move slowly enough that only the ankle bends.",
      ),
    ],
  }),
];
