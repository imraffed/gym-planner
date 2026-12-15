import type { ExerciseId, MediaAsset } from "@/shared/types";

/**
 * Media per exercise. Kept apart from the written tutorials so that text and media can be
 * reviewed and replaced independently.
 *
 * Rules for this file:
 *  - `image` / `video`: files under public/tutorials/<exerciseId>/ only. AI-generated files
 *    must set aiGenerated:true and say so in `credit`. Every image is reviewed against the
 *    written cues before it is listed here; a wrong picture is worse than none.
 *  - `external_video`: embed or link only, never re-hosted. `src` is a
 *    https://www.youtube-nocookie.com/embed/<id> URL when the uploader allows embedding
 *    (checked with YouTube oEmbed on the date in the credit), otherwise the watch-page URL,
 *    which the UI shows as a plain link.
 *
 * Status on 2026-12-15:
 *  - No AI-generated images: the Higgsfield connector refused generation on this account
 *    ("Requires basic plan or higher"), so there are no step photos yet. The UI says so.
 *  - External videos below were found by search, and each id was confirmed with YouTube oEmbed
 *    (HTTP 200, title and channel as recorded, channel is the organisation's official one).
 *    They were NOT watched: the UI tells the reader they are third-party and may differ from
 *    the written steps. Candidates and rejected ones: research/videos.json.
 */
const CHECKED = "2026-12-15";

/** A YouTube video from a recognised body, shown with YouTube's own privacy-enhanced player. */
const yt = (videoId: string, title: string, organisation: string): MediaAsset => ({
  kind: "external_video",
  src: `https://www.youtube-nocookie.com/embed/${videoId}`,
  alt: `${title.split(" | ")[0].trim()} (video by ${organisation})`,
  credit: `Video: "${title}" by ${organisation}, played from YouTube with the publisher's embed. Third-party content, not made for this app. Embedding checked ${CHECKED}.`,
  aiGenerated: false,
});

