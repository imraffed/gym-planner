import type { Citation } from "@/shared/types";

const V = { verified: true, verifiedOn: "2026-12-15" } as const;

/**
 * Citations owned by the form-check lane. Merged by src/shared/citations.ts.
 *
 * Each record below was re-fetched by the build session on 2026-12-15 from PubMed (NCBI
 * E-utilities efetch); authors, year, title, journal and DOI are as returned by that record.
 * The comment on each entry says what was read to check `supports`.
 */
export const CITATIONS: Citation[] = [
  // Read: PMC full text (PMC10987311). The abstract alone does not carry the depth definitions or the trunk-lean passage.
  {
    id: "straub-2024-squat-biomechanics",
    authors: "Straub RK, Powers CM",
    year: 2024,
    title: "A Biomechanical Review of the Squat Exercise: Implications for Clinical Practice",
    journal: "Int J Sports Phys Ther",
    doi: "10.26603/001c.94600",
    pmid: "38576836",
    url: "https://pubmed.ncbi.nlm.nih.gov/38576836/",
    studyType: "narrative_review",
    supports:
      "A clinical commentary (level of evidence 5) defines squat depth as shallow (0-90° knee flexion), medium (90-110° or thigh parallel to the floor) or deep (110-135°), and describes a more forward trunk as raising the hip flexion moment, lowering the knee flexion moment and raising the demand on the back extensors; when the trunk leans forward more than the shins (by 10° or more) it characterises the squat as hip-extensor biased.",
    ...V,
  },
  // Read: PMC full text (PMC4262933). The abstract alone does not carry these technique criteria.
  {
    id: "myer-2014-back-squat-assessment",
    authors: "Myer GD, Kushner AM, Brent JL, Schoenfeld BJ, Hugentobler J, Lloyd RS, Vermeil A, Chu DA, Harbin J, McGill SM",
    year: 2014,
    title: "The back squat: A proposed assessment of functional deficits and technical factors that limit performance",
    journal: "Strength Cond J",
    doi: "10.1519/SSC.0000000000000103",
    pmid: "25506270",
    url: "https://pubmed.ncbi.nlm.nih.gov/25506270/",
    studyType: "narrative_review",
    supports:
      "An expert-proposed back squat assessment describes thighs at least parallel to the ground at depth, the trunk kept parallel to the shins, heels kept on the ground, and shoulders and hips rising at the same pace, and states there is no known evidence of a defined point where the injury risk of forward knee travel exceeds its benefits.",
    ...V,
  },
  // Read: PubMed abstract only (no open full text).
  {
    id: "schoenfeld-2015-repetition-duration",
    authors: "Schoenfeld BJ, Ogborn DI, Krieger JW",
    year: 2015,
    title: "Effect of repetition duration during resistance training on muscle hypertrophy: a systematic review and meta-analysis",
    journal: "Sports Med",
    doi: "10.1007/s40279-015-0304-0",
    pmid: "25601394",
    url: "https://pubmed.ncbi.nlm.nih.gov/25601394/",
    studyType: "meta_analysis",
    supports:
      "A meta-analysis of eight studies that trained to muscle failure found similar hypertrophy for repetition durations from 0.5 to 8 seconds; very slow repetitions (over 10 seconds) appeared inferior, though the authors say a lack of controlled studies makes that hard to conclude definitively.",
    ...V,
  },
  // Read: PubMed abstract only (no open full text).
  {
    id: "hales-2009-squat-deadlift-kinematics",
    authors: "Hales ME, Johnson BF, Johnson JT",
    year: 2009,
    title: "Kinematic analysis of the powerlifting style squat and the conventional deadlift during competition: is there a cross-over effect between lifts?",
    journal: "J Strength Cond Res",
    doi: "10.1519/JSC.0b013e3181bc1d2a",
    pmid: "19910816",
    url: "https://pubmed.ncbi.nlm.nih.gov/19910816/",
    studyType: "biomechanics",
    supports:
      "A video analysis of 25 lifters at a powerlifting competition concluded that the conventional deadlift is a sequential or segmented movement while the back squat is a simultaneous one.",
    ...V,
  },
  // Read: PubMed abstract only.
  {
    id: "cholewicki-1992-lumbar-flexion-heavy-lifts",
    authors: "Cholewicki J, McGill SM",
    year: 1992,
    title: "Lumbar posterior ligament involvement during extremely heavy lifts estimated from fluoroscopic measurements",
    journal: "J Biomech",
    doi: "10.1016/0021-9290(92)90242-s",
    pmid: "1733981",
    url: "https://pubmed.ncbi.nlm.nih.gov/1733981/",
    studyType: "biomechanics",
    supports:
      "Lumbar flexion in four powerlifters during very heavy deadlifts was measured with X-ray video (videofluoroscopy); except for one trial of one lifter, they lifted with 1.5 to 13 degrees less lumbar flexion than their full flexion.",
    ...V,
  },
  // Read: PubMed abstract only (no open full text).
  {
    id: "aasa-2022-lumbar-alignment-lifters",
    authors: "Aasa U, Bengtsson V, Berglund L, Öhberg F",
    year: 2022,
    title: "Variability of lumbar spinal alignment among power- and weightlifters during the deadlift and barbell back squat",
    journal: "Sports Biomech",
    doi: "10.1080/14763141.2019.1675751",
    pmid: "31718474",
    url: "https://pubmed.ncbi.nlm.nih.gov/31718474/",
    studyType: "biomechanics",
    supports:
      "Lumbar spinal alignment in 24 competitive power- and weightlifters was measured with inertial measurement units during the deadlift and back squat; all of them made spinal adjustments in three dimensions in both lifts.",
    ...V,
  },
];
