/**
 * Hip-dominant lower body: hinges, hip thrusts and bridges, kickbacks, knee-flexion
 * hamstring work, and hip abduction / adduction. See ../research/WRITER-BRIEF.md.
 */
import { cue, mistake, tutorial, type TutorialText } from "./helpers";

export const HIPS_TUTORIALS: TutorialText[] = [
  // ---------------- hinges ----------------
  tutorial("conventional-deadlift", {
    setup: [
      "Load the bar on the floor or platform and stand with your feet about hip width apart, the bar over the middle of your feet.",
      "Bend down and grip the bar just outside your legs, with both palms facing you or one palm each way.",
      "Bend your knees until your shins touch the bar, without rolling the bar forward.",
      "Lift your chest so your back is flat, with your shoulders slightly in front of the bar and your arms straight.",
      "Take a breath in, tighten your midsection, and pull gently on the bar until you feel it tighten against the plates.",
    ],
    execution: [
      "Push the floor away with your legs and let the bar slide up your shins, with your hips and shoulders rising together.",
      "As the bar passes your knees, bring your hips forward to meet it.",
      "Finish standing tall with hips and knees straight and shoulders over your hips.",
      "Lower by pushing your hips back first, then bending your knees once the bar is past them, keeping the bar against your legs.",
      "Let the plates settle on the floor, reset your back position and breath, and start the next rep.",
    ],
    cues: [
      cue("bar-over-midfoot", "setup", "Start with the bar over the middle of your foot, about where your shoelaces are tied."),
      cue(
        "bar-close-to-body",
        "concentric",
        "Keep the bar in contact with your legs all the way up and down. In a study of lifting a load from the floor, the peak bending moment at the base of the spine increased as the load started further in front of the body.",
        ["schipplein-1995-horizontal-load-distance-lumbar-moment"],
      ),
      cue(
        "neutral-spine",
        "concentric",
        "Set your back position before the bar leaves the floor and hold that shape for the whole rep. In deadlifts at 60 to 90% of one-rep max, flexion of the lower thoracic and upper lumbar spine increased as the load got heavier. A narrative review reports that trained lifters often show some lumbar flexion without clear prospective evidence of increased injury risk, so treat a steady back as a coaching target, not a proven injury threshold.",
        ["shoji-2025-deadlift-load-lumbar-kyphosis", "cherni-2026-beyond-neutral-spine-deadlift"],
      ),
      cue(
        "brace-trunk",
        "setup",
        "Breathe in and tighten your midsection before each rep. A review found that a brief breath-hold is unavoidable with loads above about 80% of maximum or in sets to failure, and that it raises pressure inside the abdomen, which may assist trunk rigidity. It also raises blood pressure, so follow medical advice if you have a heart or blood-pressure condition.",
        ["hackett-2013-valsalva-intra-abdominal-pressure"],
      ),
      cue("full-hip-extension", "top", "Finish each rep with hips and knees fully straight and your body upright."),
      cue("no-lumbar-hyperextension", "top", "Stand tall at the top without leaning back or pushing your hips past your shoulders."),
    ],
    commonMistakes: [
      mistake(
        "hips-rising-first",
        "Your hips shoot up before the bar moves, so your legs are nearly straight while the bar is still at your shins.",
        "Set your hips at the height where your shins touch the bar and your shoulders are just in front of it, then think about pushing the floor away so hips and shoulders rise at the same speed.",
      ),
      mistake(
        "bar-drifting-forward",
        "The bar swings away from your legs on the way up or down.",
        "Pull your arms back toward your body before you lift and drag the bar up your shins and thighs. Long socks or pants make this more comfortable.",
      ),
      mistake(
        "jerking-the-bar",
        "Yanking the bar off the floor with bent arms and a loose trunk.",
        "Keep your arms straight and pull until the bar is tight against the plates before you push with your legs.",
      ),
      mistake(
        "large-load-jumps",
        "Adding a lot of weight from one session to the next and losing the back position you set at the start.",
        "Add load in small steps and keep every rep looking the same. A narrative review reports that abrupt increases in training load are more consistently associated with injury than deviations from a neutral spine.",
        ["cherni-2026-beyond-neutral-spine-deadlift"],
      ),
    ],
  }),

  tutorial("trap-bar-deadlift", {
    setup: [
      "Load the trap bar evenly on both sides and step inside the frame.",
      "Stand in the middle of the bar with your feet about hip width apart, so the handles line up with the middle of your feet.",
      "If the bar has high and low handles, choose one height and use the same one each session.",
      "Bend your hips and knees to reach the handles and grip them in the center so the bar hangs level.",
      "Lift your chest so your back is flat, take a breath in, and tighten your midsection.",
    ],
    execution: [
      "Push the floor away and stand up, with your hips and shoulders rising at the same speed.",
      "Finish standing tall with hips and knees straight and your arms hanging straight at your sides.",
      "Lower by bending your hips and knees together, keeping the handles beside your legs.",
      "Let the plates settle on the floor, reset your back position and breath, and start the next rep.",
    ],
    cues: [
      cue(
        "hip-and-knee-balance",
        "concentric",
        "Bend your knees and hips together and stand straight up between the handles. Compared with a straight bar, the trap bar deadlift produced lower peak moments at the lower back, hip and ankle and a higher peak moment at the knee, and lifters lifted a heavier one-rep max.",
        ["swinton-2011-hex-bar-vs-straight-bar-deadlift"],
      ),
      cue("handles-over-midfoot", "setup", "Stand so the handles are level with the middle of your feet, not in front of or behind them."),
      cue("neutral-spine", "concentric", "Hold the same flat back from the floor to the top of the rep."),
      cue("brace-trunk", "setup", "Take a breath in and tighten your midsection before each rep leaves the floor."),
      cue("full-hip-extension", "top", "Finish with hips and knees straight and your shoulders over your hips."),
    ],
    commonMistakes: [
      mistake(
        "hips-rising-first",
        "Your hips rise first and your chest drops, so the lift turns into a bow.",
        "Start with your hips a little lower and your chest up, and push with your legs so hips and shoulders rise together.",
      ),
      mistake(
        "bar-tilting",
        "The bar tips forward or backward as it leaves the floor.",
        "Grip the exact center of each handle and stand in the middle of the frame before you lift.",
      ),
      mistake(
        "bouncing-at-bottom",
        "Dropping the bar and bouncing the plates off the floor into the next rep.",
        "Lower under control, let the plates come to rest, and set your back and breath before each rep.",
      ),
    ],
  }),

  tutorial("romanian-deadlift", {
    setup: [
      "With a barbell, lift it from the floor or from rack hooks set at about mid-thigh, and stand tall with the bar against your thighs. With dumbbells, hold one in each hand in front of your thighs.",
      "Stand with your feet about hip width apart and grip the bar just outside your legs.",
      "Bend your knees slightly and keep that small bend for the whole set.",
      "Pull your shoulders back and down, take a breath in, and tighten your midsection.",
    ],
    execution: [
      "Push your hips straight back and let your chest tip forward, sliding the weight down your thighs.",
      "Keep lowering until your hips stop moving back or your back position starts to change. For many lifters this is around the knee to mid-shin.",
      "Drive your hips forward to stand back up, keeping the weight close to your legs.",
      "Finish standing tall with your hips straight, then begin the next rep without resting the weight on the floor.",
    ],
    cues: [
      cue(
        "hip-hinge-pattern",
        "eccentric",
        "Move by pushing your hips back while your knees stay only slightly bent. At the same load, the conventional deadlift produced higher front-thigh (rectus femoris) and glute EMG and greater knee and ankle joint torques than the Romanian deadlift.",
        ["lee-2018-conventional-vs-romanian-deadlift"],
      ),
      cue(
        "hamstrings-loaded",
        "bottom",
        "Lower until you feel a strong stretch in the back of your thighs. In a comparison of four hamstring exercises at heavy loads, hamstring EMG was highest in the Romanian deadlift and the glute-ham raise, and a review of deadlift studies found lower-back muscle activation was lower than hamstring activation in the Romanian deadlift.",
        ["mcallister-2014-hamstring-exercise-emg", "martin-fuentes-2020-deadlift-emg-review"],
      ),
      cue("bar-close-to-body", "eccentric", "Keep the bar or dumbbells brushing your thighs and shins the whole way down and up."),
      cue("neutral-spine", "bottom", "Hold the same flat back from the top to the bottom. Stop the descent when your back starts to round."),
      cue("knee-angle-fixed", "eccentric", "Keep the same slight knee bend throughout. Your shins stay close to vertical."),
      cue("full-hip-extension", "top", "Finish with your hips straight and your body upright, without leaning back."),
    ],
    commonMistakes: [
      mistake(
        "squatting-the-hinge",
        "Your knees bend more and more as the weight goes down, so the lift turns into a squat.",
        "Set a slight knee bend at the top and keep it. Think about reaching your hips to a wall behind you.",
      ),
      mistake(
        "lower-back-rounding",
        "Chasing the floor with the weight after your hips have stopped moving back, so your back rounds.",
        "End each rep where your hips stop traveling back. The bar does not need to touch the floor.",
      ),
      mistake(
        "bar-drifting-forward",
        "The weight hangs away from your legs at the bottom.",
        "Pull the bar in toward your thighs before you start and keep it in contact with your legs.",
      ),
    ],
  }),

  tutorial("single-leg-romanian-deadlift", {
    setup: [
      "Hold one dumbbell or kettlebell in the hand opposite your standing leg, or one in each hand.",
      "Stand tall with your weight on one foot and that knee slightly bent.",
      "Lift the other foot just off the floor behind you.",
      "Square your hips and shoulders to the front, take a breath in, and tighten your midsection.",
    ],
    execution: [
      "Push your hips back and tip your chest forward while your free leg reaches straight back behind you.",
      "Lower the weight down the front of your standing leg until your hips stop moving back or your back position starts to change.",
      "Drive your standing foot into the floor and bring your hips forward to stand up.",
      "Finish tall with your hips straight. Touch your free foot down between reps if you need to rebalance.",
      "Complete all reps on one side, then switch legs.",
    ],
    cues: [
      cue("hip-hinge-pattern", "eccentric", "Move from the hip: your hips travel back and your standing knee stays only slightly bent."),
      cue("pelvis-level", "eccentric", "Keep both hip bones pointing at the floor. The hip of your free leg does not rotate up toward the ceiling."),
      cue("straight-body-line", "bottom", "Your trunk and free leg move together as one line, like a seesaw over your standing hip."),
      cue("neutral-spine", "bottom", "Hold a flat back from head to tailbone throughout the rep."),
      cue("feet-planted", "concentric", "Keep the whole standing foot on the floor: heel, big toe and little toe."),
    ],
    commonMistakes: [
      mistake(
        "hip-opening",
        "The hip of your free leg rotates open so your toes point out to the side.",
        "Point the toes of your free foot at the floor and keep your belt line level.",
      ),
      mistake(
        "lower-back-rounding",
        "Reaching the weight toward the floor by rounding your back instead of hinging at the hip.",
        "Stop where your hips stop moving back. The weight only needs to go as low as your hinge takes it.",
      ),
      mistake(
        "losing-balance",
        "Wobbling or hopping on the standing foot on every rep.",
        "Slow the lowering, use a lighter weight, and lightly hold a rack or wall with your free hand while you learn the movement.",
      ),
    ],
  }),

  tutorial("good-morning", {
    setup: [
      "Set the bar in the squat rack at about mid-chest height and set the safety pins or arms just below the lowest point the bar will reach.",
      "Grip the bar evenly and step under it so it rests across your upper back, on muscle rather than on your neck.",
      "Stand up to lift the bar off the hooks, take a short step back, and place your feet about hip to shoulder width apart.",
      "Bend your knees slightly, take a breath in, and tighten your midsection.",
    ],
    execution: [
      "Push your hips back and let your chest tip forward, keeping the bar fixed on your upper back.",
      "Lower until your trunk is as far forward as you can go with a flat back. For many lifters this is somewhere short of parallel to the floor.",
      "Drive your hips forward to stand back up.",
      "Finish standing tall with your hips straight, breathe, and reset before the next rep.",
    ],
    cues: [
      cue(
        "knee-angle-fixed",
        "eccentric",
        "Keep the same slight knee bend on every rep and at every load. In the good morning from 50 to 90% of one-rep max, knee bend increased with load and estimated hamstring length decreased, while hip and lower-back flexion did not change notably.",
        ["vigotsky-2015-good-morning-load-kinematics"],
      ),
      cue("hip-hinge-pattern", "eccentric", "Push your hips back first. Your hips travel behind your heels as your chest comes forward."),
      cue("neutral-spine", "bottom", "Hold a flat back from start to finish. End the descent before your back begins to round."),
      cue("bar-over-midfoot", "bottom", "Keep your weight over the middle of your feet as you hinge, without rocking onto your toes."),
      cue("full-hip-extension", "top", "Finish with your hips straight and your body upright."),
    ],
    commonMistakes: [
      mistake(
        "squatting-the-hinge",
        "Your knees bend further as the bar gets heavier, so the lift drifts toward a squat.",
        "Use a load that lets you keep the same knee angle. In one study, hamstring and lower-back muscle EMG tended to rise with load, but knee bend also increased and estimated hamstring length decreased.",
        ["vigotsky-2015-good-morning-load-kinematics"],
      ),
      mistake(
        "lower-back-rounding",
        "Your back rounds as you reach for extra depth.",
        "Stop where your hips stop moving back and build range gradually with a light bar.",
      ),
      mistake(
        "bar-rolling-up",
        "The bar rolls toward your neck as you lean forward.",
        "Squeeze your shoulder blades together and pull the bar down into your upper back before each rep.",
      ),
    ],
  }),

  tutorial("kettlebell-swing", {
    setup: [
      "Place the kettlebell on the floor a short step in front of you and stand with your feet a little wider than your hips.",
      "Push your hips back, bend your knees slightly, and grip the handle with both hands so the bell tilts toward you.",
      "Flatten your back and pull your shoulders down away from your ears.",
      "Take a breath in and tighten your midsection.",
    ],
    execution: [
      "Hike the bell back between your legs, high on your inner thighs, keeping your forearms against your body.",
      "Snap your hips forward and stand tall. Let the bell float up with your arms relaxed and straight.",
      "At the top, your hips and knees are straight and the bell is at about chest height.",
      "Let the bell fall and hinge only when your arms reconnect with your body, guiding it back between your legs.",
      "After the last rep, let the bell swing back once more and set it down on the floor in front of you.",
    ],
    cues: [
      cue(
        "hip-hinge-pattern",
        "eccentric",
        "Swing by pushing your hips back with only a small knee bend, not by squatting down. The hip-hinge style swing produced greater hamstring EMG than squat-style and double-knee-extension swings.",
        ["del-monte-2020-kettlebell-swing-styles-hamstring-emg"],
      ),
      cue(
        "hip-snap",
        "concentric",
        "Drive the bell with a quick hip extension, then relax as it floats. In a study of a 16 kg swing, the glutes and lower-back muscles showed rapid cycles of activation and relaxation, reaching about 80% of maximum in the glutes and about 50% in the lower-back extensors.",
        ["mcgill-2012-kettlebell-swing-spine-loads"],
      ),
      cue("full-hip-extension", "top", "Stand fully tall at the top: hips and knees straight, ribs down, shoulders over hips."),
      cue("arms-relaxed", "concentric", "Keep your arms long and loose. The bell rises from the hip drive, not from lifting with your shoulders."),
      cue("neutral-spine", "bottom", "Keep your back flat at the bottom of the backswing, with the bell passing above knee height."),
    ],
    commonMistakes: [
      mistake(
        "squatting-the-swing",
        "Dropping straight down with deep knee bend so the bell travels below your knees.",
        "Keep the bell high between your thighs and send your hips back. Your shins stay close to vertical.",
      ),
      mistake(
        "lifting-with-arms",
        "Raising the bell with your shoulders like a front raise.",
        "Use a slightly heavier bell or think of your arms as ropes, and let the bell stop wherever the hip drive sends it.",
      ),
      mistake(
        "excess-lumbar-arch",
        "Leaning back at the top so your hips push past your shoulders.",
        "Finish in a tall standing position with your glutes tight and ribs down, and stop there.",
      ),
      mistake(
        "hinging-too-early",
        "Bending forward as soon as the bell starts to fall, so it pulls you down and forward.",
        "Stay tall until your upper arms touch your ribs, then hinge.",
      ),
    ],
  }),

  tutorial("cable-pull-through", {
    setup: [
      "Set the pulley at its lowest position and attach a rope handle.",
      "Face away from the machine, straddle the cable, and reach between your legs to grip the rope with both hands.",
      "Walk forward until the weight lifts off the stack with your arms straight, and stand with feet a little wider than your hips.",
      "Bend your knees slightly, take a breath in, and tighten your midsection.",
    ],
    execution: [
      "Push your hips back toward the machine and let your hands travel back between your legs.",
      "Stop when your hips cannot go back any further with a flat back.",
      "Drive your hips forward and stand tall, keeping your arms straight so they only carry the rope.",
      "Finish with your hips straight and your glutes tight, then begin the next rep.",
    ],
    cues: [
      cue(
        "hip-hinge-pattern",
        "eccentric",
        "Let the cable pull your hips back while your knees stay only slightly bent. At 50% of estimated one-rep max, the cable pull-through produced lower lower-back and hamstring EMG than the Romanian deadlift.",
        ["dicus-2023-rdl-reverse-hyper-cable-pull-through-emg"],
      ),
      cue("arms-relaxed", "concentric", "Keep your elbows straight and your hands close to your body. Your hips move the weight."),
      cue("full-hip-extension", "top", "Finish standing fully upright with your hips straight."),
      cue("no-lumbar-hyperextension", "top", "End the rep when your hips are straight, without leaning back against the cable."),
      cue("neutral-spine", "bottom", "Keep your back flat as your hips travel back."),
    ],
    commonMistakes: [
      mistake(
        "lifting-with-arms",
        "Pulling the rope forward and up with your arms and shoulders.",
        "Lock your arms straight and keep your hands against your thighs as you stand.",
      ),
      mistake(
        "squatting-the-hinge",
        "Sitting down into a squat instead of reaching your hips back.",
        "Keep your shins close to vertical and think about touching the weight stack with your hips.",
      ),
      mistake(
        "standing-too-close",
        "The weight plates touch down at the bottom of each rep and the cable goes slack.",
        "Take another step away from the machine so the cable stays tight through the whole range.",
      ),
    ],
  }),

  tutorial("back-extension", {
    setup: [
      "Adjust the thigh pad of the Roman chair so its top edge sits just below the crease of your hips, leaving your hips free to bend.",
      "Step on with your heels against the footplate or under the ankle rollers and your thighs on the pad.",
      "Cross your arms over your chest, or hold a plate against your chest for extra load.",
      "Start with your body in a straight line from head to heels.",
    ],
    execution: [
      "Bend at the hips and lower your upper body toward the floor under control.",
      "Go down as far as you can while keeping the same back position.",
      "Squeeze your glutes and hamstrings to raise your trunk until your body is in a straight line again.",
      "Pause briefly at the top, then start the next rep.",
    ],
    cues: [
      cue(
        "hip-hinge-pattern",
        "eccentric",
        "Fold at the hips over the pad, not by curling your spine. At heavy loads, the Roman chair back extension produced higher glute EMG than a seated back extension machine and the highest biceps femoris (outer hamstring) EMG of three hip extension exercises, with no difference in lower-back muscle EMG.",
        ["andersen-2021-rdl-roman-chair-back-extension-emg"],
      ),
      cue(
        "straight-body-line",
        "top",
        "Finish in a straight line from head to heels. Across ten hamstring exercises, this hip extension exercise had the largest ratio of outer-hamstring to inner-hamstring EMG, while the leg curl was among the lowest.",
        ["bourne-2017-exercise-selection-hamstring-activation"],
      ),
      cue("pad-alignment", "setup", "Set the pad just below your hip crease so your hips can bend freely over its edge."),
      cue("no-lumbar-hyperextension", "top", "Stop when your trunk lines up with your legs, without arching up past that line."),
      cue("controlled-lowering", "eccentric", "Lower at a steady pace and turn around smoothly at the bottom."),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "Swinging up past a straight line and arching hard through the lower back.",
        "Finish each rep by squeezing your glutes and stopping when your shoulders, hips and ankles line up.",
      ),
      mistake(
        "pad-too-high",
        "The pad sits across your stomach or hip bones, so you can only bend through your spine.",
        "Lower the pad until its top edge is just under your hip crease.",
      ),
      mistake(
        "using-momentum",
        "Dropping fast and bouncing out of the bottom.",
        "Lower under control, pause for a moment at the bottom, and add load only when you can keep that tempo.",
      ),
    ],
  }),

  tutorial("machine-back-extension", {
    setup: [
      "Adjust the seat so the machine's pivot point lines up with your hip joint.",
      "Sit with your hips at the back of the seat, your feet flat on the footplate, and the seat belt fastened if the machine has one.",
      "Set the back pad so it rests across your upper back, around your shoulder blades.",
      "Choose a start position where you are leaning forward comfortably, and cross your arms over your chest.",
    ],
    execution: [
      "Push back against the pad by extending your hips and trunk until you are leaning slightly back.",
      "Pause briefly at the end of the range.",
      "Return forward slowly until the weight is just above the stack.",
      "Breathe out as you push back and in as you return.",
    ],
    cues: [
      cue("pad-alignment", "setup", "Line up the machine's pivot with your hip joint and place the pad across your upper back."),
      cue(
        "torso-moves-as-unit",
        "concentric",
        "Push back smoothly with your whole trunk. In one comparison at heavy loads, a seated back extension machine produced lower glute EMG than the Roman chair back extension and the Romanian deadlift, while lower-back muscle EMG did not differ between the three.",
        ["andersen-2021-rdl-roman-chair-back-extension-emg"],
      ),
      cue("hips-on-seat", "concentric", "Keep your hips pressed into the back of the seat and your feet flat on the footplate."),
      cue("controlled-lowering", "eccentric", "Return forward slowly, without letting the weight stack pull you down."),
      cue("no-lumbar-hyperextension", "top", "End the rep when you are leaning slightly back, without throwing your head and shoulders further."),
    ],
    commonMistakes: [
      mistake(
        "using-momentum",
        "Throwing your body back against the pad and letting the stack crash on the return.",
        "Lower the weight and take about as long on the return as you do on the push.",
      ),
      mistake(
        "hips-lifting-off-seat",
        "Your hips slide forward or lift off the seat as you push.",
        "Fasten the belt if there is one, press your feet into the plate, and reduce the load.",
      ),
      mistake(
        "partial-range",
        "Moving only through a few degrees in the middle of the range.",
        "Use a load that lets you start from a comfortable forward lean and finish leaning slightly back on every rep.",
      ),
    ],
  }),

  // ---------------- hip thrusts and bridges ----------------
  tutorial("barbell-hip-thrust", {
    setup: [
      "Place a flat bench against a wall or rack so it cannot slide, and sit on the floor with your upper back against its long edge.",
      "Roll the loaded bar over your legs until it sits in the crease of your hips. Use a bar pad or folded mat under the bar.",
      "Plant your feet flat about hip width apart, close enough that your shins will be roughly vertical at the top.",
      "Hold the bar with both hands just outside your hips and rest the bottom of your shoulder blades on the edge of the bench.",
    ],
    execution: [
      "Tuck your chin, tighten your midsection, and push through your whole foot to lift your hips.",
      "Raise your hips until your thighs and trunk form a straight line, level with the floor.",
      "Pause for a moment at the top with your glutes tight.",
      "Lower your hips under control until the plates are just above the floor, or touch lightly, and repeat.",
    ],
    cues: [
      cue(
        "full-hip-extension",
        "top",
        "Lift until your hips are fully straight and your trunk is level. In the barbell hip thrust, the demand on the muscles that extend the hip was significantly greater than at the knee or trunk, and glute EMG was higher than in the back squat at estimated 10-rep-max loads.",
        ["brazil-2021-hip-thrust-biomechanics", "contreras-2015-hip-thrust-vs-squat-emg", "neto-2019-barbell-hip-thrust-review"],
      ),
      cue(
        "foot-position",
        "setup",
        "Place your feet so your shins are about vertical at the top, then adjust to where you feel your glutes working. Changing foot distance and the direction you try to push changed quadriceps, glute and hamstring EMG in one study, which did not establish a single best position.",
        ["collazo-garcia-2020-hip-thrust-variations-emg"],
      ),
      cue("no-lumbar-hyperextension", "top", "Keep your ribs down and chin tucked at the top. The lift comes from the hips, not from arching the lower back."),
      cue("pad-alignment", "setup", "Rest the bottom of your shoulder blades on the bench edge and pivot around that point."),
      cue("knees-track-toes", "concentric", "Keep your knees in line with your toes as you lift, without letting them fall inward."),
      cue("controlled-lowering", "eccentric", "Lower your hips at a steady pace and keep the bar level."),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "Arching your lower back and flaring your ribs to get the bar higher.",
        "Look forward rather than at the ceiling, keep your ribs down, and stop when your hips are straight.",
      ),
      mistake(
        "partial-range",
        "Stopping short of straight hips because the load is too heavy.",
        "Use a load you can lift to a level trunk on every rep and hold for a moment at the top.",
      ),
      mistake(
        "feet-too-far",
        "Your feet are so far forward or so close that your shins are well off vertical at the top.",
        "Check your shin angle at the top of a light rep and move your feet until your shins are about vertical.",
      ),
      mistake(
        "assuming-more-emg-means-more-growth",
        "Treating the hip thrust as a replacement for squats because the glutes feel it more.",
        "Use both if they suit your program. In one training study, nine weeks of hip thrust or back squat training produced similar glute growth, the squat produced more front-thigh and inner-thigh growth, and higher glute EMG in the hip thrust did not consistently predict growth.",
        ["plotkin-2023-hip-thrust-vs-squat-hypertrophy"],
      ),
    ],
  }),

  tutorial("machine-hip-thrust", {
    setup: [
      "Sit on the machine with your upper back against the back pad, so the pad supports you at about the bottom of your shoulder blades.",
      "Position the belt or padded bar across the crease of your hips and tighten it so it sits snug.",
      "Place your feet flat on the footplate about hip width apart, where your shins will be roughly vertical at the top.",
      "Hold the handles, lift your hips slightly, and release the safety lever.",
    ],
    execution: [
      "Tuck your chin, tighten your midsection, and push through your whole foot to lift your hips.",
      "Raise your hips until your thighs and trunk form a straight line.",
      "Pause for a moment at the top with your glutes tight.",
      "Lower under control to the bottom of the range, and re-engage the safety lever after the last rep.",
    ],
    cues: [
      cue(
        "full-hip-extension",
        "top",
        "Lift until your hips are fully straight. In the barbell version of the hip thrust, the demand on the muscles that extend the hip was significantly greater than at the knee or trunk. The machine version has not been studied separately in the sources used here.",
        ["brazil-2021-hip-thrust-biomechanics"],
      ),
      cue("pad-alignment", "setup", "Set the belt or pad in your hip crease, not across your stomach or thighs."),
      cue("foot-position", "setup", "Place your feet so your shins are about vertical at the top of the rep."),
      cue("no-lumbar-hyperextension", "top", "Keep your ribs down and chin tucked at the top, without arching your lower back."),
      cue("controlled-lowering", "eccentric", "Lower your hips at a steady pace all the way to the bottom of the range."),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "Arching your back and pushing your ribs up to finish the rep.",
        "Keep your chin tucked and stop when your hips are straight.",
      ),
      mistake(
        "partial-range",
        "Short, fast reps that never reach straight hips.",
        "Reduce the load and pause for a moment at the top of every rep.",
      ),
      mistake(
        "heels-lifting",
        "Pushing through your toes so your heels come off the footplate.",
        "Move your feet slightly further away and keep your whole foot flat on the plate.",
      ),
    ],
  }),

  tutorial("dumbbell-hip-thrust", {
    setup: [
      "Use a flat bench, or an adjustable bench set flat, and brace it against a wall or rack so it cannot slide.",
      "Sit on the floor with your upper back against the long edge of the bench and place one dumbbell lengthwise across the crease of your hips.",
      "Hold the dumbbell in place with both hands. A folded towel under it makes it more comfortable.",
      "Plant your feet flat about hip width apart, close enough that your shins will be roughly vertical at the top.",
    ],
    execution: [
      "Tuck your chin, tighten your midsection, and push through your whole foot to lift your hips.",
      "Raise your hips until your thighs and trunk form a straight line, level with the floor.",
      "Pause for a moment at the top with your glutes tight.",
      "Lower your hips under control to just above the floor and repeat.",
    ],
    cues: [
      cue(
        "full-hip-extension",
        "top",
        "Lift until your hips are fully straight and your trunk is level. A review of barbell hip thrust studies found glute and outer-hamstring EMG higher than in the squat. The dumbbell version was not studied separately in the sources used here.",
        ["neto-2019-barbell-hip-thrust-review"],
      ),
      cue(
        "foot-position",
        "setup",
        "Start with your shins about vertical at the top, then adjust. In the barbell hip thrust, changing foot distance and the direction of push changed quadriceps, glute and hamstring EMG.",
        ["collazo-garcia-2020-hip-thrust-variations-emg"],
      ),
      cue("pad-alignment", "setup", "Rest the bottom of your shoulder blades on the bench edge and pivot around that point."),
      cue("no-lumbar-hyperextension", "top", "Keep your ribs down and chin tucked at the top, without arching your lower back."),
      cue("controlled-lowering", "eccentric", "Lower your hips at a steady pace and keep the dumbbell still on your hips."),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "Arching your lower back and looking at the ceiling to finish the rep.",
        "Look forward, keep your ribs down, and stop when your hips are straight.",
      ),
      mistake(
        "partial-range",
        "Stopping short of straight hips.",
        "Use a dumbbell you can lift to a level trunk and hold for a moment on every rep. When the dumbbell gets awkward to hold, the barbell or machine version lets you keep adding load.",
      ),
      mistake(
        "bench-sliding",
        "The bench moves or your back slides up and down the pad.",
        "Brace the bench against something solid and keep the same point of your upper back on its edge.",
      ),
    ],
  }),

  tutorial("glute-bridge", {
    setup: [
      "Lie on your back on the floor with your knees bent and your feet flat, about hip width apart.",
      "Bring your heels close enough that your fingertips can almost touch them.",
      "Rest your arms on the floor by your sides with your palms down.",
      "Flatten your lower back gently toward the floor and tighten your midsection.",
    ],
    execution: [
      "Push through your whole foot and lift your hips off the floor.",
      "Raise your hips until your knees, hips and shoulders form a straight line.",
      "Pause for a moment at the top with your glutes tight.",
      "Lower your hips under control until they touch the floor lightly, and repeat.",
    ],
    cues: [
      cue(
        "full-hip-extension",
        "top",
        "Lift until your knees, hips and shoulders are in one line. In a fine-wire EMG study, the side-of-hip and upper glute muscles were both more active than the tensor fasciae latae (a small muscle at the front of the hip) during bridging.",
        ["selkowitz-2013-gluteal-vs-tfl-fine-wire"],
      ),
      cue("no-lumbar-hyperextension", "top", "Keep your ribs down at the top. Your hips rise, but your lower back does not arch."),
      cue("feet-planted", "concentric", "Keep your whole foot on the floor and your knees in line with your toes."),
      cue("pelvis-level", "top", "Keep both sides of your pelvis at the same height, without tilting or twisting."),
      cue("controlled-lowering", "eccentric", "Lower your hips slowly, one smooth movement to the floor."),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "Pushing your stomach toward the ceiling and arching your back at the top.",
        "Tuck your tailbone under slightly before you lift and stop when your hips are straight.",
      ),
      mistake(
        "heels-too-far",
        "Your feet are far from your hips, so you mostly feel the back of your thighs.",
        "Slide your heels closer until your shins are about vertical at the top.",
      ),
      mistake(
        "too-easy-to-progress",
        "Doing very long sets of fast bodyweight bridges once they have become easy.",
        "Pause at the top of each rep, then move to a single-leg bridge or a loaded hip thrust. In one EMG study of bodyweight exercises, the two-leg bridge stayed below the level the authors associated with a strengthening stimulus.",
        ["ekstrom-2007-core-hip-rehab-exercises-emg"],
      ),
    ],
  }),

  // ---------------- kickbacks ----------------
  tutorial("machine-glute-kickback", {
    setup: [
      "Adjust the chest or forearm pad so you can lean on it with your hips bent and your back flat.",
      "Stand on the platform with one foot and place the sole of the other foot flat against the footplate, or the back of your leg against the roller, depending on the machine.",
      "Hold the handles and tighten your midsection.",
      "Start with the working knee bent and pulled forward under your hip.",
    ],
    execution: [
      "Push the plate back and up by straightening your hip, driving through your heel.",
      "Stop when your thigh is in line with your trunk or your hip cannot extend further.",
      "Pause briefly, then return under control until the weight is just above the stack.",
      "Complete all reps on one side, then switch legs.",
    ],
    cues: [
      cue("full-hip-extension", "top", "Push back until your thigh lines up with your trunk."),
      cue("no-lumbar-hyperextension", "top", "End the rep when your hip runs out of extension. Your lower back keeps the same shape throughout."),
      cue("pelvis-level", "concentric", "Keep both hip bones facing the floor, without opening the working hip out to the side."),
      cue("torso-still", "concentric", "Keep your chest on the pad and your trunk still while the leg moves."),
      cue("controlled-lowering", "eccentric", "Bring the leg forward slowly, without letting the stack drop."),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "Arching your lower back to swing the leg higher.",
        "Reduce the load, tighten your midsection, and stop where your hip stops.",
      ),
      mistake(
        "hip-opening",
        "Twisting your pelvis so the working hip rotates up and out.",
        "Keep your toes pointing down and your belt line level.",
      ),
      mistake(
        "using-momentum",
        "Kicking fast and letting the plate fling back.",
        "Push smoothly, pause at the top, and take your time on the return.",
      ),
    ],
  }),

  tutorial("cable-glute-kickback", {
    setup: [
      "Set the pulley at its lowest position and attach an ankle strap.",
      "Fasten the strap around one ankle and face the machine.",
      "Step back until the weight lifts off the stack, hold the frame with both hands, and lean your trunk forward a little.",
      "Stand on the other leg with that knee slightly bent and tighten your midsection.",
    ],
    execution: [
      "Sweep the strapped leg straight back by extending your hip, keeping the knee nearly straight.",
      "Stop when your hip cannot extend further without your lower back moving.",
      "Pause briefly, then return the leg under control until your foot is beside or just in front of the standing foot.",
      "Complete all reps on one side, then switch legs.",
    ],
    cues: [
      cue("full-hip-extension", "top", "Move the leg back as far as the hip allows with your trunk still."),
      cue("no-lumbar-hyperextension", "top", "End the rep when your hip runs out of extension. Your lower back keeps the same shape throughout."),
      cue("pelvis-level", "concentric", "Keep your hips square to the machine, with both hip bones facing forward."),
      cue("torso-still", "concentric", "Hold the same forward lean from start to finish."),
      cue("controlled-lowering", "eccentric", "Let the leg return slowly and keep tension on the cable at the front."),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "Arching your lower back and tipping your chest down to get the leg higher.",
        "Use less weight and treat the height your hip reaches on its own as the end of the rep.",
      ),
      mistake(
        "swinging-torso",
        "Rocking your trunk back and forth to throw the weight.",
        "Brace against the frame, slow down, and pause for a moment at the back.",
      ),
      mistake(
        "hip-opening",
        "Turning your foot and hip outward so the leg travels out to the side.",
        "Point your toes at the floor and kick straight behind you.",
      ),
    ],
  }),

  tutorial("quadruped-hip-extension", {
    setup: [
      "Kneel on all fours on the floor or a mat, with your hands under your shoulders and your knees under your hips.",
      "Set your back flat like a tabletop and look at the floor just in front of your hands.",
      "Tighten your midsection and shift a little weight onto one knee without leaning to that side.",
    ],
    execution: [
      "Keeping the knee bent, lift one leg behind you so the sole of your foot moves toward the ceiling.",
      "Stop when your thigh is in line with your trunk.",
      "Pause briefly with your glute tight.",
      "Lower the knee back under your hip without resting it on the floor, and repeat. Complete all reps, then switch legs.",
    ],
    cues: [
      cue(
        "full-hip-extension",
        "top",
        "Lift until your thigh is level with your trunk. In a fine-wire EMG study, the side-of-hip and upper glute muscles were both more active than the tensor fasciae latae (a small muscle at the front of the hip) during quadruped hip extension.",
        ["selkowitz-2013-gluteal-vs-tfl-fine-wire"],
      ),
      cue(
        "torso-still",
        "concentric",
        "Keep your back still and move only at the hip. In a spine-modelling study, single-leg extension with the spine held still gave low modelled lower-back load and mild back-muscle activity.",
        ["callaghan-1998-extensor-exercises-spine-load"],
      ),
      cue("pelvis-level", "concentric", "Keep both hip bones facing the floor. A glass of water on your lower back would stay upright."),
      cue("no-lumbar-hyperextension", "top", "End the lift where your hip stops, without letting your lower back sag toward the floor."),
      cue("wrists-stacked", "setup", "Keep your hands under your shoulders and your elbows straight."),
    ],
    commonMistakes: [
      mistake(
        "excess-lumbar-arch",
        "Your lower back dips as the leg lifts higher.",
        "Lift only until your thigh is level with your trunk and keep your midsection tight.",
      ),
      mistake(
        "hip-opening",
        "Your pelvis rotates so the lifted hip points toward the ceiling.",
        "Keep your weight centered between both hands and keep the lifted knee pointing straight down.",
      ),
      mistake(
        "using-momentum",
        "Swinging the leg up and down quickly.",
        "Take a slow count up, pause, and a slow count down. Add an ankle weight or band when this becomes easy.",
      ),
    ],
  }),

  // ---------------- knee flexion (hamstrings) ----------------
  tutorial("seated-leg-curl", {
    setup: [
      "Adjust the backrest so the backs of your knees sit at the front edge of the seat and your knee joint lines up with the machine's pivot point.",
      "Set the lower roller so it rests on the back of your lower legs, just above your heels.",
      "Lower the thigh pad until it holds your thighs firmly down, just above your knees.",
      "Sit back against the backrest and hold the handles.",
    ],
    execution: [
      "Bend your knees and pull the roller down and back under the seat as far as it will go.",
      "Pause briefly at the bottom with your hamstrings tight.",
      "Let your legs straighten under control until your knees are nearly straight.",
      "Breathe out as you curl and in as you return.",
    ],
    cues: [
      cue(
        "hips-flexed-seated",
        "setup",
        "Sit upright against the backrest so your hips stay bent throughout. After 12 weeks, seated leg curl training increased hamstring muscle volume more than lying leg curl training.",
        ["maeo-2021-seated-vs-prone-leg-curl-hypertrophy"],
      ),
      cue("pad-alignment", "setup", "Line up your knee joint with the machine's pivot and place the roller just above your heels."),
      cue("full-range-of-motion", "bottom", "Curl until the roller is as far under the seat as the machine allows, then return to nearly straight knees."),
      cue("controlled-lowering", "eccentric", "Let the roller rise slowly, taking at least as long as the curl."),
      cue("hips-on-seat", "concentric", "Keep your hips and back against the seat and your thighs under the pad."),
    ],
    commonMistakes: [
      mistake(
        "hips-lifting-off-seat",
        "Your hips slide forward or lift as you curl.",
        "Tighten the thigh pad, hold the handles, and reduce the load.",
      ),
      mistake(
        "partial-range",
        "Curling only through the middle of the range.",
        "Use a load that lets you start with nearly straight knees and finish with the roller fully under the seat.",
      ),
      mistake(
        "using-momentum",
        "Kicking the roller down and letting it snap back up.",
        "Start each rep smoothly from a still position and control the return.",
      ),
    ],
  }),

  tutorial("lying-leg-curl", {
    setup: [
      "Adjust the roller so it rests on the back of your lower legs, just above your heels.",
      "Lie face down with your knees just off the edge of the bench, so your knee joint lines up with the machine's pivot point.",
      "Hold the handles and press your hips into the bench.",
      "Start with your knees nearly straight and the weight just lifted off the stack.",
    ],
    execution: [
      "Bend your knees and curl the roller toward the back of your thighs.",
      "Pause briefly at the top with your hamstrings tight.",
      "Lower the roller under control until your knees are nearly straight.",
      "Breathe out as you curl and in as you lower.",
    ],
    cues: [
      cue("pad-alignment", "setup", "Line up your knee joint with the machine's pivot and place the roller just above your heels."),
      cue("hips-down", "concentric", "Keep the front of your hips pressed into the bench for the whole rep."),
      cue(
        "full-range-of-motion",
        "top",
        "Curl as far as the machine allows and return to nearly straight knees. Across ten hamstring exercises, the leg curl had one of the lowest ratios of outer-hamstring (biceps femoris) to inner-hamstring EMG, while the 45-degree hip extension had the largest.",
        ["bourne-2017-exercise-selection-hamstring-activation"],
      ),
      cue("controlled-lowering", "eccentric", "Lower the roller slowly, taking at least as long as the curl."),
      cue("head-neutral", "setup", "Rest your forehead or one cheek on the bench and keep your neck relaxed."),
    ],
    commonMistakes: [
      mistake(
        "hips-lifting",
        "Your hips rise off the bench as you curl, so your lower back arches.",
        "Reduce the load, squeeze your glutes lightly, and keep your hip bones on the pad.",
      ),
      mistake(
        "partial-range",
        "Stopping the curl halfway or never straightening your knees between reps.",
        "Use a load that lets you cover the full range. In a meta-analysis of range-of-motion studies, full range training gave greater strength and lower-limb muscle growth than partial range.",
        ["pallares-2021-range-of-motion"],
      ),
      mistake(
        "choosing-only-lying",
        "Always using the lying machine when a seated leg curl is also available.",
        "Include the seated version if your gym has one. In a 12-week study, seated leg curl training increased hamstring muscle volume more than lying leg curl training.",
        ["maeo-2021-seated-vs-prone-leg-curl-hypertrophy"],
      ),
    ],
  }),

  tutorial("nordic-hamstring-curl", {
    setup: [
      "Kneel on a mat or pad with your knees about hip width apart.",
      "Anchor your ankles: have a partner hold them down, or hook your heels under something heavy and stable.",
      "Kneel tall with your hips straight, so your body forms one line from knees to shoulders.",
      "Hold your hands in front of your chest, ready to catch yourself.",
    ],
    execution: [
      "Lean forward from the knees as slowly as you can, keeping your hips straight.",
      "Resist with your hamstrings for as long as possible as you get closer to the floor.",
      "When you can no longer hold, catch yourself with your hands in a push-up position.",
      "Push off the floor with your hands and pull yourself back up to tall kneeling.",
    ],
    cues: [
      cue(
        "controlled-lowering",
        "eccentric",
        "Lower as slowly as you can for as far as you can. Across 15 studies, injury-prevention programs that included the Nordic hamstring exercise had about half the hamstring injury rate of control groups. That finding is about whole injury-prevention programs that included the exercise.",
        ["van-dyk-2019-nordic-hamstring-meta-analysis"],
      ),
      cue("straight-body-line", "eccentric", "Keep one straight line from knees to shoulders. Your hips do not bend as you lean."),
      cue("full-hip-extension", "setup", "Start with your hips straight and your glutes lightly tight."),
      cue("soft-landing", "bottom", "Catch yourself with both hands and bend your elbows to absorb the landing."),
      cue(
        "hamstrings-loaded",
        "eccentric",
        "Feel the back of your thighs doing the braking. In an imaging study, the Nordic preferentially recruited the semitendinosus, one of the inner hamstrings, while hip extension exercises selectively activated the long hamstrings.",
        ["bourne-2017-exercise-selection-hamstring-activation"],
      ),
    ],
    commonMistakes: [
      mistake(
        "hips-bending",
        "Folding at the hips so your backside sticks out as you lower.",
        "Squeeze your glutes and keep your hips forward. Lower a shorter distance if you have to.",
      ),
      mistake(
        "dropping-fast",
        "Falling to the floor after only a small lean.",
        "Hold a band anchored above you, or lower toward a bench or box, so you can control more of the range. Build up the number of reps gradually.",
      ),
      mistake(
        "excess-lumbar-arch",
        "Arching your lower back and leading with your chest.",
        "Keep your ribs down and your trunk rigid, as in a plank.",
      ),
    ],
  }),

  tutorial("glute-ham-raise", {
    setup: [
      "Adjust the footplate so that, with your feet secured between the rollers, your knees rest on or just behind the main pad.",
      "Press your feet flat against the footplate with your ankles locked under the rollers.",
      "Start upright with your trunk vertical, knees bent and hips straight.",
      "Cross your arms over your chest and tighten your midsection.",
    ],
    execution: [
      "Lower your body forward by straightening your knees, keeping your hips straight, until your body is level with the floor.",
      "Pull yourself back up by bending your knees and pressing your toes into the footplate.",
      "Finish upright with your trunk vertical.",
      "Keep one straight line from knees to shoulders throughout.",
    ],
    cues: [
      cue(
        "straight-body-line",
        "eccentric",
        "Keep your hips straight so your knees do the bending. In a comparison of four hamstring exercises at heavy loads, hamstring EMG was highest in the glute-ham raise and the Romanian deadlift, and the semitendinosus (an inner hamstring) was more active than the biceps femoris in all four.",
        ["mcallister-2014-hamstring-exercise-emg"],
      ),
      cue("pad-alignment", "setup", "Set the footplate so your knees sit on or just behind the pad, not far in front of it."),
      cue("controlled-lowering", "eccentric", "Lower at a steady pace until your body is level with the floor."),
      cue("feet-planted", "concentric", "Keep your feet pressed flat into the footplate as you pull up."),
      cue("no-lumbar-hyperextension", "concentric", "Keep your ribs down and trunk rigid as you rise, without arching your lower back."),
    ],
    commonMistakes: [
      mistake(
        "hips-bending",
        "Bending at the hips on the way up, turning the lift into a back extension.",
        "Keep your glutes tight and hips forward. Push off the handles or floor with your hands for assistance if you cannot rise with straight hips.",
      ),
      mistake(
        "partial-range",
        "Lowering only a short way before pulling back up.",
        "Use hand assistance or a band so you can reach a level body position on each rep.",
      ),
      mistake(
        "dropping-fast",
        "Falling quickly through the lowering phase.",
        "Slow the descent and stop the set when you can no longer control it.",
      ),
    ],
  }),

  tutorial("stability-ball-leg-curl", {
    setup: [
      "Lie on your back on the floor with your arms out at your sides, palms down.",
      "Place your heels and lower calves on top of the stability ball with your legs straight.",
      "Tighten your midsection and lift your hips so your body forms a straight line from shoulders to heels.",
    ],
    execution: [
      "Bend your knees and roll the ball toward you with your heels, keeping your hips lifted.",
      "Stop when your feet are flat on the ball and your knees are fully bent.",
      "Straighten your legs slowly to roll the ball back out.",
      "Keep your hips off the floor until the set is finished.",
    ],
    cues: [
      cue("straight-body-line", "eccentric", "Hold a straight line from shoulders to heels whenever your legs are straight."),
      cue("hips-up", "concentric", "Your hips rise as the ball rolls in, so knees, hips and shoulders stay in one line."),
      cue("pelvis-level", "concentric", "Keep both hips at the same height and the ball rolling in a straight line."),
      cue("controlled-lowering", "eccentric", "Roll the ball out slowly until your knees are straight."),
      cue("full-range-of-motion", "bottom", "Curl until your feet are flat on the ball and your heels are close to your hips."),
    ],
    commonMistakes: [
      mistake(
        "hips-sagging",
        "Your hips drop toward the floor as the ball rolls in or out.",
        "Squeeze your glutes and lift your hips before each curl. Hold the lifted bridge without curling until you can keep it steady.",
      ),
      mistake(
        "ball-wandering",
        "The ball drifts to one side.",
        "Press down evenly through both heels, spread your arms wider on the floor, and slow down.",
      ),
      mistake(
        "excess-lumbar-arch",
        "Arching your lower back to get your hips higher.",
        "Keep your ribs down and stop lifting when your knees, hips and shoulders line up.",
      ),
    ],
  }),

  // ---------------- hip abduction ----------------
  tutorial("machine-hip-abduction", {
    setup: [
      "Sit with your hips at the back of the seat and your back against the pad.",
      "Place your feet on the footrests and the outside of your knees or lower thighs against the pads.",
      "Use the range lever to bring the pads in until your knees are close together.",
      "Hold the handles and sit tall.",
    ],
    execution: [
      "Push your knees apart against the pads as far as your hips allow.",
      "Pause briefly at the widest point.",
      "Bring your knees back together slowly, stopping just before the weight touches the stack.",
      "Breathe out as you push and in as you return.",
    ],
    cues: [
      cue("pad-alignment", "setup", "Place the pads on the outside of your knees or lower thighs, the same spot on both legs."),
      cue("full-range-of-motion", "top", "Open your legs as wide as your hips comfortably allow on every rep."),
      cue("controlled-lowering", "eccentric", "Bring your knees together slowly, without letting the stack slam."),
      cue("hips-on-seat", "concentric", "Keep your hips at the back of the seat and both sides of your pelvis down."),
      cue("torso-still", "concentric", "Hold the same trunk position throughout the set, without rocking."),
    ],
    commonMistakes: [
      mistake(
        "using-momentum",
        "Throwing your knees apart and letting the pads crash back.",
        "Lower the load, start each rep from a still position, and pause for a moment at the widest point.",
      ),
      mistake(
        "partial-range",
        "Small pulses in the middle of the range.",
        "Use a load that lets you return almost to the start and open fully on every rep.",
      ),
      mistake(
        "hips-lifting-off-seat",
        "Sliding forward or lifting your hips off the seat to push harder.",
        "Hold the handles, sit back, and reduce the load.",
      ),
    ],
  }),

  tutorial("cable-hip-abduction", {
    setup: [
      "Set the pulley at its lowest position and attach an ankle strap.",
      "Stand side-on to the machine and fasten the strap around the ankle that is further from it.",
      "Hold the frame with the hand nearest the machine and step away until the weight lifts off the stack.",
      "Stand tall on the inside leg with that knee slightly bent, and let the strapped foot rest just in front of or beside it.",
    ],
    execution: [
      "Lift the strapped leg straight out to the side, leading with your heel.",
      "Stop when your pelvis would have to tilt to go higher.",
      "Pause briefly, then lower the leg slowly back to the start.",
      "Complete all reps on one side, then turn around and switch legs.",
    ],
    cues: [
      cue(
        "leg-moves-sideways",
        "concentric",
        "Lift the leg directly out to the side with your toes pointing forward. A review of EMG studies found standing hip abduction against elastic resistance at the ankle among the exercises with the highest side-of-hip (gluteus medius) activity. The cable version was not tested in that review.",
        ["macadam-2015-gluteal-emg-abduction-review"],
      ),
      cue("pelvis-level", "concentric", "Keep your belt line level and both hip bones facing forward."),
      cue("torso-still", "concentric", "Stay upright, without leaning toward the machine as the leg lifts."),
      cue("controlled-lowering", "eccentric", "Lower the leg slowly and keep tension on the cable at the bottom."),
      cue("standing-leg-steady", "concentric", "Keep the standing knee slightly bent and pointing forward over your toes."),
    ],
    commonMistakes: [
      mistake(
        "swinging-torso",
        "Leaning your trunk toward the machine to throw the leg higher.",
        "Reduce the load and lift only as high as you can with your trunk upright.",
      ),
      mistake(
        "hip-opening",
        "Turning your toes out and letting the leg travel forward, so the front of the hip takes over.",
        "Point your toes straight ahead and lead with your heel, moving the leg slightly behind the line of your body if needed.",
      ),
      mistake(
        "using-momentum",
        "Swinging the leg quickly and letting the cable pull it back.",
        "Pause at the top and take your time on the way down.",
      ),
    ],
  }),

  tutorial("side-lying-hip-abduction", {
    setup: [
      "Lie on your side on the floor or a mat, with your head resting on your lower arm.",
      "Bend your bottom knee for balance and keep your top leg straight, in line with your trunk.",
      "Stack your hips one above the other and rest your top hand on the floor in front of you.",
      "Point the toes of your top foot forward or slightly down.",
    ],
    execution: [
      "Lift your top leg toward the ceiling, leading with your heel.",
      "Stop when your pelvis starts to tilt or roll.",
      "Pause briefly at the top.",
      "Lower the leg slowly until it almost touches the bottom leg. Complete all reps, then switch sides.",
    ],
    cues: [
      cue(
        "toes-forward",
        "concentric",
        "Keep your toes pointing forward or slightly toward the floor, not up at the ceiling. In isometric tests, turning the hip inward gave greater side-of-hip (gluteus medius) EMG than a neutral or outward-turned hip, and turning it outward increased EMG in the tensor fasciae latae, a small muscle at the front of the hip.",
        ["lee-2013-hip-rotation-side-lying-abduction", "lee-2014-hip-rotation-gmed-weakness"],
      ),
      cue(
        "leg-in-line",
        "concentric",
        "Lift the leg in line with your trunk or slightly behind it. Side-lying hip abduction produced the highest gluteus medius EMG of 12 exercises in one study, and reviews of EMG studies place it among the exercises with the highest gluteus medius activity.",
        ["distefano-2009-gluteal-activation-exercises", "macadam-2015-gluteal-emg-abduction-review", "moore-2020-gluteus-medius-minimus-meta-analysis"],
      ),
      cue("pelvis-level", "concentric", "Keep your hips stacked. Your top hip does not roll backward as the leg lifts."),
      cue("torso-still", "concentric", "Keep your trunk still and your waist long on the top side."),
      cue("controlled-lowering", "eccentric", "Lower the leg slowly without resting it between reps."),
    ],
    commonMistakes: [
      mistake(
        "toes-turning-up",
        "Your top leg rolls outward so your toes point at the ceiling.",
        "Turn your toes forward or slightly down and lead with your heel. With a neutral hip, gluteus medius EMG exceeded tensor fasciae latae EMG in side-lying abduction, and when outward rotation was added the pattern reversed.",
        ["mcbeth-2012-side-lying-hip-exercises"],
      ),
      mistake(
        "hip-rolling-back",
        "Your top hip rolls backward and the leg drifts in front of your body.",
        "Lie with your back against a wall and slide your heel up the wall.",
      ),
      mistake(
        "using-momentum",
        "Swinging the leg up as high as possible and dropping it.",
        "Lift only until your pelvis would move, pause, and lower slowly.",
      ),
    ],
  }),

  tutorial("banded-lateral-walk", {
    setup: [
      "Put a loop band around both legs: above the knees, around the ankles, or around the balls of your feet.",
      "Stand with your feet about hip width apart so the band is already tight.",
      "Bend your hips and knees into a partial squat with your chest up.",
      "Point both feet straight ahead and tighten your midsection.",
    ],
    execution: [
      "Step one foot out to the side against the band, keeping your toes pointing forward.",
      "Follow slowly with the other foot until your feet are hip width apart again, keeping the band tight.",
      "Stay at the same height for the whole set.",
      "Take the planned number of steps in one direction, then the same number back the other way.",
    ],
    cues: [
      cue(
        "band-position",
        "setup",
        "Choose the band position to set the difficulty. In EMG studies of band walks and resisted side steps, side-of-hip (gluteus medius) EMG rose as the band moved from the knees to the ankles to the feet, while tensor fasciae latae EMG (a small muscle at the front of the hip) rose only from the knees to the ankles.",
        ["cambridge-2012-band-placement-gluteal", "lewis-2018-side-step-band-position"],
      ),
      cue(
        "partial-squat-posture",
        "concentric",
        "Stay in a partial squat as you step. During resisted side stepping with an ankle band, glute EMG was higher and tensor fasciae latae EMG lower in a squat posture than standing upright.",
        ["berry-2015-side-step-posture"],
      ),
      cue(
        "both-directions",
        "concentric",
        "Walk the same distance in both directions. In the same side-stepping study, the hip abductors were more active in the standing leg than in the leg that stepped out.",
        ["berry-2015-side-step-posture"],
      ),
      cue("knees-track-toes", "concentric", "Keep each knee over the toes of that foot, without letting the band pull your knees inward."),
      cue("band-stays-tight", "eccentric", "Keep your feet at least hip width apart so the band never goes slack."),
      cue("torso-still", "concentric", "Keep your shoulders level and your trunk upright, without rocking side to side."),
    ],
    commonMistakes: [
      mistake(
        "knees-caving",
        "Your knees drop inward, especially on the trailing leg.",
        "Use a lighter band or move it higher up your legs, and press both knees out over your toes.",
      ),
      mistake(
        "swinging-torso",
        "Leaning your trunk away to throw each step.",
        "Take smaller steps and keep your shoulders level over your hips.",
      ),
      mistake(
        "feet-snapping-together",
        "The trailing foot snaps in and the band goes slack between steps.",
        "Bring the trailing foot in slowly and stop at hip width.",
      ),
      mistake(
        "expecting-glute-max-work",
        "Relying on band walks as your main exercise for the large glute muscle.",
        "Keep hip thrusts, squats or deadlifts in your program as well. In one EMG study, the lateral band walk produced low gluteus maximus EMG (27% of maximum).",
        ["distefano-2009-gluteal-activation-exercises"],
      ),
    ],
  }),

  // ---------------- hip adduction ----------------
  tutorial("machine-hip-adduction", {
    setup: [
      "Sit with your hips at the back of the seat and your back against the pad.",
      "Place your feet on the footrests and the inside of your knees or lower thighs against the pads.",
      "Use the range lever to set the pads as wide as you can sit comfortably, with a light stretch in your inner thighs.",
      "Hold the handles and sit tall.",
    ],
    execution: [
      "Squeeze your knees together until the pads meet or nearly meet.",
      "Pause briefly with your inner thighs tight.",
      "Let your legs open slowly back to the start position.",
      "Breathe out as you squeeze and in as you return.",
    ],
    cues: [
      cue("pad-alignment", "setup", "Place the pads on the inside of your knees or lower thighs, the same spot on both legs."),
      cue("full-range-of-motion", "bottom", "Start each rep from the open position you set, then bring the pads all the way together."),
      cue("controlled-lowering", "eccentric", "Let your legs open slowly, without letting the weight pull them apart."),
      cue("hips-on-seat", "concentric", "Keep your hips at the back of the seat and both sides of your pelvis down."),
      cue("torso-still", "concentric", "Hold the same trunk position throughout the set, without rocking forward."),
    ],
    commonMistakes: [
      mistake(
        "start-too-wide",
        "Setting the start position wider than your hips comfortably allow.",
        "Begin with a narrower setting and widen it over several sessions as the position becomes comfortable.",
      ),
      mistake(
        "using-momentum",
        "Slamming the pads together and letting them spring apart.",
        "Lower the load, squeeze smoothly, and take your time on the way out.",
      ),
      mistake(
        "partial-range",
        "Short reps near the closed position only.",
        "Use a load that lets you return to your start position on every rep.",
      ),
    ],
  }),

  tutorial("cable-hip-adduction", {
    setup: [
      "Set the pulley at its lowest position and attach an ankle strap.",
      "Stand side-on to the machine and fasten the strap around the ankle that is nearer to it.",
      "Step away until the weight lifts off the stack and your strapped leg is held out toward the machine.",
      "Stand tall on the outside leg and hold the frame or a support for balance.",
    ],
    execution: [
      "Pull the strapped leg across in front of your standing leg, keeping the knee straight.",
      "Stop when the leg has crossed just past the midline of your body.",
      "Pause briefly, then let the leg move slowly back out toward the machine.",
      "Complete all reps on one side, then turn around and switch legs.",
    ],
    cues: [
      cue(
        "leg-crosses-midline",
        "concentric",
        "Sweep the leg across your body until it passes your standing leg. In an EMG comparison of eight hip adduction exercises, hip adduction against an elastic band was identified as a high-intensity exercise for the adductor longus, an inner-thigh muscle. The cable version was not tested.",
        ["serner-2014-adductor-longus-eight-exercises-emg"],
      ),
      cue("pelvis-level", "concentric", "Keep your hips square and level, without rotating your pelvis to follow the leg."),
      cue("torso-still", "concentric", "Stay upright, without leaning away from the machine."),
      cue("controlled-lowering", "eccentric", "Let the leg travel back out slowly and keep tension on the cable."),
      cue("standing-leg-steady", "concentric", "Keep the standing knee slightly bent and pointing forward over your toes."),
    ],
    commonMistakes: [
      mistake(
        "pelvis-rotating",
        "Your hips turn toward the direction of the pull, so the movement comes from twisting.",
        "Keep both hip bones facing forward and move only the leg.",
      ),
      mistake(
        "swinging-torso",
        "Leaning your trunk away from the machine to move the weight.",
        "Reduce the load and hold the support so your trunk stays upright.",
      ),
      mistake(
        "partial-range",
        "Standing so close that the leg only moves a short distance.",
        "Step further from the machine so the leg starts out to the side with the cable tight.",
      ),
    ],
  }),

  tutorial("side-lying-hip-adduction", {
    setup: [
      "Lie on your side on the floor or a mat, with your head resting on your lower arm.",
      "Keep your bottom leg straight, in line with your trunk.",
      "Bend your top knee and place that foot flat on the floor in front of or behind your bottom leg.",
      "Stack your hips one above the other and rest your top hand on the floor in front of you.",
    ],
    execution: [
      "Lift your bottom leg off the floor, leading with the inside edge of your foot.",
      "Raise it as high as you can without your hips rolling.",
      "Pause briefly at the top.",
      "Lower the leg slowly until it almost touches the floor. Complete all reps, then switch sides.",
    ],
    cues: [
      cue("leg-in-line", "concentric", "Keep the bottom leg straight and in line with your trunk as it lifts."),
      cue("toes-forward", "concentric", "Keep your knee and toes pointing forward, so the inside of your foot faces the ceiling."),
      cue("pelvis-level", "concentric", "Keep your hips stacked, without rolling backward as the leg lifts."),
      cue("controlled-lowering", "eccentric", "Lower the leg slowly and stop just above the floor."),
      cue("torso-still", "concentric", "Keep your trunk still, without bending at the waist to lift higher."),
    ],
    commonMistakes: [
      mistake(
        "hip-rolling-back",
        "Your hips roll backward so the front of your thigh does the lifting.",
        "Lean very slightly forward onto your top hand and keep your top hip directly over the bottom one.",
      ),
      mistake(
        "knee-bending",
        "The bottom knee bends as the leg lifts.",
        "Tighten your thigh to keep the knee straight and reach your heel away from you.",
      ),
      mistake(
        "using-momentum",
        "Bouncing the leg up and down off the floor.",
        "Pause at the top and stop each rep just above the floor. Add an ankle weight when the set becomes easy.",
      ),
    ],
  }),

  tutorial("copenhagen-plank", {
    setup: [
      "Lie on your side next to a bench or box, with your forearm on the floor and your elbow under your shoulder.",
      "Place your top leg on the bench. Rest the inside of your knee on it for the easier version, or the inside of your ankle for the harder version.",
      "Let your bottom leg hang under the bench.",
      "Line up your head, shoulders, hips and top leg, and tighten your midsection.",
    ],
    execution: [
      "Press your top leg down into the bench and lift your hips off the floor.",
      "Raise your hips until your body forms a straight line from head to the supported leg.",
      "Bring your bottom leg up to meet the underside of the bench, or to touch the top leg, and hold.",
      "Breathe steadily for the planned time, lower your hips under control, and repeat on the other side.",
    ],
    cues: [
      cue(
        "straight-body-line",
        "top",
        "Hold a straight line from your head through your hips to the supported leg. In an EMG comparison of eight hip adduction exercises, the Copenhagen adduction was identified as a high-intensity exercise for the adductor longus, an inner-thigh muscle.",
        ["serner-2014-adductor-longus-eight-exercises-emg"],
      ),
      cue(
        "lever-length",
        "setup",
        "Start with your knee on the bench and move to your ankle when that is steady. The program that lowered self-reported groin problems in male semi-professional footballers used the Copenhagen adduction exercise at three progression levels.",
        ["haroy-2019-adductor-strengthening-rct"],
      ),
      cue("pelvis-level", "top", "Keep your hips stacked and facing forward, without rolling toward the floor or the ceiling."),
      cue("shoulders-down", "top", "Push the floor away with your forearm and keep your shoulder away from your ear."),
      cue("head-neutral", "top", "Keep your head in line with your spine and look straight ahead."),
    ],
    commonMistakes: [
      mistake(
        "hips-sagging",
        "Your hips drop toward the floor during the hold.",
        "End the set when the line breaks, and use the knee-supported version until you can hold a straight line for the planned time.",
      ),
      mistake(
        "hips-piking",
        "Your hips push backward so your body bends at the waist.",
        "Squeeze your glutes and bring your hips forward under your shoulders.",
      ),
      mistake(
        "progressing-too-fast",
        "Going straight to long holds with the ankle on the bench.",
        "Build up gradually. In sub-elite under-19 footballers, an 8-week progressive Copenhagen adduction program increased eccentric hip adduction strength, with no change in the control group.",
        ["ishoi-2016-copenhagen-adduction-rct"],
      ),
    ],
  }),
];
