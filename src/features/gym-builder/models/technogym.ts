import type { EquipmentModel, ModelResearchGap } from "./types";

/**
 * Technogym. Researched 2026-12-15.
 *
 * technogym.com returns HTTP 403 to plain curl, so product web pages were NOT used as sources
 * (they could only be read as model-written summaries). Every fact below was read in the raw
 * text of two PDFs:
 *  - Selection 900 / 700: Technogym's own brochure "Selection Strength Training"
 *    (0S001416AG-UK 08/26), downloaded from technogym.com/marketing-support.
 *  - Pure Strength: an older Technogym catalogue extract hosted by a retailer (low confidence).
 * Stack figures are the brochure's "Standard" stack in kg; the Plus option and the printed
 * lbs figures are in loadSpecNote. See technogym-research.md for the exact lines.
 */
export const MODELS: EquipmentModel[] = [
  {
    id: "technogym-selection-900-chest-press",
    brand: "Technogym",
    model: "Selection 900 Chest Press (MNFP)",
    aliases: [
      "selection 900 chest press",
      "selection chest press",
      "MNFP",
      "technogym chest press"
    ],
    market: "commercial",
    typeId: "chest-press-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 100
    },
    loadSpecEvidence: "CHEST PRESS / MNFP ... Weight Stack Standard: kg 100 lbs 200 Plus: kg 130 lbs 260",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 130 kg. The brochure also prints lbs figures for the same options: Standard 200 lbs, Plus 260 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Converging, independent movement arms; neutral grips; Easy Start System for the start position.",
        evidence: "Independent movement arms result in more balanced strength improvement. The Easy Start System facilitates entry and exit, and eliminates the need for adjusting the starting position. Neutral Grips ensure maximum safety of use and training variety.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1350 mm (53 in), width 1450 mm (57 in), height 1690 mm (66 in); machine weight 283 kg (624 lbs).",
        evidence: "Length: mm 1350 in 53 Width: mm 1450 in 57 Height: mm 1690 in 66 Machine weight: kg 283 lbs 624",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 28) gives the specs for exactly this model code (MNFP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-pectoral",
    brand: "Technogym",
    model: "Selection 900 Pectoral (MNTP)",
    aliases: [
      "selection 900 pectoral",
      "selection pectoral",
      "MNTP",
      "technogym pectoral",
      "selection 900 pec fly",
      "selection 900 pec deck"
    ],
    market: "commercial",
    typeId: "pec-deck-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 100
    },
    loadSpecEvidence: "PECTORAL / MNTP ... Weight Stack Standard: kg 100 lbs 200 Plus: kg 130 lbs 260",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 130 kg. The brochure also prints lbs figures for the same options: Standard 200 lbs, Plus 260 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Fly-type machine with elbow pads and a decline movement pattern; also has neutral grips and the Easy Start System.",
        evidence: "PECTORAL / MNTP ... Decline movement pattern ... Elbow pads transfer force directly to the intended muscles. ... The Easy Start System facilitates entry and exit",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1315 mm (52 in), width 1386 mm (55 in), height 1485 mm (58 in); machine weight 304 kg (670 lbs).",
        evidence: "Length: mm 1315 in 52 Width: mm 1386 in 55 Height: mm 1485 in 58 Machine weight: kg 304 lbs 670",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 29) gives the specs for exactly this model code (MNTP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-vertical-traction",
    brand: "Technogym",
    model: "Selection 900 Vertical Traction (MNGP)",
    aliases: [
      "selection 900 vertical traction",
      "selection vertical traction",
      "MNGP",
      "technogym vertical traction",
      "selection 900 lat pulldown"
    ],
    market: "commercial",
    typeId: "lat-pulldown-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 100
    },
    loadSpecEvidence: "VERTICAL TRACTION / MNGP ... Weight Stack Standard: kg 100 lbs 200 Plus: kg 130 lbs 260",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 130 kg. The brochure also prints lbs figures for the same options: Standard 200 lbs, Plus 260 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Fixed-arm pulldown (not a cable and bar): outward-facing seat, two independent arms, foot start lever.",
        evidence: "Outward facing seat position with foot start lever makes entry and exit easy ... The two arms are independent",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1500 mm (59 in), width 1313 mm (52 in), height 1860 mm (73 in); machine weight 298 kg (657 lbs).",
        evidence: "Length: mm 1500 in 59 Width: mm 1313 in 52 Height: mm 1860 in 73 Machine weight: kg 298 lbs 657",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 30) gives the specs for exactly this model code (MNGP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-pulldown",
    brand: "Technogym",
    model: "Selection 900 Pulldown (MNVP)",
    aliases: [
      "selection 900 pulldown",
      "selection pulldown",
      "MNVP",
      "technogym pulldown",
      "selection 900 lat pulldown"
    ],
    market: "commercial",
    typeId: "lat-pulldown-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 100
    },
    loadSpecEvidence: "PULLDOWN / MNVP ... Weight Stack Standard: kg 100 lbs 200 Plus: kg 130 lbs 260",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 130 kg. The brochure also prints lbs figures for the same options: Standard 200 lbs, Plus 260 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Fixed-arm pulldown (not a cable and bar): inward-facing seat with thigh rollers, two independent arms on a defined arc.",
        evidence: "Traditional inward facing seat position with thigh rollers is familiar to users. The defined arc of movement ... The two arms are independent",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 952 mm (37 in), width 1306 mm (51 in), height 1885 mm (74 in); machine weight 296 kg (653 lbs).",
        evidence: "Length: mm 952 in 37 Width: mm 1306 in 51 Height: mm 1885 in 74 Machine weight: kg 296 lbs 653",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 31) gives the specs for exactly this model code (MNVP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-lat-machine",
    brand: "Technogym",
    model: "Selection 900 Lat Machine (MNLP)",
    aliases: [
      "selection 900 lat machine",
      "selection lat machine",
      "MNLP",
      "technogym lat machine",
      "selection 900 lat pulldown"
    ],
    market: "commercial",
    typeId: "lat-pulldown-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 100
    },
    loadSpecEvidence: "LAT MACHINE / MNLP ... Weight Stack Standard: kg 100 lbs 200 Plus: kg 130 lbs 260",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 130 kg. The brochure also prints lbs figures for the same options: Standard 200 lbs, Plus 260 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Cable lat machine with a pulldown bar and roller pads; optional bars and handles (triceps rope, triceps bar, double handle bar) are listed as accessories.",
        evidence: "The custom-designed pulldown bar provides better grip ... Roller pads increase stabilization when using higher loads. ... ACCESSORIES ... Rubber bar A0000106 Triceps rope A0000812 Triceps bar A0000339",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1220 mm (48 in), width 845 mm (33 in), height 2285 mm (90 in); machine weight 212 kg (467 lbs).",
        evidence: "Length: mm 1220 in 48 Width: mm 845 in 33 Height: mm 2285 in 90 Machine weight: kg 212 lbs 467",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 40) gives the specs for exactly this model code (MNLP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-reverse-fly",
    brand: "Technogym",
    model: "Selection 900 Reverse Fly (MNXP)",
    aliases: [
      "selection 900 reverse fly",
      "selection reverse fly",
      "MNXP",
      "technogym reverse fly",
      "selection 900 rear delt fly"
    ],
    market: "commercial",
    typeId: "rear-delt-fly-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 65
    },
    loadSpecEvidence: "REVERSE FLY / MNXP ... Weight Stack Standard: kg 65 lbs 130 Plus: kg 95 lbs 190",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 95 kg. The brochure also prints lbs figures for the same options: Standard 130 lbs, Plus 190 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Large roller pads instead of handles; no height adjustment needed.",
        evidence: "The large roller pads accomodate users of every height without the need for adjustments.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 943 mm (37 in), width 1195 mm (47 in), height 1808 mm (71 in); machine weight 204 kg (450 lbs).",
        evidence: "Length: mm 943 in 37 Width: mm 1195 in 47 Height: mm 1808 in 71 Machine weight: kg 204 lbs 450",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 32) gives the specs for exactly this model code (MNXP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-low-row",
    brand: "Technogym",
    model: "Selection 900 Low Row (MNHP)",
    aliases: [
      "selection 900 low row",
      "selection low row",
      "MNHP",
      "technogym low row",
      "selection 900 seated row"
    ],
    market: "commercial",
    typeId: "row-machine-selectorized",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 95
    },
    loadSpecEvidence: "LOW ROW / MNHP ... Weight Stack Standard: kg 95 lbs 190 Plus: kg 125 lbs 250",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 125 kg. The brochure also prints lbs figures for the same options: Standard 190 lbs, Plus 250 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Chest-pad row with independent arms, long handles, a centre grip for one-arm work and foot supports.",
        evidence: "Independent movement arms ... Center grip allows users to support themselves when training one arm at a time. ... Foot supports help users to minimize pressure on chest pads.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1135 mm (49 in), width 1212 mm (48 in), height 1485 mm (58 in); machine weight 274 kg (604 lbs).",
        evidence: "Length: mm 1135 in 49 Width: mm 1212 in 48 Height: mm 1485 in 58 Machine weight: kg 274 lbs 604",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 33) gives the specs for exactly this model code (MNHP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-pulley",
    brand: "Technogym",
    model: "Selection 900 Pulley (MNWP)",
    aliases: [
      "selection 900 pulley",
      "selection pulley",
      "MNWP",
      "technogym pulley",
      "selection 900 cable row",
      "selection 900 low pulley",
      "selection 900 seated row"
    ],
    market: "commercial",
    typeId: "seated-cable-row-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 95
    },
    loadSpecEvidence: "PULLEY / MNWP ... Weight Stack Standard: kg 95 lbs 190 Plus: kg 125 lbs 250",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 125 kg. The brochure also prints lbs figures for the same options: Standard 190 lbs, Plus 250 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Seated cable row with a support bench.",
        evidence: "Traditional cable row, but with easy weight stack access for quick and convenient change of resistance. Support bench is at a convenient height from the floor",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1802 mm (71 in), width 1360 mm (54 in), height 1800 mm (71 in); machine weight 324 kg (714 lbs).",
        evidence: "Length: mm 1802 in 71 Width: mm 1360 in 54 Height: mm 1800 in 71 Machine weight: kg 324 lbs 714",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 34) gives the specs for exactly this model code (MNWP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-shoulder-press",
    brand: "Technogym",
    model: "Selection 900 Shoulder Press (MNEP)",
    aliases: [
      "selection 900 shoulder press",
      "selection shoulder press",
      "MNEP",
      "technogym shoulder press"
    ],
    market: "commercial",
    typeId: "shoulder-press-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 65
    },
    loadSpecEvidence: "SHOULDER PRESS / MNEP ... Weight Stack Standard: kg 65 lbs 130 Plus: kg 95 lbs 190",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 95 kg. The brochure also prints lbs figures for the same options: Standard 130 lbs, Plus 190 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Independent arms, each counterbalanced; neutral grips.",
        evidence: "Independent movement arms ... Neutral Grips ... Counterbalance on each arm reduces starting resistance.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 980 mm (39 in), width 1406 mm (55 in), height 1485 mm (58 in); machine weight 216 kg (476 lbs).",
        evidence: "Length: mm 980 in 39 Width: mm 1406 in 55 Height: mm 1485 in 58 Machine weight: kg 216 lbs 476",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 36) gives the specs for exactly this model code (MNEP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-arm-curl",
    brand: "Technogym",
    model: "Selection 900 Arm Curl (MNRP)",
    aliases: [
      "selection 900 arm curl",
      "selection arm curl",
      "MNRP",
      "technogym arm curl",
      "selection 900 biceps curl",
      "selection 900 bicep curl"
    ],
    market: "commercial",
    typeId: "biceps-curl-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 65
    },
    loadSpecEvidence: "ARM CURL / MNRP ... Weight Stack Standard: kg 65 lbs 130 Plus: kg 95 lbs 190",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 95 kg. The brochure also prints lbs figures for the same options: Standard 130 lbs, Plus 190 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Independent arms (together or alternating); pivoting handles and elbow pads.",
        evidence: "Handles pivot automatically to accommodate varying forearm lengths. Elbow pads provide a reference ... The independent arms allow the exercise to be performed with either both arms together or with alternating arms",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 884 mm (35 in), width 1300 mm (51 in), height 1491 mm (59 in); machine weight 203 kg (448 lbs).",
        evidence: "Length: mm 884 in 35 Width: mm 1300 in 51 Height: mm 1491 in 59 Machine weight: kg 203 lbs 448",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 38) gives the specs for exactly this model code (MNRP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-arm-extension",
    brand: "Technogym",
    model: "Selection 900 Arm Extension (MNSP)",
    aliases: [
      "selection 900 arm extension",
      "selection arm extension",
      "MNSP",
      "technogym arm extension",
      "selection 900 triceps extension",
      "selection 900 tricep extension"
    ],
    market: "commercial",
    typeId: "triceps-extension-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 70
    },
    loadSpecEvidence: "ARM EXTENSION / MNSP ... Weight Stack Standard: kg 70 lbs 140 Plus: kg 100 lbs 200",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 100 kg. The brochure also prints lbs figures for the same options: Standard 140 lbs, Plus 200 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Independent arms (together or alternating) with an articulating joint in the movement arm.",
        evidence: "The articulating joint in the movement arm frees users to follow their own natural path of movement. The independent arms allow the exercise to be performed with either both arms together or with alternating arms",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1020 mm (40 in), width 1440 mm (57 in), height 1485 mm (58 in); machine weight 198 kg (437 lbs).",
        evidence: "Length: mm 1020 in 40 Width: mm 1440 in 57 Height: mm 1485 in 58 Machine weight: kg 198 lbs 437",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 39) gives the specs for exactly this model code (MNSP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-abdominal-crunch",
    brand: "Technogym",
    model: "Selection 900 Abdominal Crunch (MNBP)",
    aliases: [
      "selection 900 abdominal crunch",
      "selection abdominal crunch",
      "MNBP",
      "technogym abdominal crunch",
      "selection 900 ab crunch"
    ],
    market: "commercial",
    typeId: "ab-crunch-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 65
    },
    loadSpecEvidence: "ABDOMINAL CRUNCH / MNBP ... Weight Stack Standard: kg 65 lbs 130 Plus: kg 95 lbs 190",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 95 kg. The brochure also prints lbs figures for the same options: Standard 130 lbs, Plus 190 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Seat needs no adjustment; dual foot supports.",
        evidence: "The ergonomic seat ensures correct positioning on the equipment without the need for adjustments. ... The dual foot supports accommodate users of every height",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1280 mm (50 in), width 1050 mm (41 in), height 1485 mm (58 in); machine weight 213 kg (470 lbs).",
        evidence: "Length: mm 1280 in 50 Width: mm 1050 in 41 Height: mm 1485 in 58 Machine weight: kg 213 lbs 470",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 44) gives the specs for exactly this model code (MNBP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-rotary-torso",
    brand: "Technogym",
    model: "Selection 900 Rotary Torso (MNYP)",
    aliases: [
      "selection 900 rotary torso",
      "selection rotary torso",
      "MNYP",
      "technogym rotary torso",
      "selection 900 torso rotation"
    ],
    market: "commercial",
    typeId: "torso-rotation-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 65
    },
    loadSpecEvidence: "ROTARY TORSO / MNYP ... Weight Stack Standard: kg 65 lbs 130 Plus: kg 95 lbs 190",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 95 kg. The brochure also prints lbs figures for the same options: Standard 130 lbs, Plus 190 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Start angle is adjustable and labelled; start position and weight stack are reachable from the seat.",
        evidence: "Start position adjustment and weight stack are accessible from the seated position. The start angles are labelled for side-to-side consistency",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1185 mm (47 in), width 1129 mm (44 in), height 1485 mm (58 in); machine weight 203 kg (448 lbs).",
        evidence: "Length: mm 1185 in 47 Width: mm 1129 in 44 Height: mm 1485 in 58 Machine weight: kg 203 lbs 448",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 46) gives the specs for exactly this model code (MNYP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-lower-back",
    brand: "Technogym",
    model: "Selection 900 Lower Back (MNCP)",
    aliases: [
      "selection 900 lower back",
      "selection lower back",
      "MNCP",
      "technogym lower back",
      "selection 900 back extension"
    ],
    market: "commercial",
    typeId: "back-extension-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 65
    },
    loadSpecEvidence: "LOWER BACK / MNCP ... Weight Stack Standard: kg 65 lbs 130 Plus: kg 95 lbs 190",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 95 kg. The brochure also prints lbs figures for the same options: Standard 130 lbs, Plus 190 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Range-of-motion adjustment by hand release; dual foot supports.",
        evidence: "ROM adjustment is easily selected with the hand release ... Dual foot supports provide support and stabilization during exercise without the need for adjustments.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1210 mm (48 in), width 1030 mm (41 in), height 1485 mm (58 in); machine weight 218 kg (481 lbs).",
        evidence: "Length: mm 1210 in 48 Width: mm 1030 in 41 Height: mm 1485 in 58 Machine weight: kg 218 lbs 481",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 47) gives the specs for exactly this model code (MNCP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-leg-extension",
    brand: "Technogym",
    model: "Selection 900 Leg Extension (MNJP)",
    aliases: [
      "selection 900 leg extension",
      "selection leg extension",
      "MNJP",
      "technogym leg extension"
    ],
    market: "commercial",
    typeId: "leg-extension-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 95
    },
    loadSpecEvidence: "LEG EXTENSION / MNJP ... Weight Stack Standard: kg 95 lbs 190 Plus: kg 125 lbs 250",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 125 kg. The brochure also prints lbs figures for the same options: Standard 190 lbs, Plus 250 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Start angle (ROM lever) and exercise position adjust from the seat; adjustable tibia roller pad.",
        evidence: "Exercise position can be adjusted while seated. The ROM lever activation button adjusts the starting angle from the seated position. Adjustable tibia roller pad accommodates users of every height.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1300 mm (51 in), width 1050 mm (41 in), height 1485 mm (58 in); machine weight 263 kg (580 lbs).",
        evidence: "Length: mm 1300 in 51 Width: mm 1050 in 41 Height: mm 1485 in 58 Machine weight: kg 263 lbs 580",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 50) gives the specs for exactly this model code (MNJP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-leg-curl",
    brand: "Technogym",
    model: "Selection 900 Leg Curl (MNIP)",
    aliases: [
      "selection 900 leg curl",
      "selection leg curl",
      "MNIP",
      "technogym leg curl",
      "selection 900 seated leg curl"
    ],
    market: "commercial",
    typeId: "seated-leg-curl-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 95
    },
    loadSpecEvidence: "LEG CURL / MNIP ... Weight Stack Standard: kg 95 lbs 190 Plus: kg 125 lbs 250",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 125 kg. The brochure also prints lbs figures for the same options: Standard 190 lbs, Plus 250 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Seated leg curl: seat and back pad adjust together, ROM lever sets the start angle, dual roller pad, adjustable tibia roller pad.",
        evidence: "Seat and back pad adjust together ... The ROM lever adjusts the starting angle ... The dual roller pad eliminates one adjustment from traditional seated leg curls ... Adjustable tibia roller pad",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1130 mm (44 in), width 1070 mm (42 in), height 1485 mm (58 in); machine weight 260 kg (573 lbs).",
        evidence: "Length: mm 1130 in 44 Width: mm 1070 in 42 Height: mm 1485 in 58 Machine weight: kg 260 lbs 573",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 51) gives the specs for exactly this model code (MNIP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-prone-leg-curl",
    brand: "Technogym",
    model: "Selection 900 Prone Leg Curl (MNUP)",
    aliases: [
      "selection 900 prone leg curl",
      "selection prone leg curl",
      "MNUP",
      "technogym prone leg curl",
      "selection 900 lying leg curl"
    ],
    market: "commercial",
    typeId: "lying-leg-curl-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 65
    },
    loadSpecEvidence: "PRONE LEG CURL / MNUP ... Weight Stack Standard: kg 65 lbs 130 Plus: kg 95 lbs 190",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 95 kg. The brochure also prints lbs figures for the same options: Standard 130 lbs, Plus 190 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Prone (lying) leg curl on an inclined pad; start position adjusts by ROM lever from the prone position.",
        evidence: "The inclined pad promotes higher stability ... The ROM lever activation button adjusts the starting position and can be reached from the prone position.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1827 mm (72 in), width 1069 mm (42 in), height 1495 mm (59 in); machine weight 252 kg (555 lbs).",
        evidence: "Length: mm 1827 in 72 Width: mm 1069 in 42 Height: mm 1495 in 59 Machine weight: kg 252 lbs 555",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 52) gives the specs for exactly this model code (MNUP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-leg-press",
    brand: "Technogym",
    model: "Selection 900 Leg Press (MNAP)",
    aliases: [
      "selection 900 leg press",
      "selection leg press",
      "MNAP",
      "technogym leg press"
    ],
    market: "commercial",
    typeId: "leg-press-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 190
    },
    loadSpecEvidence: "LEG PRESS / MNAP ... Weight Stack Standard: kg 190 lbs 380 Plus: kg 250 lbs 500",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 250 kg. The brochure also prints lbs figures for the same options: Standard 380 lbs, Plus 500 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Selectorized leg press on a rail inclined 20 degrees, with a large foot support.",
        evidence: "Large foot support increases exercise variety. ... 20 degree rail inclination minimizes the contribution of bodyweight.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 2068 mm (81 in), width 1206 mm (47 in), height 1800 mm (71 in); machine weight 581 kg (1280 lbs).",
        evidence: "Length: mm 2068 in 81 Width: mm 1206 in 47 Height: mm 1800 in 71 Machine weight: kg 581 lbs 1280",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 53) gives the specs for exactly this model code (MNAP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-abductor",
    brand: "Technogym",
    model: "Selection 900 Abductor (MNPP)",
    aliases: [
      "selection 900 abductor",
      "selection abductor",
      "MNPP",
      "technogym abductor",
      "selection 900 hip abduction"
    ],
    market: "commercial",
    typeId: "hip-abduction-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 70
    },
    loadSpecEvidence: "ABDUCTOR / MNPP ... Weight Stack Standard: kg 70 lbs 140 Plus: kg 100 lbs 200",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 100 kg. The brochure also prints lbs figures for the same options: Standard 140 lbs, Plus 200 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Front-mounted weight stack; knee pads and dual foot positions.",
        evidence: "Front mounted weight stack ... Knee pads and dual foot positions support legs",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1406 mm (55 in), width 850 mm (33 in), height 1195 mm (47 in); machine weight 208 kg (459 lbs).",
        evidence: "Length: mm 1406 in 55 Width: mm 850 in 33 Height: mm 1195 in 47 Machine weight: kg 208 lbs 459",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 54) gives the specs for exactly this model code (MNPP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-adductor",
    brand: "Technogym",
    model: "Selection 900 Adductor (MNQP)",
    aliases: [
      "selection 900 adductor",
      "selection adductor",
      "MNQP",
      "technogym adductor",
      "selection 900 hip adduction"
    ],
    market: "commercial",
    typeId: "hip-adduction-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 70
    },
    loadSpecEvidence: "ADDUCTOR / MNQP ... Weight Stack Standard: kg 70 lbs 140 Plus: kg 100 lbs 200",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 100 kg. The brochure also prints lbs figures for the same options: Standard 140 lbs, Plus 200 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Front-mounted weight stack; adjustable start position.",
        evidence: "Front mounted weight stack ... Adjustable start position accommodates individual capabilities and preferences.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1421 mm (56 in), width 850 mm (33 in), height 1195 mm (47 in); machine weight 208 kg (459 lbs).",
        evidence: "Length: mm 1421 in 56 Width: mm 850 in 33 Height: mm 1195 in 47 Machine weight: kg 208 lbs 459",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 55) gives the specs for exactly this model code (MNQP); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-hip-thrust",
    brand: "Technogym",
    model: "Selection 900 Hip Thrust (MN2P)",
    aliases: [
      "selection 900 hip thrust",
      "selection hip thrust",
      "MN2P",
      "technogym hip thrust"
    ],
    market: "commercial",
    typeId: "hip-thrust-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 95
    },
    loadSpecEvidence: "HIP THRUST / MN2P ... Weight Stack Standard: kg 95 lbs 190 Plus: kg 125 lbs 250",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 125 kg. The brochure also prints lbs figures for the same options: Standard 190 lbs, Plus 250 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Selectorized (weight-stack) hip thrust with six adjustable starting positions and an inclined backrest.",
        evidence: "Six adjustable starting positions ensure all users can perform the full movement ... The inclined backrest is designed to best support users of all heights",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1754 mm (69 in), width 1166 mm (46 in), height 1494 mm (59 in); machine weight 410 kg (904 lbs).",
        evidence: "Length: mm 1754 in 69 Width: mm 1166 in 46 Height: mm 1494 in 59 Machine weight: kg 410 lbs 904",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 56) gives the specs for exactly this model code (MN2P); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-900-standing-calf",
    brand: "Technogym",
    model: "Selection 900 Standing Calf (MN5P)",
    aliases: [
      "selection 900 standing calf",
      "selection standing calf",
      "MN5P",
      "technogym standing calf",
      "selection 900 standing calf raise",
      "selection 900 calf raise"
    ],
    market: "commercial",
    typeId: "standing-calf-raise-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 95
    },
    loadSpecEvidence: "STANDING CALF / MN5P ... Weight Stack Standard: kg 95 lbs 190 Plus: kg 125 lbs 250",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 125 kg. The brochure also prints lbs figures for the same options: Standard 190 lbs, Plus 250 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Adjustable shoulder pads.",
        evidence: "The adjustable shoulder pads accommodate users of all heights.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1016 mm (40 in), width 954 mm (38 in), height 1493 mm (59 in); machine weight 185 kg (408 lbs).",
        evidence: "Length: mm 1016 in 40 Width: mm 954 in 38 Height: mm 1493 in 59 Machine weight: kg 185 lbs 408",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Selection 900 line feature (stated for the line, not per machine): Smart Pin with a 2.5 kg/5 lb plate integrated into the top of the weight stack.",
        evidence: "SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 57) gives the specs for exactly this model code (MN5P); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-700-chest-press",
    brand: "Technogym",
    model: "Selection 700 Chest Press (MNFC)",
    aliases: [
      "selection 700 chest press",
      "selection chest press",
      "MNFC",
      "technogym chest press"
    ],
    market: "commercial",
    typeId: "chest-press-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 90,
      increment: 2.5
    },
    loadSpecEvidence: "CHEST PRESS MNFC ... Smart Pin (2.5 kg - 5 lbs weight stack increment). ... Weight Stack Standard: kg 90 lbs 180 Plus: kg 130 lbs 260",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 130 kg. The brochure also prints lbs figures for the same options: Standard 180 lbs, Plus 260 lbs (printed values, not a conversion made here).",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Converging, independent movement arms.",
        evidence: "The converging arc of movement ... Independent movement arms result in more balanced strength improvement.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 916 mm (36 in), width 1462 mm (58 in), height 1692 mm (67 in); machine weight 254 kg (560 lbs).",
        evidence: "Length: mm 916 in 36 Width: mm 1462 in 58 Height: mm 1692 in 67 Machine weight: kg 254 lbs 560",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 78) gives the specs for exactly this model code (MNFC); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-700-shoulder-press",
    brand: "Technogym",
    model: "Selection 700 Shoulder Press (MNEC)",
    aliases: [
      "selection 700 shoulder press",
      "selection shoulder press",
      "MNEC",
      "technogym shoulder press"
    ],
    market: "commercial",
    typeId: "shoulder-press-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 65,
      increment: 2.5
    },
    loadSpecEvidence: "SHOULDER PRESS MNEC ... Smart Pin (2.5 kg - 5 lbs weight stack increment). ... Weight Stack Standard: kg 65 lbs 130 Plus: kg 95 lbs 190",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 95 kg. The brochure also prints lbs figures for the same options: Standard 130 lbs, Plus 190 lbs (printed values, not a conversion made here).",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Independent arms, each counterbalanced.",
        evidence: "Independent movement arms ... Counterbalance on each arm reduces starting resistance.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 859 mm (39 in), width 1401 mm (55 in), height 1498 mm (58 in); machine weight 194 kg (428 lbs).",
        evidence: "Length: mm 859 in 39 Width: mm 1401 in 55 Height: mm 1498 in 58 Machine weight: kg 194 lbs 428",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 78) gives the specs for exactly this model code (MNEC); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-700-vertical-traction",
    brand: "Technogym",
    model: "Selection 700 Vertical Traction (MNGC)",
    aliases: [
      "selection 700 vertical traction",
      "selection vertical traction",
      "MNGC",
      "technogym vertical traction",
      "selection 700 lat pulldown"
    ],
    market: "commercial",
    typeId: "lat-pulldown-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 90,
      increment: 2.5
    },
    loadSpecEvidence: "VERTICAL TRACTION MNGC ... Smart Pin (2.5 kg - 5 lbs weight stack increment). ... Weight Stack Standard: kg 90 lbs 180 Plus: kg 130 lbs 260",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 130 kg. The brochure also prints lbs figures for the same options: Standard 180 lbs, Plus 260 lbs (printed values, not a conversion made here).",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Fixed-arm pulldown (not a cable and bar) with a back pad and two independent arms.",
        evidence: "Back pad helps encourage correct posture and movement. ... The two arms are independent",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 987 mm (39 in), width 1356 mm (53 in), height 1865 mm (73 in); machine weight 280 kg (617 lbs).",
        evidence: "Length: mm 987 in 39 Width: mm 1356 in 53 Height: mm 1865 in 73 Machine weight: kg 280 lbs 617",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 80) gives the specs for exactly this model code (MNGC); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-700-low-row",
    brand: "Technogym",
    model: "Selection 700 Low Row (MNHC)",
    aliases: [
      "selection 700 low row",
      "selection low row",
      "MNHC",
      "technogym low row",
      "selection 700 seated row"
    ],
    market: "commercial",
    typeId: "row-machine-selectorized",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 90,
      increment: 2.5
    },
    loadSpecEvidence: "LOW ROW MNHC ... Smart Pin (2.5 kg - 5 lbs weight stack increment). ... Weight Stack Standard: kg 90 lbs 180 Plus: kg 130 lbs 260",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 130 kg. The brochure also prints lbs figures for the same options: Standard 180 lbs, Plus 260 lbs (printed values, not a conversion made here).",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Independent arms with long handles and a centre grip for one-arm work.",
        evidence: "Independent movement arms ... Center grip provides support when training one arm at a time. The path of motion and long handles",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1067 mm (42 in), width 1213 mm (48 in), height 1498 mm (59 in); machine weight 225 kg (496 lbs).",
        evidence: "Length: mm 1067 in 42 Width: mm 1213 in 48 Height: mm 1498 in 59 Machine weight: kg 225 lbs 496",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 81) gives the specs for exactly this model code (MNHC); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-700-lat-machine",
    brand: "Technogym",
    model: "Selection 700 Lat Machine (MNLC)",
    aliases: [
      "selection 700 lat machine",
      "selection lat machine",
      "MNLC",
      "technogym lat machine",
      "selection 700 lat pulldown"
    ],
    market: "commercial",
    typeId: "lat-pulldown-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 90
    },
    loadSpecEvidence: "LAT MACHINE MNLC ... Weight Stack Standard: kg 90 lbs 180 Plus: kg 130 lbs 260",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 130 kg. The brochure also prints lbs figures for the same options: Standard 180 lbs, Plus 260 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Cable lat machine with a pulldown bar and roller pads; optional bars and handles are listed as accessories.",
        evidence: "The custom-designed pulldown bar provides better grip ... Roller pads increase stabilization when using higher loads. ... Rubber bar A0000106 ... Triceps rope A0000812 Triceps bar A0000339",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1243 mm (48 in), width 1201 mm (47 in), height 2280 mm (90 in); machine weight 190 kg (467 lbs).",
        evidence: "Length: mm 1243 in 48 Width: mm 1201 in 47 Height: mm 2280 in 90 Machine weight: kg 190 lbs 467",
        sourceIdx: [
          0
        ]
      },
      {
        text: "The brochure's 'Smart Pin (2.5 kg - 5 lbs weight stack increment)' line is not printed for this machine (it is for most other Selection 700 machines), so no increment is recorded.",
        evidence: "LAT MACHINE MNLC ... Weight Stack Standard: kg 90 lbs 180 Plus: kg 130 lbs 260",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 81) gives the specs for exactly this model code (MNLC); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-700-abdominal-crunch",
    brand: "Technogym",
    model: "Selection 700 Abdominal Crunch (MNBC)",
    aliases: [
      "selection 700 abdominal crunch",
      "selection abdominal crunch",
      "MNBC",
      "technogym abdominal crunch",
      "selection 700 ab crunch"
    ],
    market: "commercial",
    typeId: "ab-crunch-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 60,
      increment: 2.5
    },
    loadSpecEvidence: "ABDOMINAL CRUNCH MNBC ... Smart Pin (2.5 kg - 5 lbs weight stack increment). ... Weight Stack Standard: kg 60 lbs 120 Plus: kg 95 lbs 190",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 95 kg. The brochure also prints lbs figures for the same options: Standard 120 lbs, Plus 190 lbs (printed values, not a conversion made here).",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Two shoulder straps with multiple grip positions; dual foot supports; no adjustments required.",
        evidence: "The two shoulder straps have multiple grip positions ... with no adjustments required. ... The dual foot supports accommodate users of every height",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1316 mm (52 in), width 1049 mm (41 in), height 1498 mm (59 in); machine weight 196 kg (432 lbs).",
        evidence: "Length: mm 1316 in 52 Width: mm 1049 in 41 Height: mm 1498 in 59 Machine weight: kg 196 lbs 432",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 82) gives the specs for exactly this model code (MNBC); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-700-lower-back",
    brand: "Technogym",
    model: "Selection 700 Lower Back (MNCC)",
    aliases: [
      "selection 700 lower back",
      "selection lower back",
      "MNCC",
      "technogym lower back",
      "selection 700 back extension"
    ],
    market: "commercial",
    typeId: "back-extension-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 65,
      increment: 2.5
    },
    loadSpecEvidence: "LOWER BACK MNCC ... Smart Pin (2.5 kg - 5 lbs weight stack increment). ... Weight Stack Standard: kg 65 lbs 130 Plus: kg 95 lbs 190",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 95 kg. The brochure also prints lbs figures for the same options: Standard 130 lbs, Plus 190 lbs (printed values, not a conversion made here).",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Range-of-motion adjustment by thumb release; dual foot supports.",
        evidence: "ROM adjustment is easily selected with the thumb release ... Dual foot supports provide support and stabilization during exercise with no adjustments required.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1210 mm (48 in), width 1067 mm (41 in), height 1498 mm (58 in); machine weight 205 kg (481 lbs).",
        evidence: "Length: mm 1210 in 48 Width: mm 1067 in 41 Height: mm 1498 in 58 Machine weight: kg 205 lbs 481",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 82) gives the specs for exactly this model code (MNCC); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-700-leg-extension",
    brand: "Technogym",
    model: "Selection 700 Leg Extension (MNJC)",
    aliases: [
      "selection 700 leg extension",
      "selection leg extension",
      "MNJC",
      "technogym leg extension"
    ],
    market: "commercial",
    typeId: "leg-extension-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 80,
      increment: 2.5
    },
    loadSpecEvidence: "LEG EXTENSION MNJC ... Smart Pin (2.5 kg - 5 lbs weight stack increment). ... Weight Stack Standard: kg 80 lbs 160 Plus: kg 125 lbs 250",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 125 kg. The brochure also prints lbs figures for the same options: Standard 160 lbs, Plus 250 lbs (printed values, not a conversion made here).",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Start angle (ROM lever) and exercise position adjust from the seat.",
        evidence: "Exercise position can be adjusted while seated. The ROM lever activation button adjusts the starting angle from the seated position.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1302 mm (51 in), width 1067 mm (42 in), height 1498 mm (59 in); machine weight 236 kg (520 lbs).",
        evidence: "Length: mm 1302 in 51 Width: mm 1067 in 42 Height: mm 1498 in 59 Machine weight: kg 236 lbs 520",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 83) gives the specs for exactly this model code (MNJC); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-700-leg-curl",
    brand: "Technogym",
    model: "Selection 700 Leg Curl (MNIC)",
    aliases: [
      "selection 700 leg curl",
      "selection leg curl",
      "MNIC",
      "technogym leg curl",
      "selection 700 seated leg curl"
    ],
    market: "commercial",
    typeId: "seated-leg-curl-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 80,
      increment: 2.5
    },
    loadSpecEvidence: "LEG CURL MNIC ... Smart Pin (2.5 kg - 5 lbs weight stack increment). ... Weight Stack Standard: kg 80 lbs 160 Plus: kg 125 lbs 250",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 125 kg. The brochure also prints lbs figures for the same options: Standard 160 lbs, Plus 250 lbs (printed values, not a conversion made here).",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Seated leg curl: seat and back pad adjust together, ROM lever sets the start angle, dual roller pad.",
        evidence: "Seat and back pad adjust together ... The ROM lever adjustment changes the starting angle ... The dual roller pad eliminates one adjustment from traditional seated leg curls",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1231 mm (48 in), width 1072 mm (42 in), height 1498 mm (59 in); machine weight 260 kg (573 lbs).",
        evidence: "Length: mm 1231 in 48 Width: mm 1072 in 42 Height: mm 1498 in 59 Machine weight: kg 260 lbs 573",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 83) gives the specs for exactly this model code (MNIC); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-selection-700-leg-press",
    brand: "Technogym",
    model: "Selection 700 Leg Press (MNAC)",
    aliases: [
      "selection 700 leg press",
      "selection leg press",
      "MNAC",
      "technogym leg press"
    ],
    market: "commercial",
    typeId: "leg-press-machine",
    loadSpec: {
      unit: "kg",
      kind: "stack",
      max: 190
    },
    loadSpecEvidence: "LEG PRESS MNAC ... Weight Stack Standard: kg 190 lbs 380 Plus: kg 250 lbs 500",
    loadSpecNote: "Standard stack recorded in kg. Plus (heavier) stack option: 250 kg. The brochure also prints lbs figures for the same options: Standard 380 lbs, Plus 500 lbs (printed values, not a conversion made here). No stack increment is recorded for this machine.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Selectorized leg press on a rail inclined 20 degrees, with a large foot support.",
        evidence: "Large foot support increases exercise variety. ... 20 degree rail inclination minimizes the impact of bodyweight.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 2076 mm (82 in), width 1222 mm (48 in), height 1825 mm (72 in); machine weight 581 kg (1280 lbs).",
        evidence: "Length: mm 2076 in 82 Width: mm 1222 in 48 Height: mm 1825 in 72 Machine weight: kg 581 lbs 1280",
        sourceIdx: [
          0
        ]
      },
      {
        text: "The brochure's 'Smart Pin (2.5 kg - 5 lbs weight stack increment)' line is not printed for this machine (it is for most other Selection 700 machines), so no increment is recorded.",
        evidence: "LEG PRESS MNAC ... Weight Stack Standard: kg 190 lbs 380 Plus: kg 250 lbs 500",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3",
        title: "Selection Strength Training (brochure 0S001416AG-UK 08/26, Selection 900 and Selection 700)",
        publisher: "Technogym",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "medium",
    confidenceReason: "Technogym's own Selection brochure (PDF from technogym.com, code 0S001416AG-UK 08/26, brochure page 85) gives the specs for exactly this model code (MNAC); medium rather than high because the stack is sold in Standard and Plus versions and in kg or lbs builds, so a given unit may differ. Read as raw PDF text; the product web page itself returned 403 to curl."
  },
  {
    id: "technogym-pure-strength-chest-press",
    brand: "Technogym",
    model: "Pure Strength Chest Press (MG0500)",
    aliases: [
      "pure strength chest press",
      "purestrength chest press",
      "MG0500",
      "MG05",
      "pure chest press"
    ],
    market: "commercial",
    typeId: "plate-loaded-chest-press",
    loadSpec: {
      unit: "kg",
      kind: "plate_loaded"
    },
    loadSpecEvidence: "Strength / Plate Loaded / Purestrength ... Chest Press MG0500 ... Max Load: kg 200 lbs 441",
    loadSpecNote: "Plate-loaded; no starting resistance in kg or lb is published in this catalogue. 'Max Load: kg 200 lbs 441' is kept as a note, not as loadSpec.max.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Independent movement arms; handles converge during the movement.",
        evidence: "Independent movement arms provide more balanced strength improvement and offer the choice of training one arm at a time ... The trajectory of the handles converge during movement",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Catalogue 'Max Load': 200 kg (441 lbs) of plates as printed; the catalogue does not say whether this counts any starting resistance, so it is not recorded as a load limit.",
        evidence: "Chest Press MG0500 ... Max Load: kg 200 lbs 441",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1500 mm (59 in), width 1200 mm (47 in), height 1715 mm (67 in); machine weight 164 kg (362 lbs).",
        evidence: "Length: mm 1500 in 59 Width: mm 120 0 in 47 Height: mm 1715 in 67 Machine Weight: kg 164 lbs 362",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://fitnesssuperstore.info/pdfs/Technogym%20Purestrength%20Product%20Line%20Manual.pdf",
        title: "Technogym Purestrength Product Line Manual (Technogym catalogue pages 162-175: Strength / Plate Loaded / Purestrength)",
        publisher: "Technogym (catalogue PDF hosted by Fitness Superstore)",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "low",
    confidenceReason: "Specs come from Technogym's own catalogue pages (Purestrength product line, pages 162-175) but in an older copy (PDF metadata dated 2008-2012) hosted by a retailer, read as raw PDF text; the current technogym.com product page returned 403 to curl and the current Pure Strength catalogue PDF exceeded the fetch size limit, so the current model's figures could not be confirmed."
  },
  {
    id: "technogym-pure-strength-incline-chest-press",
    brand: "Technogym",
    model: "Pure Strength Incline Chest Press (MG1500)",
    aliases: [
      "pure strength incline chest press",
      "purestrength incline chest press",
      "MG1500",
      "MG15",
      "pure incline chest press",
      "incline press"
    ],
    market: "commercial",
    typeId: "plate-loaded-incline-press",
    loadSpec: {
      unit: "kg",
      kind: "plate_loaded"
    },
    loadSpecEvidence: "Strength / Plate Loaded / Purestrength ... Incline Chest Press MG1500 ... Max Load: kg 160 lbs 353",
    loadSpecNote: "Plate-loaded; no starting resistance in kg or lb is published in this catalogue (it says the counterbalance reduces starting resistance to 500 gr). 'Max Load: kg 160 lbs 353' is kept as a note, not as loadSpec.max.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Independent movement arms; handles converge during the movement.",
        evidence: "Independent movement arms provide more balanced strength improvement and offer the choice of training one arm at a time ... The trajectory of the handles converge during movement",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Catalogue 'Max Load': 160 kg (353 lbs) of plates as printed; the catalogue does not say whether this counts any starting resistance, so it is not recorded as a load limit.",
        evidence: "Incline Chest Press MG1500 ... Max Load: kg 160 lbs 353",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1540 mm (61 in), width 1030 mm (41 in), height 1685 mm (66 in); machine weight 160 kg (353 lbs).",
        evidence: "Length: mm 1540 in 61 Width: mm 1030 in 41 Height: mm 1685 in 66 Machine Weight: kg 160 lbs 353",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Each arm is counterbalanced; the catalogue gives the starting resistance as 500 gr.",
        evidence: "The counterbalance on each arm reduces starting resistance to 500 gr.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://fitnesssuperstore.info/pdfs/Technogym%20Purestrength%20Product%20Line%20Manual.pdf",
        title: "Technogym Purestrength Product Line Manual (Technogym catalogue pages 162-175: Strength / Plate Loaded / Purestrength)",
        publisher: "Technogym (catalogue PDF hosted by Fitness Superstore)",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "low",
    confidenceReason: "Specs come from Technogym's own catalogue pages (Purestrength product line, pages 162-175) but in an older copy (PDF metadata dated 2008-2012) hosted by a retailer, read as raw PDF text; the current technogym.com product page returned 403 to curl and the current Pure Strength catalogue PDF exceeded the fetch size limit, so the current model's figures could not be confirmed."
  },
  {
    id: "technogym-pure-strength-shoulder-press",
    brand: "Technogym",
    model: "Pure Strength Shoulder Press (MG3500)",
    aliases: [
      "pure strength shoulder press",
      "purestrength shoulder press",
      "MG3500",
      "MG35",
      "pure shoulder press"
    ],
    market: "commercial",
    typeId: "plate-loaded-shoulder-press",
    loadSpec: {
      unit: "kg",
      kind: "plate_loaded"
    },
    loadSpecEvidence: "Strength / Plate Loaded / Purestrength ... Shoulder Press MG3500 ... Max Load: kg 200 lbs 441",
    loadSpecNote: "Plate-loaded; no starting resistance in kg or lb is published in this catalogue (it says the counterbalance reduces starting resistance to 500 gr). 'Max Load: kg 200 lbs 441' is kept as a note, not as loadSpec.max.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Independent movement arms; overhead press in the frontal plane.",
        evidence: "Movement replicates the overhead press in the frontal plane. ... Independent movement arms provide more balanced strength improvement",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Catalogue 'Max Load': 200 kg (441 lbs) of plates as printed; the catalogue does not say whether this counts any starting resistance, so it is not recorded as a load limit.",
        evidence: "Shoulder Press MG3500 ... Max Load: kg 200 lbs 441",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1290 mm (51 in), width 1260 mm (50 in), height 1485 mm (58 in); machine weight 140 kg (309 lbs).",
        evidence: "Length: mm 1290 in 51 Width: mm 1260 in 50 Height: mm 1485 in 58 Machine Weight: kg 140 lbs 309",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Each arm is counterbalanced; the catalogue gives the starting resistance as 500 gr.",
        evidence: "The counterbalance on each arm reduces starting resistance to 500 gr.",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://fitnesssuperstore.info/pdfs/Technogym%20Purestrength%20Product%20Line%20Manual.pdf",
        title: "Technogym Purestrength Product Line Manual (Technogym catalogue pages 162-175: Strength / Plate Loaded / Purestrength)",
        publisher: "Technogym (catalogue PDF hosted by Fitness Superstore)",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "low",
    confidenceReason: "Specs come from Technogym's own catalogue pages (Purestrength product line, pages 162-175) but in an older copy (PDF metadata dated 2008-2012) hosted by a retailer, read as raw PDF text; the current technogym.com product page returned 403 to curl and the current Pure Strength catalogue PDF exceeded the fetch size limit, so the current model's figures could not be confirmed."
  },
  {
    id: "technogym-pure-strength-low-row",
    brand: "Technogym",
    model: "Pure Strength Low Row (MG2500)",
    aliases: [
      "pure strength low row",
      "purestrength low row",
      "MG2500",
      "MG25",
      "pure low row"
    ],
    market: "commercial",
    typeId: "plate-loaded-row",
    loadSpec: {
      unit: "kg",
      kind: "plate_loaded"
    },
    loadSpecEvidence: "Strength / Plate Loaded / Purestrength ... Low Row MG2500 ... Max Load: kg 200 lbs 441",
    loadSpecNote: "Plate-loaded; no starting resistance in kg or lb is published in this catalogue. 'Max Load: kg 200 lbs 441' is kept as a note, not as loadSpec.max.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Independent movement arms, dual handgrip positions and a central fixed handle for one-arm work.",
        evidence: "Upward movement pattern. Dual handgrip positions ... Independent movement arms ... Central fixed handle is provided to improve stability when performing unilateral exercises.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Catalogue 'Max Load': 200 kg (441 lbs) of plates as printed; the catalogue does not say whether this counts any starting resistance, so it is not recorded as a load limit.",
        evidence: "Low Row MG2500 ... Max Load: kg 200 lbs 441",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1320 mm (52 in), width 1250 mm (49 in), height 1630 mm (64 in); machine weight 125 kg (276 lbs).",
        evidence: "Length: mm 1320 in 52 Width: mm 1250 in 49 Height: mm 1630 in 64 Machine Weight: kg 125 lbs 276",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://fitnesssuperstore.info/pdfs/Technogym%20Purestrength%20Product%20Line%20Manual.pdf",
        title: "Technogym Purestrength Product Line Manual (Technogym catalogue pages 162-175: Strength / Plate Loaded / Purestrength)",
        publisher: "Technogym (catalogue PDF hosted by Fitness Superstore)",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "low",
    confidenceReason: "Specs come from Technogym's own catalogue pages (Purestrength product line, pages 162-175) but in an older copy (PDF metadata dated 2008-2012) hosted by a retailer, read as raw PDF text; the current technogym.com product page returned 403 to curl and the current Pure Strength catalogue PDF exceeded the fetch size limit, so the current model's figures could not be confirmed."
  },
  {
    id: "technogym-pure-strength-row",
    brand: "Technogym",
    model: "Pure Strength Row (MG3000)",
    aliases: [
      "pure strength row",
      "purestrength row",
      "MG3000",
      "MG30",
      "pure row",
      "seated row"
    ],
    market: "commercial",
    typeId: "plate-loaded-row",
    loadSpec: {
      unit: "kg",
      kind: "plate_loaded"
    },
    loadSpecEvidence: "Strength / Plate Loaded / Purestrength ... Row MG3000 ... Max Load: kg 200 lbs 441",
    loadSpecNote: "Plate-loaded; no starting resistance in kg or lb is published in this catalogue. 'Max Load: kg 200 lbs 441' is kept as a note, not as loadSpec.max.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Independent movement arms, dual handgrip positions, a central fixed handle and large footplates.",
        evidence: "Dual handgrip positions ... Independent movement arms ... Central fixed handle ... Large footplates offer maximum support and comfort for the user.",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Catalogue 'Max Load': 200 kg (441 lbs) of plates as printed; the catalogue does not say whether this counts any starting resistance, so it is not recorded as a load limit.",
        evidence: "Row MG3000 ... Max Load: kg 200 lbs 441",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1190 mm (47 in), width 1380 mm (54 in), height 1300 mm (51 in); machine weight 135 kg (298 lbs).",
        evidence: "Length: mm 1190 in 47 Width: mm 1380 in 54 Height: mm 130 0 in 51 Machine Weight: kg 135 lbs 298",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://fitnesssuperstore.info/pdfs/Technogym%20Purestrength%20Product%20Line%20Manual.pdf",
        title: "Technogym Purestrength Product Line Manual (Technogym catalogue pages 162-175: Strength / Plate Loaded / Purestrength)",
        publisher: "Technogym (catalogue PDF hosted by Fitness Superstore)",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "low",
    confidenceReason: "Specs come from Technogym's own catalogue pages (Purestrength product line, pages 162-175) but in an older copy (PDF metadata dated 2008-2012) hosted by a retailer, read as raw PDF text; the current technogym.com product page returned 403 to curl and the current Pure Strength catalogue PDF exceeded the fetch size limit, so the current model's figures could not be confirmed."
  },
  {
    id: "technogym-pure-strength-pulldown",
    brand: "Technogym",
    model: "Pure Strength Pulldown (MG2000)",
    aliases: [
      "pure strength pulldown",
      "purestrength pulldown",
      "MG2000",
      "MG20",
      "pure pulldown",
      "lat pulldown"
    ],
    market: "commercial",
    typeId: "plate-loaded-pulldown",
    loadSpec: {
      unit: "kg",
      kind: "plate_loaded"
    },
    loadSpecEvidence: "Strength / Plate Loaded / Purestrength ... Pulldown MG2000 ... Max Load: kg 200 lbs 441",
    loadSpecNote: "Plate-loaded; no starting resistance in kg or lb is published in this catalogue. 'Max Load: kg 200 lbs 441' is kept as a note, not as loadSpec.max.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Independent movement arms; thigh rollers.",
        evidence: "Independent movement arms provide more balanced strength improvement ... Thigh rollers lock user into position under high loads",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Catalogue 'Max Load': 200 kg (441 lbs) of plates as printed; the catalogue does not say whether this counts any starting resistance, so it is not recorded as a load limit.",
        evidence: "Pulldown MG2000 ... Max Load: kg 200 lbs 441",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1110 mm (44 in), width 1740 mm (69 in), height 1990 mm (78 in); machine weight 150 kg (331 lbs).",
        evidence: "Length: mm 1110 in 44 Width: mm 1740 in 69 Height: mm 1990 in 78 Machine Weight: kg 150 lbs 331",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://fitnesssuperstore.info/pdfs/Technogym%20Purestrength%20Product%20Line%20Manual.pdf",
        title: "Technogym Purestrength Product Line Manual (Technogym catalogue pages 162-175: Strength / Plate Loaded / Purestrength)",
        publisher: "Technogym (catalogue PDF hosted by Fitness Superstore)",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "low",
    confidenceReason: "Specs come from Technogym's own catalogue pages (Purestrength product line, pages 162-175) but in an older copy (PDF metadata dated 2008-2012) hosted by a retailer, read as raw PDF text; the current technogym.com product page returned 403 to curl and the current Pure Strength catalogue PDF exceeded the fetch size limit, so the current model's figures could not be confirmed."
  },
  {
    id: "technogym-pure-strength-leg-press",
    brand: "Technogym",
    model: "Pure Strength Leg Press (MG5000)",
    aliases: [
      "pure strength leg press",
      "purestrength leg press",
      "MG5000",
      "MG50",
      "pure leg press"
    ],
    market: "commercial",
    typeId: "leg-press-machine",
    loadSpec: {
      unit: "kg",
      kind: "plate_loaded"
    },
    loadSpecEvidence: "Strength / Plate Loaded / Purestrength ... Leg Press MG5000 ... Max Load: kg 480 lbs 1058",
    loadSpecNote: "Plate-loaded; no starting resistance in kg or lb is published in this catalogue. 'Max Load: kg 480 lbs 1058' is kept as a note, not as loadSpec.max.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Plate-loaded leg press with a large foot plate; the weight plates move on a rotary path (not described as a 45-degree sled).",
        evidence: "The large foot plate increases the variety of exercise possible. ... The rotary path of the weight plates provides an optimal resistance profile",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Catalogue 'Max Load': 480 kg (1058 lbs) of plates as printed; the catalogue does not say whether this counts any starting resistance, so it is not recorded as a load limit.",
        evidence: "Leg Press MG5000 ... Max Load: kg 480 lbs 1058",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1780 mm (70 in), width 2060 mm (81 in), height 1525 mm (60 in); machine weight 215 kg (474 lbs).",
        evidence: "Length: mm 1780 in 70 Width: mm 2060 in 81 Height: mm 1525 in 60 Machine Weight: kg 215 lbs 474",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://fitnesssuperstore.info/pdfs/Technogym%20Purestrength%20Product%20Line%20Manual.pdf",
        title: "Technogym Purestrength Product Line Manual (Technogym catalogue pages 162-175: Strength / Plate Loaded / Purestrength)",
        publisher: "Technogym (catalogue PDF hosted by Fitness Superstore)",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "low",
    confidenceReason: "Specs come from Technogym's own catalogue pages (Purestrength product line, pages 162-175) but in an older copy (PDF metadata dated 2008-2012) hosted by a retailer, read as raw PDF text; the current technogym.com product page returned 403 to curl and the current Pure Strength catalogue PDF exceeded the fetch size limit, so the current model's figures could not be confirmed."
  },
  {
    id: "technogym-pure-strength-rear-kick",
    brand: "Technogym",
    model: "Pure Strength Rear Kick (MG4000)",
    aliases: [
      "pure strength rear kick",
      "purestrength rear kick",
      "MG4000",
      "MG40",
      "pure rear kick",
      "glute kickback"
    ],
    market: "commercial",
    typeId: "glute-kickback-machine",
    loadSpec: {
      unit: "kg",
      kind: "plate_loaded"
    },
    loadSpecEvidence: "Strength / Plate Loaded / Purestrength ... Rear Kick MG4000 ... Max Load: kg 120 lbs 265",
    loadSpecNote: "Plate-loaded; no starting resistance in kg or lb is published in this catalogue. 'Max Load: kg 120 lbs 265' is kept as a note, not as loadSpec.max.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Plate-loaded rear kick with a large foot support, a pelvic pad and a ground leg pad.",
        evidence: "Rear Kick MG4000 ... Large foot support increases exercise variety possible. The pelvic pad allows users to relax the back while the ground leg pad",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Catalogue 'Max Load': 120 kg (265 lbs) of plates as printed; the catalogue does not say whether this counts any starting resistance, so it is not recorded as a load limit.",
        evidence: "Rear Kick MG4000 ... Max Load: kg 120 lbs 265",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1115 mm (44 in), width 1330 mm (52 in), height 1650 mm (65 in); machine weight 140 kg (309 lbs).",
        evidence: "Length: mm 1115 in 44 Width: mm 1330 in 52 Height: mm 1650 in 65 Machine Weight: kg 140 lbs 309",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://fitnesssuperstore.info/pdfs/Technogym%20Purestrength%20Product%20Line%20Manual.pdf",
        title: "Technogym Purestrength Product Line Manual (Technogym catalogue pages 162-175: Strength / Plate Loaded / Purestrength)",
        publisher: "Technogym (catalogue PDF hosted by Fitness Superstore)",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "low",
    confidenceReason: "Specs come from Technogym's own catalogue pages (Purestrength product line, pages 162-175) but in an older copy (PDF metadata dated 2008-2012) hosted by a retailer, read as raw PDF text; the current technogym.com product page returned 403 to curl and the current Pure Strength catalogue PDF exceeded the fetch size limit, so the current model's figures could not be confirmed."
  },
  {
    id: "technogym-pure-strength-olympic-half-rack",
    brand: "Technogym",
    model: "Pure Strength Olympic Half Rack (PG10)",
    aliases: [
      "olympic half rack",
      "pure strength half rack",
      "purestrength half rack",
      "PG10",
      "technogym half rack"
    ],
    market: "commercial",
    typeId: "squat-rack",
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: "Multi-angle chin handles",
        evidence: "Olympic Half Rack PG10 ... 2 foldable footplates enable user to reach the chin up handles and allow assistance ... Multi-angle chin handles",
        sourceIdx: [
          0
        ]
      },
      {
        typeId: "dip-station",
        name: "Dip handles",
        evidence: "Olympic Half Rack PG10 ... Multi-angle chin handles ... Dip handles",
        sourceIdx: [
          0
        ]
      }
    ],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Walkthrough design with an integrated barbell storage holder and two foldable footplates.",
        evidence: "Walkthrough design 2 foldable footplates enable user to reach the chin up handles and allow assistance Integrated barbell storage holder",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Size as printed: length 1406 mm (55 in), width 1260 mm (50 in), height 2363 mm (93 in); machine weight 210 kg (463 lbs).",
        evidence: "Length: mm 1406 in 55 Width: mm 1260 in 50 Height: mm 2363 in 93 Machine Weight: kg 210 lbs 463",
        sourceIdx: [
          0
        ]
      },
      {
        text: "Optional set (code A0000447) connects the Adjustable Bench to the Half Rack; plate holder sets are a separate code.",
        evidence: "Optional: Connect Adjustable Bench-Rack Set (code A0000447)to connect the Adjustable Bench to the Half Rack Olympic Half Rack Holder Set (code A0000374) 5 sets required",
        sourceIdx: [
          0
        ]
      }
    ],
    sources: [
      {
        url: "https://fitnesssuperstore.info/pdfs/Technogym%20Purestrength%20Product%20Line%20Manual.pdf",
        title: "Technogym Purestrength Product Line Manual (Technogym catalogue pages 162-175: Strength / Plate Loaded / Purestrength)",
        publisher: "Technogym (catalogue PDF hosted by Fitness Superstore)",
        retrievedOn: "2026-12-15"
      }
    ],
    confidence: "low",
    confidenceReason: "From Technogym's own catalogue pages but in an older copy (PDF metadata dated 2008-2012) hosted by a retailer, read as raw PDF text; no rated capacity is published there, and the current product page could not be read in raw text (403 to curl)."
  }
];

