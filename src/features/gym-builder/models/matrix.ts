import type { EquipmentModel, ModelResearchGap } from "./types";

/**
 * Matrix Fitness (Johnson Health Tech), commercial strength. Researched 2026-12-15.
 * Every number below was read in this pass in Matrix's 2026 strength brochure PDF (raw text
 * extracted from the PDF and checked against the rendered page) or, where marked, in a
 * retailer's server-rendered copy of the Matrix spec table. Units are the lb side of the
 * kg / lbs pairs the sources print. See matrix-research.md for the lines relied on.
 */
export const MODELS: EquipmentModel[] = [
  {
    "id": "matrix-ultra-seated-leg-curl-g7-s72",
    "brand": "Matrix Fitness",
    "model": "Ultra Seated Leg Curl (G7-S72)",
    "aliases": [
      "ultra seated leg curl",
      "g7-s72",
      "g7s72",
      "matrix seated leg curl",
      "ultra series leg curl"
    ],
    "market": "commercial",
    "typeId": "seated-leg-curl-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200,
      "increment": 10
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S72 148.5 117 135 58.4 46 53 314.7 694 90 200\" (PDF page 25). Retailer spec table: \"TOTAL STACK WEIGHT: 90 kg / 200 lbs.\", \"WEIGHT PLATE INCREMENTS: 4.5 kg / 10 lbs\".",
    "loadSpecNote": "The stack figure excludes the add-on incremental weights (listed max training weight 207.5 lbs). Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S72B and Ultra Base Heavy Stack G7-S72BH are separate versions; their stacks are not recorded here.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 58.4 x 46 x 53 in (148.5 x 117 x 135 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S72 148.5 117 135 58.4 46 53 314.7 694 90 200\" (PDF page 25)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Add-on incremental weight system: 2.5, 5, 7.5 lbs; listed max training weight 207.5 lbs.",
        "evidence": "\"INCREMENTAL WEIGHT SYSTEM: 1.1, 2.3, 3.4 kg / 2.5, 5, 7.5 lbs\"; \"MAX TRAINING WEIGHT: 93.4 kg / 207.5 lbs\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "User adjustments: 8 position back pad, 5 start positions, 4 position ankle pad, 10 position thigh pad (including top rest position).",
        "evidence": "\"USER ADJUSTMENT RANGE: 8 position back pad, 5 start positions, 4 position ankle pad, 10 position thigh pad (including top rest position)\"",
        "sourceIdx": [
          1
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-seated-leg-curl",
        "title": "Ultra Seated Leg Curl (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S72 in Matrix's own 2026 strength brochure (read as raw PDF text and checked against the rendered page). Plate increment comes from a retailer's copy of the Matrix spec table (same stack weight as the brochure), not from a Matrix-hosted page: matrixfitness.com product pages are a JavaScript shell and could not be read as raw text. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ."
  },
  {
    "id": "matrix-ultra-prone-leg-curl-g7-s73",
    "brand": "Matrix Fitness",
    "model": "Ultra Prone Leg Curl (G7-S73)",
    "aliases": [
      "ultra prone leg curl",
      "g7-s73",
      "g7s73",
      "matrix prone leg curl",
      "matrix lying leg curl"
    ],
    "market": "commercial",
    "typeId": "lying-leg-curl-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200,
      "increment": 10
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S73 173 112 135 68 44 53 271.5 598.5 90 200\" (PDF page 25). Retailer spec table: \"TOTAL STACK WEIGHT: 90 kg / 200 lbs.\", \"WEIGHT PLATE INCREMENTS: 4.5 kg / 10 lbs\".",
    "loadSpecNote": "The stack figure excludes the add-on incremental weights (listed max training weight 207.5 lbs). Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S73B and Ultra Base Heavy Stack G7-S73BH are separate versions; their stacks are not recorded here.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 68 x 44 x 53 in (173 x 112 x 135 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S73 173 112 135 68 44 53 271.5 598.5 90 200\" (PDF page 25)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Add-on incremental weight system: 2.5, 5, 7.5 lbs; listed max training weight 207.5 lbs.",
        "evidence": "\"INCREMENTAL WEIGHT SYSTEM: 1.1, 2.3, 3.4 kg / 2.5, 5, 7.5 lbs\"; \"MAX TRAINING WEIGHT: 93.4 kg / 207.5 lbs\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "User adjustments: 4 position ankle pad, 5 start positions.",
        "evidence": "\"USER ADJUSTMENT RANGE: 4 position ankle pad, 5 start positions\"",
        "sourceIdx": [
          1
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/prone-leg-curl",
        "title": "Ultra Prone Leg Curl (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S73 in Matrix's own 2026 strength brochure (read as raw PDF text and checked against the rendered page). Plate increment comes from a retailer's copy of the Matrix spec table (same stack weight as the brochure), not from a Matrix-hosted page: matrixfitness.com product pages are a JavaScript shell and could not be read as raw text. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ."
  },
  {
    "id": "matrix-ultra-leg-extension-g7-s71",
    "brand": "Matrix Fitness",
    "model": "Ultra Leg Extension (G7-S71)",
    "aliases": [
      "ultra leg extension",
      "g7-s71",
      "g7s71",
      "matrix leg extension"
    ],
    "market": "commercial",
    "typeId": "leg-extension-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 240,
      "increment": 10
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S71 152.4 125.9 135 60 49.6 53 299.7 661 108 240\" (PDF page 24). Retailer spec table: \"TOTAL STACK WEIGHT: 108 kg / 240 lbs\", \"WEIGHT PLATE INCREMENTS: 4.5 kg / 10 lbs\".",
    "loadSpecNote": "The stack figure excludes the add-on incremental weights (listed max training weight 247.5 lbs). Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S71B and Ultra Base Heavy Stack G7-S71BH are separate versions; their stacks are not recorded here.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 60 x 49.6 x 53 in (152.4 x 125.9 x 135 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S71 152.4 125.9 135 60 49.6 53 299.7 661 108 240\" (PDF page 24)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Add-on incremental weight system: 2.5, 5, 7.5 lbs; listed max training weight 247.5 lbs.",
        "evidence": "\"INCREMENTAL WEIGHT SYSTEM: 1.1, 2.3, 3.4 kg / 2.5, 5, 7.5 lbs\"; \"MAX TRAINING WEIGHT: 111.4 kg / 247.5 lbs\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "User adjustments: 8 position back pad w/total range of 40 degrees, 6 Tibia pad positions 10 degrees apart.",
        "evidence": "\"USER ADJUSTMENT RANGE: 8 position back pad w/total range of 40 degrees, 6 Tibia pad positions 10 degrees apart\"",
        "sourceIdx": [
          1
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-leg-extension",
        "title": "Ultra Leg Extension (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S71 in Matrix's own 2026 strength brochure (read as raw PDF text and checked against the rendered page). Plate increment comes from a retailer's copy of the Matrix spec table (same stack weight as the brochure), not from a Matrix-hosted page: matrixfitness.com product pages are a JavaScript shell and could not be read as raw text. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ."
  },
  {
    "id": "matrix-ultra-leg-press-g7-s70",
    "brand": "Matrix Fitness",
    "model": "Ultra Leg Press (G7-S70)",
    "aliases": [
      "ultra leg press",
      "g7-s70",
      "g7s70",
      "matrix leg press",
      "matrix seated leg press"
    ],
    "market": "commercial",
    "typeId": "leg-press-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 400,
      "increment": 20
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S70 206 113 152 80.9 44.3 59.9 440 970 180 400\" (PDF page 24). Retailer spec table: \"TOTAL STACK WEIGHT: 180 kg / 400 lbs\", \"WEIGHT PLATE INCREMENTS: 9 kg / 20 lbs\".",
    "loadSpecNote": "The stack figure excludes the add-on incremental weights (listed max training weight 415 lbs). Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S70B and Ultra Base Heavy Stack G7-S70BH are separate versions; their stacks are not recorded here.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 80.9 x 44.3 x 59.9 in (206 x 113 x 152 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S70 206 113 152 80.9 44.3 59.9 440 970 180 400\" (PDF page 24)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Add-on incremental weight system: 5, 10, 15 lbs; listed max training weight 415 lbs.",
        "evidence": "\"INCREMENTAL WEIGHT SYSTEM: 2.3, 4.5, 6.8 kg / 5, 10, 15 lbs\"; \"MAX TRAINING WEIGHT: 186.8 kg / 415 lbs\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "User adjustments: 8 position sled.",
        "evidence": "\"USER ADJUSTMENT RANGE: 8 position sled\"",
        "sourceIdx": [
          1
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/leg-press",
        "title": "Ultra Leg Press (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S70 in Matrix's own 2026 strength brochure (read as raw PDF text and checked against the rendered page). Plate increment comes from a retailer's copy of the Matrix spec table (same stack weight as the brochure), not from a Matrix-hosted page: matrixfitness.com product pages are a JavaScript shell and could not be read as raw text. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ."
  },
  {
    "id": "matrix-ultra-diverging-lat-pulldown-g7-s33",
    "brand": "Matrix Fitness",
    "model": "Ultra Diverging Lat Pulldown (G7-S33)",
    "aliases": [
      "ultra lat pulldown",
      "ultra diverging lat pulldown",
      "g7-s33",
      "g7s33",
      "matrix lat pulldown"
    ],
    "market": "commercial",
    "typeId": "lat-pulldown-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 240,
      "increment": 10
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S33 152 161 195 59.6 63.1 76.7 380 838 108 240\" (PDF page 20). Retailer spec table: \"TOTAL STACK WEIGHT: 108 kg / 240 lbs\", \"WEIGHT PLATE INCREMENTS: 4.5 kg / 10 lbs\".",
    "loadSpecNote": "The stack figure excludes the add-on incremental weights (listed max training weight 247.5 lbs). Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S33B and Ultra Base Heavy Stack G7-S33BH are separate versions; their stacks are not recorded here.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 59.6 x 63.1 x 76.7 in (152 x 161 x 195 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S33 152 161 195 59.6 63.1 76.7 380 838 108 240\" (PDF page 20)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Add-on incremental weight system: 2.5, 5, 7.5 lbs; listed max training weight 247.5 lbs.",
        "evidence": "\"INCREMENTAL WEIGHT SYSTEM: 1.1, 2.3, 3.4 kg / 2.5, 5, 7.5 lbs\"; \"MAX TRAINING WEIGHT: 111.4 kg / 247.5 lbs\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "Independent diverging arms; thigh pads and seat adjust.",
        "evidence": "\"Independent diverging movement provides a natural path of motion ... Thigh pads and seat easily adjust\" (brochure, PDF page 20)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-diverging-lat-pulldown",
        "title": "Ultra Diverging Lat Pulldown (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S33 in Matrix's own 2026 strength brochure (read as raw PDF text and checked against the rendered page). Plate increment comes from a retailer's copy of the Matrix spec table (same stack weight as the brochure), not from a Matrix-hosted page: matrixfitness.com product pages are a JavaScript shell and could not be read as raw text. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ."
  },
  {
    "id": "matrix-ultra-diverging-seated-row-g7-s34",
    "brand": "Matrix Fitness",
    "model": "Ultra Diverging Seated Row (G7-S34)",
    "aliases": [
      "ultra seated row",
      "ultra diverging seated row",
      "g7-s34",
      "g7s34",
      "matrix seated row"
    ],
    "market": "commercial",
    "typeId": "row-machine-selectorized",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 240,
      "increment": 10
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S34 158 138.5 140.5 62.2 54.5 55.3 344 758.5 108 240\" (PDF page 20). Retailer spec table: \"TOTAL STACK WEIGHT: 108 kg / 240 lbs\", \"WEIGHT PLATE INCREMENTS: 4.5 kg / 10 lbs\".",
    "loadSpecNote": "The stack figure excludes the add-on incremental weights (listed max training weight 247.5 lbs). Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S34B and Ultra Base Heavy Stack G7-S34BH are separate versions; their stacks are not recorded here.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 62.2 x 54.5 x 55.3 in (158 x 138.5 x 140.5 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S34 158 138.5 140.5 62.2 54.5 55.3 344 758.5 108 240\" (PDF page 20)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Add-on incremental weight system: 2.5, 5, 7.5 lbs; listed max training weight 247.5 lbs.",
        "evidence": "\"INCREMENTAL WEIGHT SYSTEM: 1.1, 2.3, 3.4 kg / 2.5, 5, 7.5 lbs\"; \"MAX TRAINING WEIGHT: 111.4 kg / 247.5 lbs\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "User adjustments: 7 position seat, 9 position chest pad.",
        "evidence": "\"USER ADJUSTMENT RANGE: 7 position seat, 9 position chest pad\"",
        "sourceIdx": [
          1
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-diverging-seated-row",
        "title": "Ultra Diverging Seated Row (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S34 in Matrix's own 2026 strength brochure (read as raw PDF text and checked against the rendered page). Plate increment comes from a retailer's copy of the Matrix spec table (same stack weight as the brochure), not from a Matrix-hosted page: matrixfitness.com product pages are a JavaScript shell and could not be read as raw text. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ."
  },
  {
    "id": "matrix-ultra-converging-chest-press-g7-s13",
    "brand": "Matrix Fitness",
    "model": "Ultra Converging Chest Press (G7-S13)",
    "aliases": [
      "ultra chest press",
      "ultra converging chest press",
      "g7-s13",
      "g7s13",
      "matrix chest press"
    ],
    "market": "commercial",
    "typeId": "chest-press-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 240,
      "increment": 10
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S13 168.5 141 135 66.3 55.4 53 343.9 758.5 108 240\" (PDF page 18). Retailer spec table: \"TOTAL STACK WEIGHT: 108 kg / 240 lbs\", \"WEIGHT PLATE INCREMENTS: 4.5 kg / 10 lbs\".",
    "loadSpecNote": "The stack figure excludes the add-on incremental weights (listed max training weight 247.5 lbs). Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S13B and Ultra Base Heavy Stack G7-S13BH are separate versions; their stacks are not recorded here.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 66.3 x 55.4 x 53 in (168.5 x 141 x 135 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S13 168.5 141 135 66.3 55.4 53 343.9 758.5 108 240\" (PDF page 18)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Add-on incremental weight system: 2.5, 5, 7.5 lbs; listed max training weight 247.5 lbs.",
        "evidence": "\"INCREMENTAL WEIGHT SYSTEM: 1.1, 2.3, 3.4 kg / 2.5, 5, 7.5 lbs\"; \"MAX TRAINING WEIGHT: 111.4 kg / 247.5 lbs\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "User adjustments: 7 position seat, 6 back pad positions with a total range of 20 degrees (4 degrees per position).",
        "evidence": "\"USER ADJUSTMENT RANGE: 7 position seat, 6 back pad positions with a total range of 20 degrees (4 degrees per position)\"",
        "sourceIdx": [
          1
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-converging-chest-press",
        "title": "Ultra Converging Chest Press (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S13 in Matrix's own 2026 strength brochure (read as raw PDF text and checked against the rendered page). Plate increment comes from a retailer's copy of the Matrix spec table (same stack weight as the brochure), not from a Matrix-hosted page: matrixfitness.com product pages are a JavaScript shell and could not be read as raw text. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ."
  },
  {
    "id": "matrix-ultra-converging-shoulder-press-g7-s23",
    "brand": "Matrix Fitness",
    "model": "Ultra Converging Shoulder Press (G7-S23)",
    "aliases": [
      "ultra shoulder press",
      "ultra converging shoulder press",
      "g7-s23",
      "g7s23",
      "matrix shoulder press"
    ],
    "market": "commercial",
    "typeId": "shoulder-press-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200,
      "increment": 10
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S23 168 146.5 174 66.1 57.6 68.4 275.5 607.5 90 200\" (PDF page 19). Retailer spec table: \"TOTAL STACK WEIGHT: 90 kg / 200 lbs\", \"WEIGHT PLATE INCREMENTS: 4.5 kg / 10 lbs\".",
    "loadSpecNote": "The stack figure excludes the add-on incremental weights (listed max training weight 207.5 lbs). Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S23B and Ultra Base Heavy Stack G7-S23BH are separate versions; their stacks are not recorded here.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 66.1 x 57.6 x 68.4 in (168 x 146.5 x 174 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S23 168 146.5 174 66.1 57.6 68.4 275.5 607.5 90 200\" (PDF page 19)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Add-on incremental weight system: 2.5, 5, 7.5 lbs; listed max training weight 207.5 lbs.",
        "evidence": "\"INCREMENTAL WEIGHT SYSTEM: 1.1, 2.3, 3.4 kg / 2.5, 5, 7.5 lbs\"; \"MAX TRAINING WEIGHT: 93.4 kg / 207.5 lbs\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "User adjustments: 7 position seat.",
        "evidence": "\"USER ADJUSTMENT RANGE: 7 position seat\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "Pressing arms are counterbalanced.",
        "evidence": "\"Counterbalanced pressing arms provide reduced starting resistance\" (brochure, PDF page 19)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-converging-shoulder-press",
        "title": "Ultra Converging Shoulder Press (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S23 in Matrix's own 2026 strength brochure (read as raw PDF text and checked against the rendered page). Plate increment comes from a retailer's copy of the Matrix spec table (same stack weight as the brochure), not from a Matrix-hosted page: matrixfitness.com product pages are a JavaScript shell and could not be read as raw text. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ."
  },
  {
    "id": "matrix-ultra-pec-fly-rear-delt-g7-s22",
    "brand": "Matrix Fitness",
    "model": "Ultra Pec Fly / Rear Delt (G7-S22)",
    "aliases": [
      "ultra pec fly",
      "ultra rear delt",
      "ultra pec fly rear delt",
      "g7-s22",
      "g7s22",
      "matrix pec fly",
      "matrix pec deck",
      "matrix rear delt"
    ],
    "market": "commercial",
    "typeId": "pec-deck-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 300,
      "increment": 10
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S22 143.5 193.5 197 56.4 76.1 77.6 322.2 710.5 135 300\" (PDF page 19). Retailer spec table: \"TOTAL STACK WEIGHT: 135 kg / 300 lbs\", \"WEIGHT PLATE INCREMENTS: 4.5 kg / 10 lbs\".",
    "loadSpecNote": "The stack figure excludes the add-on incremental weights (listed max training weight 307.5 lbs). Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S22B and Ultra Base Heavy Stack G7-S22BH are separate versions; their stacks are not recorded here.",
    "builtIn": [
      {
        "typeId": "rear-delt-fly-machine",
        "name": "Rear delt function (same machine and weight stack)",
        "evidence": "Brochure title \"PEC FLY / REAR DELT\": \"Oversized handles reduce the need to adjust the seat position between rear deltoid and fly exercises\"; retailer spec table: \"8 user arm start positions (4 for Pec Fly and 4 for Rear Delt)\"",
        "sourceIdx": [
          0,
          1
        ],
        "loadSpec": {
          "unit": "lb",
          "kind": "stack",
          "max": 300,
          "increment": 10
        },
        "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S22 143.5 193.5 197 56.4 76.1 77.6 322.2 710.5 135 300\" (PDF page 19). Retailer spec table: \"TOTAL STACK WEIGHT: 135 kg / 300 lbs\", \"WEIGHT PLATE INCREMENTS: 4.5 kg / 10 lbs\". One machine with one weight stack serves both the pec fly and the rear delt movement."
      }
    ],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 56.4 x 76.1 x 77.6 in (143.5 x 193.5 x 197 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S22 143.5 193.5 197 56.4 76.1 77.6 322.2 710.5 135 300\" (PDF page 19)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Add-on incremental weight system: 2.5, 5, 7.5 lbs; listed max training weight 307.5 lbs.",
        "evidence": "\"INCREMENTAL WEIGHT SYSTEM: 1.1, 2.3, 3.4 kg / 2.5, 5, 7.5 lbs\"; \"MAX TRAINING WEIGHT: 138.4 kg / 307.5 lbs\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "User adjustments: 7 position seat, 8 user arm start positions (4 for Pec Fly and 4 for Rear Delt).",
        "evidence": "\"USER ADJUSTMENT RANGE: 7 position seat, 8 user arm start positions (4 for Pec Fly and 4 for Rear Delt)\"",
        "sourceIdx": [
          1
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-rear-delt-pec-fly",
        "title": "Ultra Rear Delt / Pec Fly (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S22 in Matrix's own 2026 strength brochure (read as raw PDF text and checked against the rendered page). Plate increment comes from a retailer's copy of the Matrix spec table (same stack weight as the brochure), not from a Matrix-hosted page: matrixfitness.com product pages are a JavaScript shell and could not be read as raw text. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ. This is a dual-function machine: it is catalogued as a pec deck with the rear delt function as a built-in part sharing the same stack."
  },
  {
    "id": "matrix-ultra-independent-biceps-curl-g7-s40",
    "brand": "Matrix Fitness",
    "model": "Ultra Independent Biceps Curl (G7-S40)",
    "aliases": [
      "ultra biceps curl",
      "ultra independent biceps curl",
      "g7-s40",
      "g7s40",
      "matrix biceps curl",
      "matrix bicep curl"
    ],
    "market": "commercial",
    "typeId": "biceps-curl-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200,
      "increment": 10
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S40 135 168 135 53 66.2 53 263.6 581.5 90 200\" (PDF page 21). Retailer spec table: \"TOTAL STACK WEIGHT: 90 kg / 200 lbs.\", \"WEIGHT PLATE INCREMENTS: 4.5 kg / 10 lbs\".",
    "loadSpecNote": "The stack figure excludes the add-on incremental weights (listed max training weight 207.5 lbs). Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S40B and Ultra Base Heavy Stack G7-S40BH are separate versions; their stacks are not recorded here.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 53 x 66.2 x 53 in (135 x 168 x 135 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S40 135 168 135 53 66.2 53 263.6 581.5 90 200\" (PDF page 21)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Add-on incremental weight system: 2.5, 5, 7.5 lbs; listed max training weight 207.5 lbs.",
        "evidence": "\"INCREMENTAL WEIGHT SYSTEM: 1.1, 2.3, 3.4 kg / 2.5, 5, 7.5 lbs\"; \"MAX TRAINING WEIGHT: 93.4 kg / 207.5 lbs\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "User adjustments: 7 position seat.",
        "evidence": "\"USER ADJUSTMENT RANGE: 7 position seat\"",
        "sourceIdx": [
          1
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/independent-biceps-curl",
        "title": "Ultra Independent Biceps Curl (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S40 in Matrix's own 2026 strength brochure (read as raw PDF text and checked against the rendered page). Plate increment comes from a retailer's copy of the Matrix spec table (same stack weight as the brochure), not from a Matrix-hosted page: matrixfitness.com product pages are a JavaScript shell and could not be read as raw text. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ."
  },
  {
    "id": "matrix-ultra-triceps-extension-g7-s45",
    "brand": "Matrix Fitness",
    "model": "Ultra Triceps Extension (G7-S45)",
    "aliases": [
      "ultra triceps extension",
      "ultra tricep extension",
      "g7-s45",
      "g7s45",
      "matrix triceps extension"
    ],
    "market": "commercial",
    "typeId": "triceps-extension-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 180
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S45 144.5 106.5 135 57 42 53 239.2 527.5 81 180\" (PDF page 22).",
    "loadSpecNote": "Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S45B and Ultra Base Heavy Stack G7-S45BH are separate versions; their stacks are not recorded here.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 57 x 42 x 53 in (144.5 x 106.5 x 135 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S45 144.5 106.5 135 57 42 53 239.2 527.5 81 180\" (PDF page 22)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Handles pivot to adjust to forearm length; foot pegs provided.",
        "evidence": "\"Handles pivot to automatically adjust for varying forearm lengths ... Foot pegs provide additional stability and support\" (brochure, PDF page 22)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S45 in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page). No plate increment was found in a raw-readable source. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ."
  },
  {
    "id": "matrix-ultra-hip-abductor-g7-s75",
    "brand": "Matrix Fitness",
    "model": "Ultra Hip Abductor (G7-S75)",
    "aliases": [
      "ultra hip abductor",
      "ultra hip abduction",
      "g7-s75",
      "g7s75",
      "matrix hip abductor",
      "matrix abductor"
    ],
    "market": "commercial",
    "typeId": "hip-abduction-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200,
      "increment": 10
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S75 182 173 135 71.6 68 53 272.2 600 90 200\" (PDF page 26). Retailer spec table: \"TOTAL STACK WEIGHT: 90 kg / 200 lbs\", \"WEIGHT PLATE INCREMENTS: 4.5 kg / 10 lbs\".",
    "loadSpecNote": "The stack figure excludes the add-on incremental weights (listed max training weight 207.5 lbs). Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S75B and Ultra Base Heavy Stack G7-S75BH are separate versions; their stacks are not recorded here.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 71.6 x 68 x 53 in (182 x 173 x 135 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S75 182 173 135 71.6 68 53 272.2 600 90 200\" (PDF page 26)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Add-on incremental weight system: 2.5, 5, 7.5 lbs; listed max training weight 207.5 lbs.",
        "evidence": "\"INCREMENTAL WEIGHT SYSTEM: 1.1, 2.3, 3.4 kg / 2.5, 5, 7.5 lbs\"; \"MAX TRAINING WEIGHT: 93.4 kg / 207.5 lbs\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "User adjustments: 7 Knee pad positions.",
        "evidence": "\"USER ADJUSTMENT RANGE: 7 Knee pad positions\"",
        "sourceIdx": [
          1
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/hip-abductor",
        "title": "Ultra Hip Abductor (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S75 in Matrix's own 2026 strength brochure (read as raw PDF text and checked against the rendered page). Plate increment comes from a retailer's copy of the Matrix spec table (same stack weight as the brochure), not from a Matrix-hosted page: matrixfitness.com product pages are a JavaScript shell and could not be read as raw text. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ."
  },
  {
    "id": "matrix-ultra-hip-adductor-g7-s74",
    "brand": "Matrix Fitness",
    "model": "Ultra Hip Adductor (G7-S74)",
    "aliases": [
      "ultra hip adductor",
      "ultra hip adduction",
      "g7-s74",
      "g7s74",
      "matrix hip adductor",
      "matrix adductor"
    ],
    "market": "commercial",
    "typeId": "hip-adduction-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200,
      "increment": 10
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S74 182 173 135 71.6 67.8 53 270.2 596 90 200\" (PDF page 26). Retailer spec table: \"TOTAL STACK WEIGHT: 90 kg / 200 lbs\", \"WEIGHT PLATE INCREMENTS: 4.5 kg / 10 lbs\".",
    "loadSpecNote": "The stack figure excludes the add-on incremental weights (listed max training weight 207.5 lbs). Brochure, Ultra options: \"Choose between Standard and Heavy Weight Stacks.\" Ultra Base G7-S74B and Ultra Base Heavy Stack G7-S74BH are separate versions; their stacks are not recorded here.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 71.6 x 67.8 x 53 in (182 x 173 x 135 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G7-S74 182 173 135 71.6 67.8 53 270.2 596 90 200\" (PDF page 26)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Add-on incremental weight system: 2.5, 5, 7.5 lbs; listed max training weight 207.5 lbs.",
        "evidence": "\"INCREMENTAL WEIGHT SYSTEM: 1.1, 2.3, 3.4 kg / 2.5, 5, 7.5 lbs\"; \"MAX TRAINING WEIGHT: 93.4 kg / 207.5 lbs\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "User adjustments: 3 Back pad angle positions.",
        "evidence": "\"USER ADJUSTMENT RANGE: 3 Back pad angle positions\"",
        "sourceIdx": [
          1
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/hip-adductor",
        "title": "Ultra Hip Adductor (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for model G7-S74 in Matrix's own 2026 strength brochure (read as raw PDF text and checked against the rendered page). Plate increment comes from a retailer's copy of the Matrix spec table (same stack weight as the brochure), not from a Matrix-hosted page: matrixfitness.com product pages are a JavaScript shell and could not be read as raw text. The brochure also says Ultra can be ordered with standard or heavy stacks, so an individual unit may differ."
  },
  {
    "id": "matrix-versa-chin-dip-assist-vs-s601",
    "brand": "Matrix Fitness",
    "model": "Versa Chin / Dip Assist (VS-S601)",
    "aliases": [
      "versa chin dip assist",
      "versa assisted chin dip",
      "vs-s601",
      "vss601",
      "matrix assisted pull up",
      "matrix chin dip assist"
    ],
    "market": "commercial",
    "typeId": "assisted-pullup-dip-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 150
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"VS-S601 142.8 152.8 219.7 56.2 60.2 86.5 307 676 68** 150**\" (PDF page 44; the VS-S601P and VS-S601H rows print the same 68** / 150**). Retailer spec table: \"WEIGHT STACK: 68 kg / 150 lbs.\"",
    "loadSpecNote": "The brochure prints 150 lbs for all three codes (VS-S601, VS-S601P, VS-S601H) with the footnote \"**VS-601 comes standard with heavy weight stack\". Retailer spec table also lists \"INCREMENTAL WEIGHT SYSTEM: 5 lbs (2.3 kg)\". The stack is the assistance weight.",
    "builtIn": [
      {
        "typeId": "pull-up-bar",
        "name": "Multi-position pull-up handles (knee platform folds up for unassisted use)",
        "evidence": "\"Multi-position pull-up handles for greater exercise variety • Ideally angled dip grips ... • Gas-assisted knee platform folds up for unassisted bodyweight exercises\" (brochure, PDF page 44)",
        "sourceIdx": [
          0
        ]
      },
      {
        "typeId": "dip-station",
        "name": "Angled dip grips (knee platform folds up for unassisted use)",
        "evidence": "\"Multi-position pull-up handles for greater exercise variety • Ideally angled dip grips ... • Gas-assisted knee platform folds up for unassisted bodyweight exercises\" (brochure, PDF page 44)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Dimensions (L x W x H): 56.2 x 60.2 x 86.5 in (142.8 x 152.8 x 219.7 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"VS-S601 142.8 152.8 219.7 56.2 60.2 86.5 307 676 68** 150**\" (PDF page 44)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "2 user start options.",
        "evidence": "\"USER ADJUSTMENT RANGE: 2 user start options\"",
        "sourceIdx": [
          1
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-versa-combo-chin-dip-assist-w-205lbs",
        "title": "Versa Chin / Dip Assist (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Stack weight is printed for VS-S601 in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page) and matches a retailer's copy of the Matrix spec table. Medium because the brochure footnote about the heavy stack is worded for 'VS-601' and all three codes show the same figure, and no plate increment is published. Listing the pull-up handles and dip grips as built-in unassisted stations rests on the brochure line that the knee platform folds up for unassisted bodyweight exercises."
  },
  {
    "id": "matrix-versa-functional-trainer-vs-vft",
    "brand": "Matrix Fitness",
    "model": "Versa Functional Trainer (VS-VFT-S18 / VS-VFT-S30)",
    "aliases": [
      "versa functional trainer",
      "vs-vft",
      "vs-vft-s18",
      "vs-vft-s30",
      "matrix functional trainer",
      "versa vft"
    ],
    "market": "commercial",
    "typeId": "cable-crossover",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 150
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"VS-VFT-S18 111.8 160.0 237.6 44.0 63 93.5 355 782 68 150\" and \"VS-VFT-S30 122.7 145.8 237.6 48.3 57.4 93.5 369 814 68 150\" (PDF page 49).",
    "loadSpecNote": "150 lbs is the weight stack figure the table prints. The brochure also states \"1:2 pulley ratio\" and \"Standard effective resistance 34 kg / 75 lbs. (per side)\". Optional VS-VFT60 heavy stack: table rows \"VS-VFT-S18 + VS-VFT60 ... 95 210\" (kg / lbs) and \"for 47.6 kg / 105 lbs. effective resistance\". Optional \"VS-FTIW 2.3 kg / 5 lb. increment weight (effective resistance 1.1 kg / 2.5lb.)\".",
    "builtIn": [
      {
        "typeId": "pull-up-bar",
        "name": "Multi-position pull-up handles",
        "evidence": "\"Multi-position pull-up handles for greater exercise variety\" (brochure, PDF page 49); \"the multi-grip pull-up bar\" (PDF page 48)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "1:2 pulley ratio; standard effective resistance 75 lbs per side, as stated by Matrix.",
        "evidence": "\"1:2 pulley ratio provides smooth operation • Standard effective resistance 34 kg / 75 lbs. (per side)\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Two versions: 18 in connection (VS-VFT-S18) or 30 in connection with accessory storage (VS-VFT-S30).",
        "evidence": "\"76 cm / 30\" connection provides ample storage for functional training accessories or 46 cm / 18\" connection to accommodate optional training handles\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Fits under ceilings as low as 8 ft.",
        "evidence": "\"Compact design accommodates placement in spaces with ceilings as low as 2.4 m / 8'\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Dimensions (L x W x H): 44.0 x 63 x 93.5 in (111.8 x 160.0 x 237.6 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"VS-VFT-S18 111.8 160.0 237.6 44.0 63 93.5 355 782 68 150\" (PDF page 49)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Specs are printed in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page). Medium because two frame versions and an optional heavy stack (VS-VFT60) change the spec, and the table prints a single 150 lbs stack figure without saying whether it is per side (the '75 lbs effective per side' line with the 1:2 ratio suggests it is, but the brochure does not say so)."
  },
  {
    "id": "matrix-md-adjustable-pulley-md-ap",
    "brand": "Matrix Fitness",
    "model": "MD Adjustable Pulley (MD-AP)",
    "aliases": [
      "md adjustable pulley",
      "md-ap",
      "matrix adjustable pulley",
      "versa adjustable pulley",
      "matrix cable column"
    ],
    "market": "commercial",
    "typeId": "cable-single",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 150
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"MD-AP 107.2 125 228 42.2 49.3 89.8 174 384 68 150\" (PDF page 47).",
    "loadSpecNote": "The brochure also states \"Low starting weight of 2.3 kg / 5 lbs.\" and \"1:2 pulley ratio\"; it does not say whether the starting weight is the stack setting or the resistance at the handle, so no minimum is recorded. Optional incremental weight is offered.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "1:2 pulley ratio, as stated by Matrix.",
        "evidence": "\"1:2 pulley ratio provides smooth operation\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "35 numbered pulley height positions.",
        "evidence": "\"35 clearly numbered adjustment points provide exercise variety\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Low starting weight of 5 lbs.",
        "evidence": "\"Low starting weight of 2.3 kg / 5 lbs. offers gradual progression\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Dimensions (L x W x H): 42.2 x 49.3 x 89.8 in (107.2 x 125 x 228 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"MD-AP 107.2 125 228 42.2 49.3 89.8 174 384 68 150\" (PDF page 47)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "All specs are printed for model MD-AP in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page). The brochure files it under the Versa Series. No plate increment is published there."
  },
  {
    "id": "matrix-aura-adjustable-cable-crossover-g3-ms20",
    "brand": "Matrix Fitness",
    "model": "Aura Adjustable Cable Crossover (G3-MS20)",
    "aliases": [
      "aura cable crossover",
      "aura adjustable cable crossover",
      "g3-ms20",
      "g3ms20",
      "matrix cable crossover"
    ],
    "market": "commercial",
    "typeId": "cable-crossover",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200
    },
    "loadSpecEvidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G3-MS20 397.4 90 239.6 156.5 35.4 94.3 399 880 2 X 91 2 X 200\" (PDF page 71): two stacks of 91 kg / 200 lbs each.",
    "loadSpecNote": "Two 200 lbs stacks, one per side. The brochure states \"1:2 pulley ratio\".",
    "builtIn": [
      {
        "typeId": "pull-up-bar",
        "name": "Pull-up bar with lat and neutral grips",
        "evidence": "\"Pull-up bar with both lat and neutral grips provide hand placement options\" (brochure, PDF page 71)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "1:2 pulley ratio, as stated by Matrix.",
        "evidence": "\"1:2 pulley ratio provides smooth operation\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Widely spaced dual adjustable pulleys with one-handed adjustment.",
        "evidence": "\"Widely spaced, dual-adjustable pulleys offer exercise variety ... One-handed adjustment makes operation easy\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Dimensions (L x W x H): 156.5 x 35.4 x 94.3 in (397.4 x 90 x 239.6 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS; WEIGHT STACK KG, LBS): \"G3-MS20 397.4 90 239.6 156.5 35.4 94.3 399 880 2 X 91 2 X 200\" (PDF page 71)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "All specs are printed for model G3-MS20 in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page). No plate increment is published there. The G1 series has a separate crossover (G1-MS20, also 2 X 200 lbs) that is not this entry."
  },
  {
    "id": "matrix-magnum-smith-machine-mg-pl62",
    "brand": "Matrix Fitness",
    "model": "Magnum Smith Machine (MG-PL62)",
    "aliases": [
      "magnum smith machine",
      "mg-pl62",
      "mgpl62",
      "matrix smith machine"
    ],
    "market": "commercial",
    "typeId": "smith-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 25
    },
    "loadSpecEvidence": "\"Counterbalanced 11.3-kg / 25-lb. bar takeoff for low starting resistance\" (brochure, PDF page 104).",
    "loadSpecNote": "Base weight is the counterbalanced bar takeoff weight Matrix publishes. No maximum load is printed in the brochure.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Counterbalanced bar; 90-degree path of motion on linear bearings.",
        "evidence": "\"Features a 90-degree path of motion adapts to all exercises • Linear bearings provide a smooth motion\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "8 integrated weight-storage horns.",
        "evidence": "\"8 integrated weight-storage horns hold multiple weight-plate sizes\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Dimensions (L x W x H): 43.5 x 91 x 96.5 in (110.5 x 231.1 x 245.1 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS): \"MG-PL62 110.5 231.1 245.1 43.5 91 96.5 270 569\" (PDF page 104)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Specs are printed for this model in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page). The 25 lb bar takeoff weight is stated in the brochure description for the Smith Machine. A different Matrix Smith (Varsity VY-M49 angled Smith, G1-FW161) is not this entry."
  },
  {
    "id": "matrix-magnum-45-degree-leg-press-mg-pl70",
    "brand": "Matrix Fitness",
    "model": "Magnum 45-Degree Leg Press (MG-PL70)",
    "aliases": [
      "magnum leg press",
      "magnum 45 degree leg press",
      "mg-pl70",
      "mgpl70",
      "matrix 45 degree leg press",
      "matrix leg press sled"
    ],
    "market": "commercial",
    "typeId": "leg-press-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 167
    },
    "loadSpecEvidence": "Retailer spec table (Tech Specs): \"STARTING RESISTANCE: 75.7 kg / 167 lbs.\"",
    "loadSpecNote": "Retailer spec table also lists \"MAX TRAINING WEIGHT: 490 kg / 1080 lbs.\" The listed max training weight is not recorded as a maximum because the source does not say whether it includes the starting resistance.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Adjustable bottom stops and adjustable-angle back pad.",
        "evidence": "\"Adjustable bottom stops provide long or short ranges of motion for all user heights • Adjustable angle back pad\" (brochure, PDF page 104)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "4 integrated weight-storage horns.",
        "evidence": "\"4 integrated weight-storage horns hold multiple weight-plate sizes\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Dimensions (L x W x H): 90 x 67.5 x 62.25 in (229 x 171 x 158 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS): \"MG-PL70 229 171 158 90 67.5 62.25 274 604\" (PDF page 104)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-mg-45-degree-leg-press",
        "title": "Magnum 45 Degree Leg Press (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Specs are printed for this model in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page). Starting resistance comes from a retailer's copy of the Matrix spec table, not from a Matrix-hosted page (matrixfitness.com product pages are a JavaScript shell and could not be read as raw text)."
  },
  {
    "id": "matrix-magnum-hack-squat-mg-pl71",
    "brand": "Matrix Fitness",
    "model": "Magnum Hack Squat (MG-PL71)",
    "aliases": [
      "magnum hack squat",
      "mg-pl71",
      "mgpl71",
      "matrix hack squat"
    ],
    "market": "commercial",
    "typeId": "hack-squat-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 105
    },
    "loadSpecEvidence": "Retailer spec table (Tech Specs): \"STARTING RESISTANCE: 47.6 kg / 105 lbs\"",
    "loadSpecNote": "Retailer spec table also lists \"MAX. TRAINING WEIGHT: 245 kg / 540 lbs\". The listed max training weight is not recorded as a maximum because the source does not say whether it includes the starting resistance.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Adjustable bottom stops; spring-loaded take-off handles.",
        "evidence": "\"Spring-loaded take off handles for ease of use and engagement • Adjustable bottom stops provide long or short ranges of motion\" (brochure, PDF page 105)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "4 integrated weight-storage horns.",
        "evidence": "\"4 integrated weight-storage horns\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Dimensions (L x W x H): 90 x 59 x 57 in (228.2 x 150 x 144.6 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS): \"MG-PL71 228.2 150 144.6 90 59 57 270 595\" (PDF page 105)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-mg-hack-squat",
        "title": "Magnum Hack Squat (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Specs are printed for this model in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page). Starting resistance comes from a retailer's copy of the Matrix spec table, not from a Matrix-hosted page (matrixfitness.com product pages are a JavaScript shell and could not be read as raw text)."
  },
  {
    "id": "matrix-magnum-vertical-bench-press-mg-pl12",
    "brand": "Matrix Fitness",
    "model": "Magnum Vertical Bench Press (MG-PL12)",
    "aliases": [
      "magnum chest press",
      "magnum vertical bench press",
      "mg-pl12",
      "mgpl12",
      "matrix plate loaded chest press"
    ],
    "market": "commercial",
    "typeId": "plate-loaded-chest-press",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded"
    },
    "loadSpecEvidence": "No starting resistance or maximum load is printed for MG-PL12 in the brochure; the entry records only that it is plate loaded: \"4 integrated weight-storage horns\" (brochure, PDF page 101).",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Independent converging arms with dual-grip positions.",
        "evidence": "\"Independent converging movement provides a natural path of motion ... Dual-grip pressing positions offer greater training variety\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Adjustable back pad and ratcheting seat.",
        "evidence": "\"Back pad adjusts to alter range of motion and expand training options ... Ratcheting seat for easy adjustment\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Dimensions (L x W x H): 58 x 66.5 x 78.5 in (146.5 x 168.5 x 199.5 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS): \"MG-PL12 146.5 168.5 199.5 58 66.5 78.5 196 432\" (PDF page 101)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Specs are printed for this model in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page). No load numbers are recorded because none are printed there. Mapped to the plate-loaded chest press type: it is the seated (vertical) press of the Magnum line; the lying MG-PL13 Supine Bench Press is a separate product."
  },
  {
    "id": "matrix-magnum-incline-bench-press-mg-pl14",
    "brand": "Matrix Fitness",
    "model": "Magnum Incline Bench Press (MG-PL14)",
    "aliases": [
      "magnum incline press",
      "magnum incline bench press",
      "mg-pl14",
      "mgpl14",
      "matrix plate loaded incline press"
    ],
    "market": "commercial",
    "typeId": "plate-loaded-incline-press",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded"
    },
    "loadSpecEvidence": "No starting resistance or maximum load is printed for MG-PL14 in the brochure; the entry records only that it is plate loaded: \"4 integrated weight-storage horns\" (brochure, PDF page 102).",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Independent converging arms with dual-grip positions.",
        "evidence": "\"Independent converging movement provides a natural path of motion ... Dual-grip pressing positions offer greater training variety\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Adjustable back pad and ratcheting seat.",
        "evidence": "\"Back pad adjusts to alter range of motion and expand training options ... Ratcheting seat for easy adjustment\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Dimensions (L x W x H): 82 x 56.5 x 51 in (208.2 x 143.2 x 129.6 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS): \"MG-PL14 208.2 143.2 129.6 82 56.5 51 147.5 325\" (PDF page 102)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Specs are printed for this model in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page). No load numbers are recorded because none are printed there."
  },
  {
    "id": "matrix-magnum-shoulder-press-mg-pl23",
    "brand": "Matrix Fitness",
    "model": "Magnum Shoulder Press (MG-PL23)",
    "aliases": [
      "magnum shoulder press",
      "mg-pl23",
      "mgpl23",
      "matrix plate loaded shoulder press"
    ],
    "market": "commercial",
    "typeId": "plate-loaded-shoulder-press",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 12
    },
    "loadSpecEvidence": "Retailer spec table (Tech Specs): \"STARTING RESISTANCE: 5.4 kg / 12 lbs\"",
    "loadSpecNote": "Retailer spec table also lists \"MAX. TRAINING WEIGHT: 204 kg / 450 lbs\". The listed max training weight is not recorded as a maximum because the source does not say whether it includes the starting resistance.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Independent converging arms, dual-grip positions, ratcheting seat.",
        "evidence": "\"Independent converging movement provides a natural path of motion ... Dual-grip pressing positions offer greater training variety • Ratcheting seat for easy adjustment\" (brochure, PDF page 102)",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "4 integrated weight-storage horns.",
        "evidence": "\"4 integrated weight-storage horns\"",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Dimensions (L x W x H): 63.5 x 63 x 46.5 in (161.3 x 160 x 118.1 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS): \"MG-PL23 161.3 160 118.1 63.5 63 46.5 118 260\" (PDF page 102)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-mg-shoulder-press",
        "title": "Magnum Shoulder Press (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Specs are printed for this model in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page). Starting resistance comes from a retailer's copy of the Matrix spec table, not from a Matrix-hosted page (matrixfitness.com product pages are a JavaScript shell and could not be read as raw text)."
  },
  {
    "id": "matrix-magnum-seated-row-mg-pl34",
    "brand": "Matrix Fitness",
    "model": "Magnum Seated Row (MG-PL34)",
    "aliases": [
      "magnum seated row",
      "magnum row",
      "mg-pl34",
      "mgpl34",
      "matrix plate loaded row"
    ],
    "market": "commercial",
    "typeId": "plate-loaded-row",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 25
    },
    "loadSpecEvidence": "Retailer spec table (Tech Specs): \"STARTING RESISTANCE: 11.3 kg / 25 lbs\"",
    "loadSpecNote": "Retailer spec table also lists \"MAX. TRAINING WEIGHT: 245 kg / 540 lbs\". The listed max training weight is not recorded as a maximum because the source does not say whether it includes the starting resistance.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Diverging independent arms with dual-grip positions; two foot positions and a ratcheting seat.",
        "evidence": "\"Diverging independent arms provide a natural path of motion, while dual grip positions offer greater training variety. Two different foot positions and an easily adjustable ratcheting seat\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "Dimensions (L x W x H): 60 x 55 x 42 in (152.4 x 139.7 x 106.7 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS): \"MG-PL34 152.4 139.7 106.7 60 55 42 118 260\" (PDF page 103)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-mg-seated-row",
        "title": "Magnum Seated Row (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "medium",
    "confidenceReason": "Specs are printed for this model in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page). Starting resistance comes from a retailer's copy of the Matrix spec table, not from a Matrix-hosted page (matrixfitness.com product pages are a JavaScript shell and could not be read as raw text). Other Magnum rows (MG-PL36 Incline Lever Row, MG-PL37 High Row, MG-PL38 Low Row, MG-PL35 T-Bar Row) are separate products."
  },
  {
    "id": "matrix-magnum-lat-pulldown-mg-pl33",
    "brand": "Matrix Fitness",
    "model": "Magnum Lat Pulldown (MG-PL33)",
    "aliases": [
      "magnum lat pulldown",
      "magnum pulldown",
      "mg-pl33",
      "mgpl33",
      "matrix plate loaded lat pulldown"
    ],
    "market": "commercial",
    "typeId": "plate-loaded-pulldown",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded"
    },
    "loadSpecEvidence": "No starting resistance is published: retailer spec table (Tech Specs) lists \"STARTING RESISTANCE: N/A\". The entry records only that it is plate loaded: \"2 integrated weight-storage horns\".",
    "loadSpecNote": "Retailer spec table lists \"MAX. TRAINING WEIGHT: 245 kg / 540 lbs\"; not recorded as a maximum.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Diverging independent arms; adjustable thigh pad.",
        "evidence": "\"Diverging independent arms provide a natural path of motion\"; \"Easy-to-use thigh-pad adjustment for proper support\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "2 integrated weight-storage horns.",
        "evidence": "\"2 integrated weight-storage horns\"",
        "sourceIdx": [
          1
        ]
      },
      {
        "text": "Dimensions (L x W x H): 72 x 48.5 x 75 in (182.9 x 123.2 x 190.5 cm).",
        "evidence": "Brochure spec table (columns: PRODUCT DIMENSIONS (L X W X H) CM, INCHES; PRODUCT WEIGHT KG, LBS): \"MG-PL33 182.9 123.2 190.5 72 48.5 75 128 282\" (PDF page 103)",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf",
        "title": "Matrix Strength brochure 2026 (world edition, PDF)",
        "publisher": "Matrix Fitness / Johnson Health Tech",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://akfit.com/products/matrix-mg-lat-pulldown",
        "title": "Magnum Lat Pulldown (product page with spec table)",
        "publisher": "AKFIT Fitness Specialty Store (Canadian retailer selling Matrix)",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Specs are printed for this model in Matrix's own 2026 strength brochure (raw PDF text, checked against the rendered page). No load numbers are recorded; the type mapping and dimensions come from the brochure, feature lines from a retailer's copy of the Matrix page."
  }
];

export const GAPS: ModelResearchGap[] = [
  {
    "brand": "Matrix Fitness",
    "what": "matrixfitness.com product pages (all models) as a directly quotable source",
    "reason": "The product pages are a JavaScript app: a plain curl returns an empty shell with no spec text, so by the sourcing rule they could not be cited. Specs were taken instead from Matrix's own strength brochure PDF and, for plate increments and starting resistance, from a retailer's server-rendered copy of the Matrix spec tables.",
    "tried": [
      "curl https://www.matrixfitness.com/eng/strength/single-station/g7-s72-seated-leg-curl (redirects to world.matrixfitness.com; shell only)",
      "WebFetch of the same pages (returns a rendered summary; used only as a cross-check, not quoted)",
      "The site's data API was not used: the request was blocked by the session's permission system"
    ]
  },
  {
    "brand": "Matrix Fitness",
    "what": "Plate increment for Ultra Triceps Extension (G7-S45), Versa, Aura and MD machines",
    "reason": "The brochure prints stack weight only. No raw-readable page with the plate size was found for these.",
    "tried": [
      "2026 strength brochure PDF tables",
      "akfit.com collection commercial-strength-single-station (G7-S45 not listed; Aura and Versa pages lack a plate-size line or mix standard and heavy stacks)"
    ]
  },
  {
    "brand": "Matrix Fitness",
    "what": "Starting resistance and maximum load for Magnum Smith Machine (max), Vertical Bench Press MG-PL12 and Incline Bench Press MG-PL14",
    "reason": "Not printed in the brochure, and no raw-readable page listing them was found (the Matrix page for MG-PL62 shows them only in a rendered summary).",
    "tried": [
      "2026 strength brochure PDF pages 101, 102, 104",
      "akfit.com collection commercial-strength-plate-loaded (these three products not listed)"
    ]
  },
  {
    "brand": "Matrix Fitness",
    "what": "Ultra Base / Ultra Base Heavy Stack versions (G7-SxxB, G7-SxxBH) and Versa standard, Versa+ and heavy stack versions of the single stations",
    "reason": "Left out to keep the pass to models with one clear stack figure. The brochure names the Ultra Base codes but does not print their stack weights; the Versa tables do print a figure per code (e.g. VS-S74 160 lbs, VS-S74P/H 230 lbs) and could be added in a later pass.",
    "tried": [
      "2026 strength brochure PDF, Ultra pages 18-27 and Versa pages 30-49"
    ]
  },
  {
    "brand": "Matrix Fitness",
    "what": "Go Series and Aura Series single stations, Aura Functional Trainer (G3-MSFT300/400), Go Functional Trainer (GO-FT3/FT4), Magnum racks and benches",
    "reason": "Not researched in depth in this pass (time). Stack weights for all of them are printed in the same brochure tables, so they can be added from the same source.",
    "tried": [
      "2026 strength brochure PDF (tables seen, entries not written)"
    ]
  }
];