export const MEDIA: Record<ExerciseId, MediaAsset[]> = {
  "barbell-back-squat": [
    yt("-bJIpOq-LWk", "How to do a Barbell Back Squat", "NASM (National Academy of Sports Medicine)"),
  ],
  "leg-press": [
    yt("cDGOn-yfKJA", "How to do a Leg Press  | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
    yt("xT8nLiCzELk", "Linear Leg Press Guide | Find Your Fit at Campus Recreation", "Missouri State University Campus Recreation"),
    { kind: "external_video", src: "https://commons.wikimedia.org/wiki/File:Muscle_Strengthening_at_the_Gym_-_Seated_Leg_Press.webm", alt: "Seated leg press demonstration video from the US Centers for Disease Control and Prevention", credit: "Video: \"Muscle Strengthening at the Gym - Seated Leg Press\" by the US Centers for Disease Control and Prevention, public domain, hosted on Wikimedia Commons. Link only; licence checked 2026-12-15.", aiGenerated: false },
  ],
  "goblet-squat": [
    yt("nfX7IFK9UNI", "How to do a Goblet Squat  | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
    yt("yLiJCWOpBGw", "Goblet Squat", "UCLA Recreation"),
  ],
  "barbell-bench-press": [
    yt("CayG6UYqL8g", "How to do a Barbell Bench Press | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
  ],
  "dumbbell-bench-press": [
    yt("4_QuyfOCI5U", "How to do a Dumbbell Bench Press", "NASM (National Academy of Sports Medicine)"),
  ],
  "push-up": [
    yt("WDIpL0pjun0", "How to do a Push-Up | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
    yt("7dXB7ZdOhf4", "Performing a Push-Up", "ACE (American Council on Exercise)"),
  ],
  "lat-pulldown": [
    yt("1Z0EVekpdQ0", "Front Lateral Pull-Down Tutorial | Find Your Fit at Campus Recreation", "Missouri State University Campus Recreation"),
    yt("2wzaLpNfMQE", "Lat Pulldown", "UCLA Recreation"),
  ],
  "pull-up": [
    yt("9yVGh3XbJ34", "How to do a Pull-Up | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
    yt("N-ZbVkeKvFk", "Bridge: The Pull-Up – Technique and Variations | NSCA.com", "NSCA (National Strength and Conditioning Association)"),
    { kind: "external_video", src: "https://commons.wikimedia.org/wiki/File:Get_Fit-_Proper_Pull-Up_Technique,_Marine_Corps_Air_Station,_Iwakuni,_Japan_2026_(FIT)_(1017403).webm", alt: "Pull-up technique video from the US Marine Corps", credit: "Video: \"Get Fit: Proper Pull-Up Technique\" by the US Marine Corps (Lance Cpl. Andrew Knight, via DVIDS), public domain, hosted on Wikimedia Commons. Link only; licence checked 2026-12-15.", aiGenerated: false },
  ],
  "seated-cable-row": [
    yt("iq-u6O25Bk4", "Seated Cable Row Tutorial | Find Your Fit at Campus Recreation", "Missouri State University Campus Recreation"),
  ],
  "romanian-deadlift": [
    yt("xgusDooVfKU", "How to do a Romanian Deadlift (Barbell) | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
    yt("SWuVKcKV2E8", "RDL", "UCLA Recreation"),
  ],
  "conventional-deadlift": [
    yt("Z6gcRfPNcZo", "How to Do a Barbell Deadlift | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
  ],
  "barbell-overhead-press": [
    yt("cGnhixvC8uA", "How to do a Barbell Overhead Press", "NASM (National Academy of Sports Medicine)"),
  ],
  "dumbbell-shoulder-press": [
    yt("MMjBnEBnZKM", "How to do a Dumbbell Overhead Press", "NASM (National Academy of Sports Medicine)"),
  ],
  "barbell-bent-over-row": [
    yt("bm0_q9bR_HA", "How to do a Barbell Bent Over Row Pronated", "NASM (National Academy of Sports Medicine)"),
    yt("TZLCvXbej_Q", "Barbell Row", "ACE (American Council on Exercise)"),
  ],
  "bulgarian-split-squat": [
    yt("hbw7hdyOpq0", "How to do a Bulgarian Split Squat  | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
  ],
  "leg-extension": [
    yt("piB57DLJZXY", "How to Use Plate-Loaded Leg Extensions | Find Your Fit at Campus Recreation", "Missouri State University Campus Recreation"),
  ],
  "seated-leg-curl": [
    yt("_2Kd0d-JEUM", "How to do a Seated Leg Curl  | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
  ],
  "lying-leg-curl": [
    yt("lUH80pneL5w", "How to do a Lying Leg Curl | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
  ],
  "dumbbell-lateral-raise": [
    yt("XPPfnSEATJA", "How to do a Dumbbell Lateral Raise", "NASM (National Academy of Sports Medicine)"),
    yt("ZITkeGkN8qU", "Lateral Raises", "UCLA Recreation"),
  ],
  "barbell-curl": [
    yt("pQfJR-sSIvA", "How to Do a Barbell Bicep Curl | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
  ],
  "plank": [
    yt("mwlp75MS6Rg", "How to do a Plank | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
    yt("GgOnCjmyTfY", "Wellness Wednesday: Strengthen your abs with a front plank", "Mayo Clinic"),
  ],
  "face-pull": [
    yt("eTCBSFlCJ_s", "How to do a Face Pull | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
  ],
  "machine-seated-calf-raise": [
    yt("z1dgEu8y_Uk", "How to Use the Seated Calf Raise Machine | Find Your Fit at Campus Recreation", "Missouri State University Campus Recreation"),
  ],
  "chin-up": [
    yt("yVxa1-2QnBY", "ACE CERTIFIED | Master the Chin-up", "ACE (American Council on Exercise)"),
  ],
  "incline-dumbbell-press": [
    yt("_NrQUYg7Nlc", "How to do a Incline Dumbbell Bench Press", "NASM (National Academy of Sports Medicine)"),
  ],
  "cable-fly": [
    yt("XNf6TBErGys", "How to do a Two-Arm Standing Cable Fly | Proper Form & Technique | NASM", "NASM (National Academy of Sports Medicine)"),
  ],
};

export const mediaFor = (exerciseId: ExerciseId): MediaAsset[] => MEDIA[exerciseId] ?? [];