export const GAPS: ModelResearchGap[] = [
  {
    brand: "Technogym",
    what: "Cable stations: Dual Adjustable Pulley Performance (MB43) / Fitness (MB44), Cable Crossover (MQ0C), Cable Station 4/8/12/16, Adjustable Pulley, High Low Pulley, Cable Tower",
    reason: "technogym.com answers plain curl with HTTP 403 (CloudFront 'Request blocked'), so the product pages could only be read as WebFetch model summaries, which the sourcing rule does not accept on their own. No catalogue PDF link was exposed on these pages. Summary-only leads are listed in the research log, not in the data.",
    tried: [
      "curl -sL https://www.technogym.com/en-US/ (403)",
      "WebFetch https://www.technogym.com/en-US/category/cable-stations/ (summary only)",
      "WebFetch https://www.technogym.com/en-US/product/dual-adjustable-pulley-performance_MB43.html (summary only)",
      "WebFetch https://www.technogym.com/en-US/product/cable-crossover_MQ0C.html (summary only)"
    ]
  },
  {
    brand: "Technogym",
    what: "Current Pure Strength line (MG05, MG15, MG25, MG30, MG35, MG50, Linear Leg Press MG75, Hack Squat MG85, Belt Squat MG86, Hip Thrust MG80, etc.): current specs, starting resistance per arm",
    reason: "Product pages are 403 to curl; the catalogue PDF linked from the product page is larger than the WebFetch 10 MB limit and also 403 to curl. Only an older catalogue copy hosted by a retailer could be read in raw text (used, marked low confidence). Hack Squat, Linear Leg Press, Belt Squat, Hip Thrust, Wide Chest Press, Calf are not in the data.",
    tried: [
      "WebFetch https://www.technogym.com/en-US/category/pure-strength/ (summary only: product list)",
      "WebFetch https://www.technogym.com/en-US/product/pure-strength-chest-press_MG05.html (summary only)",
      "WebFetch https://www.technogym.com/marketing-support/download/F86AEAE5-E141-4282-8645-1EFED4C844F4 (maxContentLength 10485760 exceeded)",
      "curl https://fitnesssuperstore.info/pdfs/Technogym%20Purestrength%20Product%20Line%20Manual.pdf (200, read)"
    ]
  },
  {
    brand: "Technogym",
    what: "Multipower / Smith machine (MB82): bar weight, counterbalance, capacity",
    reason: "Product page is 403 to curl; a search summary reported dimensions and machine weight but no bar weight. No raw-text source found.",
    tried: [
      "WebSearch technogym.com Multipower specifications",
      "https://www.technogym.com/en-US/product/multipower_MB82.html (not readable in raw text)"
    ]
  },
  {
    brand: "Technogym",
    what: "Element+ and Artis selectorized lines; Easy Chin Dip (assisted chin/dip)",
    reason: "Category URLs guessed for Element returned 404; no official PDF with these lines could be fetched in raw text (archiexpo/medicalexpo catalogue mirrors return 403 to curl and are third-party). The Selection brochure used here does not contain an assisted chin/dip machine.",
    tried: [
      "WebFetch https://www.technogym.com/en-US/category/element/ (404)",
      "WebFetch https://www.technogym.com/en-US/category/strength-training/ (404)",
      "WebSearch technogym.com Element+ chest press",
      "curl https://pdf.archiexpo.com/pdf/technogym/pure/5169-437570.html (403)"
    ]
  },
  {
    brand: "Technogym",
    what: "Selection 900 / 700 stack increments in lbs builds, lightest setting (min), and which machines other than those stated have the Smart Pin",
    reason: "The brochure prints only Standard/Plus stack totals and, for most Selection 700 machines, 'Smart Pin (2.5 kg - 5 lbs weight stack increment)'. Plate size and minimum load are not printed.",
    tried: [
      "Selection brochure PDF (all 92 pages read as text)"
    ]
  }
];
