/**
 * Precor: brand/model catalog. Every spec below was read on 2026-12-15 in the raw HTML of the
 * precor.com product page named in `sources` (or, for the two cable units, in Precor's own
 * brochure PDF). Evidence quotes for specification-table rows are written "Label: value".
 * See precor-research.md for the fetch log and for what was left out.
 */
import type { EquipmentModel, ModelResearchGap } from "./types";

export const MODELS: EquipmentModel[] = [
  {
    "id": "precor-resolute-seated-leg-curl",
    "brand": "Precor",
    "model": "Resolute Seated Leg Curl (RSL0619)",
    "aliases": [
      "precor seated leg curl",
      "resolute leg curl",
      "RSL0619",
      "resolute seated leg curl"
    ],
    "market": "commercial",
    "typeId": "seated-leg-curl-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 160
    },
    "loadSpecEvidence": "Weight Stack: 160 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 63 x 48 x 58 in / 160 x 122 x 147 cm.",
        "evidence": "Dimensions (L x W x H): 63 x 48 x 58 in / 160 x 122 x 147 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Adjustable back pad, start position and thigh stabilizing pad.",
        "evidence": "The adjustable back pad, start position, thigh stabilizing pad, and weight stack pin are all within easy reach",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Seat pad is tilted 15 degrees.",
        "evidence": "The wide seat pad on the Resolute Seated Leg Curl, with a slight 15 degree tilt",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0619",
        "title": "SEATED LEG CURL - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0619 prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-resolute-prone-leg-curl",
    "brand": "Precor",
    "model": "Resolute Prone Leg Curl (RSL0606)",
    "aliases": [
      "precor prone leg curl",
      "precor lying leg curl",
      "RSL0606",
      "resolute prone leg curl"
    ],
    "market": "commercial",
    "typeId": "lying-leg-curl-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200
    },
    "loadSpecEvidence": "Weight Stack: 200 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 61 x 48 x 58 in / 155 x 122 x 147 cm.",
        "evidence": "Dimensions (L x W x H): 61 x 48 x 58 in / 155 x 122 x 147 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Adjustable ankle roller pad.",
        "evidence": "The ankle roller pad adjusts for varying leg lengths",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Angled hip and chest pads.",
        "evidence": "The angled hip and chest pads on the Resolute Prone Leg Curl",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0606",
        "title": "PRONE LEG CURL - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0606 prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-resolute-leg-extension",
    "brand": "Precor",
    "model": "Resolute Leg Extension (RSL0605)",
    "aliases": [
      "precor leg extension",
      "RSL0605",
      "resolute leg extension"
    ],
    "market": "commercial",
    "typeId": "leg-extension-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 240
    },
    "loadSpecEvidence": "Weight Stack: 240 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 61 x 50 x 58 in / 155 x 127 x 147 cm.",
        "evidence": "Dimensions (L x W x H): 61 x 50 x 58 in / 155 x 127 x 147 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Start position, roller pad and gas-assisted back pad adjust from the seat.",
        "evidence": "The start position, roller pad, and gas-assisted back pad on the Resolute Strength Leg Extension all adjust easily from the seated position",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0605",
        "title": "LEG EXTENSION - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0605 prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-resolute-leg-press",
    "brand": "Precor",
    "model": "Resolute Leg Press (RSL0602)",
    "aliases": [
      "precor leg press",
      "precor seated leg press",
      "RSL0602",
      "resolute leg press"
    ],
    "market": "commercial",
    "typeId": "leg-press-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 400
    },
    "loadSpecEvidence": "Weight Stack: 400 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 77 x 48 x 58 in / 196 x 122 x 147 cm.",
        "evidence": "Dimensions (L x W x H): 77 x 48 x 58 in / 196 x 122 x 147 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Back pad angled at 35 degrees.",
        "evidence": "The back pad of the Resolute Leg Press is angled at 35 degrees",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Sealed ball-bearings travel on chrome plated rails.",
        "evidence": "Sealed ball-bearings traveling on chrome plated rails",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0602",
        "title": "LEG PRESS - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0602 prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-resolute-diverging-lat-pulldown",
    "brand": "Precor",
    "model": "Resolute Diverging Lat Pulldown (RSL0314)",
    "aliases": [
      "precor lat pulldown",
      "resolute lat pulldown",
      "resolute pulldown",
      "RSL0314",
      "resolute diverging lat pulldown"
    ],
    "market": "commercial",
    "typeId": "lat-pulldown-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 240
    },
    "loadSpecEvidence": "Weight Stack: 240 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 57 x 50 x 81 in / 145 x 127 x 206 cm.",
        "evidence": "Dimensions (L x W x H): 57 x 50 x 81 in / 145 x 127 x 206 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Independent movement arms with rotating handles.",
        "evidence": "features independent movement arms and ergonomically-shaped, rotating handles",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Each arm can be used on its own.",
        "evidence": "Exercisers can train one arm or both simultaneously or alternately.",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0314",
        "title": "DIVERGING LAT PULLDOWN - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0314 prints the weight stack. Increment and minimum are not published. Mapped to lat-pulldown-machine although it uses lever arms rather than a cable bar."
  },
  {
    "id": "precor-resolute-diverging-seated-row",
    "brand": "Precor",
    "model": "Resolute Diverging Seated Row (RSL0310)",
    "aliases": [
      "precor seated row",
      "resolute seated row",
      "resolute row",
      "RSL0310",
      "resolute diverging seated row"
    ],
    "market": "commercial",
    "typeId": "row-machine-selectorized",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 240
    },
    "loadSpecEvidence": "Weight Stack: 240 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 63 x 55 x 58 in / 160 x 140 x 147 cm.",
        "evidence": "Dimensions (L x W x H): 63 x 55 x 58 in / 160 x 140 x 147 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Adjustable chest pad and gas-assisted ratcheting seat.",
        "evidence": "The adjustable chest pad, in combination with the gas-assisted ratcheting seat",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Independent movement arms.",
        "evidence": "features independent movement arms that diverge as they draw back",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0310",
        "title": "DIVERGING SEATED ROW - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0310 prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-resolute-converging-chest-press",
    "brand": "Precor",
    "model": "Resolute Converging Chest Press (RSL0414)",
    "aliases": [
      "precor chest press",
      "resolute chest press",
      "RSL0414",
      "resolute converging chest press"
    ],
    "market": "commercial",
    "typeId": "chest-press-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 240
    },
    "loadSpecEvidence": "Weight Stack: 240 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 73 x 50 x 73 in / 185 x 127 x 185 cm.",
        "evidence": "Dimensions (L x W x H): 73 x 50 x 73 in / 185 x 127 x 185 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Independent moving arms on a converging path.",
        "evidence": "features independent moving arms and a natural, converging motion path",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Handles can be angled; one arm can be used alone.",
        "evidence": "The movement arm handles of the Resolute Strength Chest Press can be angled to keep wrists in correct alignment as the exerciser's hands converge. Independent moving arms offer the option to target training to a single arm.",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0414",
        "title": "CONVERGING CHEST PRESS - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0414 prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-resolute-converging-shoulder-press",
    "brand": "Precor",
    "model": "Resolute Converging Shoulder Press (RSL0515)",
    "aliases": [
      "precor shoulder press",
      "resolute shoulder press",
      "RSL0515",
      "resolute converging shoulder press"
    ],
    "market": "commercial",
    "typeId": "shoulder-press-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200
    },
    "loadSpecEvidence": "Weight Stack: 200 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 61 x 59 x 60 in / 155 x 150 x 152 cm.",
        "evidence": "Dimensions (L x W x H): 61 x 59 x 60 in / 155 x 150 x 152 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Independent pressing arms, dual-position handles.",
        "evidence": "independent pressing arm movement. The dual-position handles",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Counter-balanced movement arms and an add-on weight switch (the page gives no add-on amount).",
        "evidence": "The counter-balanced movement arms create a proper motion path and low starting lift weight. Our patented add-on weight switch is within a convenient reach.",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0515",
        "title": "CONVERGING SHOULDER PRESS - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0515 prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-resolute-rear-delt-pec-fly",
    "brand": "Precor",
    "model": "Resolute Rear Delt / Pec Fly (RSL0505)",
    "aliases": [
      "precor pec fly",
      "precor rear delt",
      "resolute pec fly",
      "resolute rear delt",
      "precor pec deck",
      "RSL0505",
      "resolute rear delt / pec fly"
    ],
    "market": "commercial",
    "typeId": "pec-deck-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 240
    },
    "loadSpecEvidence": "Weight Stack: 240 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [
      {
        "typeId": "rear-delt-fly-machine",
        "name": "Rear delt fly (same machine, arms set back)",
        "evidence": "allows exercisers to transition between the two exercises seamlessly on this single piece of equipment",
        "sourceIdx": [
          0
        ],
        "loadSpec": {
          "unit": "lb",
          "kind": "stack",
          "max": 240
        },
        "loadSpecEvidence": "Weight Stack: 240 lb"
      }
    ],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 56 x 38 x 84 in / 142 x 97 x 213 cm.",
        "evidence": "Dimensions (L x W x H): 56 x 38 x 84 in / 142 x 97 x 213 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Each arm sets independently: 13 starting positions over a 120-degree range.",
        "evidence": "features dual independent-movement arms that can each be set to 13 starting positions over a 120-degree range",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0505",
        "title": "REAR DELT PEC FLY - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0505 prints the weight stack. Increment and minimum are not published. Judgment call: this is a two-movement machine, recorded as one main type plus the second movement as a built-in part that carries the same printed stack."
  },
  {
    "id": "precor-resolute-biceps-curl",
    "brand": "Precor",
    "model": "Resolute Biceps Curl (RSL0204)",
    "aliases": [
      "precor biceps curl",
      "precor bicep curl",
      "RSL0204",
      "resolute biceps curl"
    ],
    "market": "commercial",
    "typeId": "biceps-curl-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 160
    },
    "loadSpecEvidence": "Weight Stack: 160 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 48 x 43 x 58 in / 122 x 109 x 147 cm.",
        "evidence": "Dimensions (L x W x H): 48 x 43 x 58 in / 122 x 109 x 147 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Angled arm pad and handles.",
        "evidence": "The angled arm pad and handles on the Resolute Biceps Curl",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Gas-assisted ratcheting seat.",
        "evidence": "The arm pad and gas-assisted, ratcheting seat",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0204",
        "title": "BICEPS CURL - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0204 prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-resolute-triceps-extension",
    "brand": "Precor",
    "model": "Resolute Triceps Extension (RSL0208)",
    "aliases": [
      "precor triceps extension",
      "precor tricep extension",
      "RSL0208",
      "resolute triceps extension"
    ],
    "market": "commercial",
    "typeId": "triceps-extension-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 160
    },
    "loadSpecEvidence": "Weight Stack: 160 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 48 x 43 x 58 in / 122 x 109 x 147 cm.",
        "evidence": "Dimensions (L x W x H): 48 x 43 x 58 in / 122 x 109 x 147 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Angled arm pad; gas-assisted ratcheting seat adjustable while seated.",
        "evidence": "The gas-assisted ratcheting seat can be adjusted from a seated position so that exercisers can find the proper height relative to the angled arm pad.",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0208",
        "title": "TRICEPS EXTENSION - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0208 prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-resolute-inner-thigh",
    "brand": "Precor",
    "model": "Resolute Inner Thigh (RSL0620)",
    "aliases": [
      "precor inner thigh",
      "precor adductor",
      "precor hip adduction",
      "RSL0620",
      "resolute inner thigh"
    ],
    "market": "commercial",
    "typeId": "hip-adduction-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200
    },
    "loadSpecEvidence": "Weight Stack: 200 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 71 x 30 x 58 in / 180 x 76 x 147 cm.",
        "evidence": "Dimensions (L x W x H): 71 x 30 x 58 in / 180 x 76 x 147 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Foot support bar and slightly reclined seat back.",
        "evidence": "The Resolute Strength Inner Thigh offers a foot support bar and slightly reclined seat back",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "User faces the shrouded weight stack tower.",
        "evidence": "Exercisers face the shrouded weight stack tower of the Resolute Inner Thigh",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0620",
        "title": "INNER THIGH - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0620 prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-resolute-outer-thigh",
    "brand": "Precor",
    "model": "Resolute Outer Thigh (RSL0621)",
    "aliases": [
      "precor outer thigh",
      "precor abductor",
      "precor hip abduction",
      "RSL0621",
      "resolute outer thigh"
    ],
    "market": "commercial",
    "typeId": "hip-abduction-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200
    },
    "loadSpecEvidence": "Weight Stack: 200 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 71 x 30 x 58 in / 180 x 76 x 147 cm.",
        "evidence": "Dimensions (L x W x H): 71 x 30 x 58 in / 180 x 76 x 147 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Foot support bar and slightly reclined seat back.",
        "evidence": "The Resolute Strength Outer Thigh offers a foot support bar and slightly reclined seat back",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "User faces the shrouded weight stack tower.",
        "evidence": "Exercisers face the shrouded weight stack tower of the Resolute Outer Thigh",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0621",
        "title": "OUTER THIGH - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0621 prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-resolute-inner-outer-thigh",
    "brand": "Precor",
    "model": "Resolute Inner / Outer Thigh (RSL0626)",
    "aliases": [
      "precor inner outer thigh",
      "precor inner/outer thigh",
      "precor adductor abductor",
      "RSL0626",
      "resolute inner / outer thigh"
    ],
    "market": "commercial",
    "typeId": "hip-adduction-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200
    },
    "loadSpecEvidence": "Weight Stack: 200 lb",
    "loadSpecNote": "Stack weight as printed. The page does not publish the plate increment or the lightest setting, and lists no alternative stack.",
    "builtIn": [
      {
        "typeId": "hip-abduction-machine",
        "name": "Outer thigh (abduction) setting of the same machine",
        "evidence": "With one simple adjustment, the exerciser can easily switch between adductor and abductor focused movements.",
        "sourceIdx": [
          0
        ],
        "loadSpec": {
          "unit": "lb",
          "kind": "stack",
          "max": 200
        },
        "loadSpecEvidence": "Weight Stack: 200 lb"
      }
    ],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 71 x 30 x 58 in / 180 x 76 x 147 cm.",
        "evidence": "Dimensions (L x W x H): 71 x 30 x 58 in / 180 x 76 x 147 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Start position is set by a ratchet adjustment once seated.",
        "evidence": "The unique ratchet adjustment allows exercisers to set or change the start position once they are seated.",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Max leg open width 73 in / 185 cm.",
        "evidence": "Max Leg Open Width: 73 in / 185 cm",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/RSL0626",
        "title": "Inner / Outer Thigh - Resolute | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for RSL0626 prints the weight stack. Increment and minimum are not published. Judgment call: this is a two-movement machine, recorded as one main type plus the second movement as a built-in part that carries the same printed stack."
  },
  {
    "id": "precor-vitality-seated-leg-curl",
    "brand": "Precor",
    "model": "Vitality Seated Leg Curl (VSL007BP)",
    "aliases": [
      "vitality leg curl",
      "precor vitality leg curl",
      "VSL007BP",
      "vitality seated leg curl"
    ],
    "market": "commercial",
    "typeId": "seated-leg-curl-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 170
    },
    "loadSpecEvidence": "Weight Stack: 170 lb",
    "loadSpecNote": "Stack weight as printed. The page lists a 5 lb add-on weight but not the plate increment or the lightest setting, and does not say whether the add-on is counted in the stack figure.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 64 x 45 x 61 in / 163 x 114 x 155 cm.",
        "evidence": "Dimensions (L x W x H): 64 x 45 x 61 in / 163 x 114 x 155 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Ratcheting adjustable back pad.",
        "evidence": "Ratcheting adjustable back pad that allows easy alignment of knee to pivot.",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Adjustable start position.",
        "evidence": "Easily adjustable start position",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Has a lever-engaged add-on weight; the page lists it as 5 lb / 2.5 kg.",
        "evidence": "Add-on Weight: 5 lb / 2.5 kg",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/VSL007BP",
        "title": "SEATED LEG CURL - Vitality | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for VSL007BP prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-vitality-leg-press-calf-extension",
    "brand": "Precor",
    "model": "Vitality Leg Press / Calf Extension (VSL010BP)",
    "aliases": [
      "vitality leg press",
      "precor vitality leg press",
      "VSL010BP",
      "vitality leg press / calf extension"
    ],
    "market": "commercial",
    "typeId": "leg-press-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 295
    },
    "loadSpecEvidence": "Weight Stack: 295 lb",
    "loadSpecNote": "Stack weight as printed. The page lists a 5 lb add-on weight but not the plate increment or the lightest setting, and does not say whether the add-on is counted in the stack figure.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 76 x 44 x 69 in / 193 x 112 x 175 cm.",
        "evidence": "Dimensions (L x W x H): 76 x 44 x 69 in / 193 x 112 x 175 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Articulating foot pad that stays vertical.",
        "evidence": "features an articulating foot pad that stays vertical",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Ratcheting seat back sets the start position.",
        "evidence": "Ratcheting seat back allows for desired start position.",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Has a lever-engaged add-on weight; the page lists it as 5 lb / 2.5 kg.",
        "evidence": "Add-on Weight: 5 lb / 2.5 kg",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/VSL010BP",
        "title": "LEG PRESS / CALF EXTENSION - Vitality | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for VSL010BP prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-vitality-shoulder-press",
    "brand": "Precor",
    "model": "Vitality Shoulder Press (VSL012BP)",
    "aliases": [
      "vitality shoulder press",
      "precor vitality shoulder press",
      "VSL012BP"
    ],
    "market": "commercial",
    "typeId": "shoulder-press-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200
    },
    "loadSpecEvidence": "Weight Stack: 200 lb",
    "loadSpecNote": "Stack weight as printed. The page lists a 5 lb add-on weight but not the plate increment or the lightest setting, and does not say whether the add-on is counted in the stack figure.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 58 x 57 x 61 in / 147 x 145 x 155 cm.",
        "evidence": "Dimensions (L x W x H): 58 x 57 x 61 in / 147 x 145 x 155 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Grips with multiple positions; adjustable seat.",
        "evidence": "comfortable, oversized grips with multiple positions and an adjustable seat",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Has a lever-engaged add-on weight; the page lists it as 5 lb / 2.5 kg.",
        "evidence": "Add-on Weight: 5 lb / 2.5 kg",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/VSL012BP",
        "title": "SHOULDER PRESS - Vitality | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for VSL012BP prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-vitality-seated-row",
    "brand": "Precor",
    "model": "Vitality Seated Row (VSL019BP)",
    "aliases": [
      "vitality seated row",
      "vitality row",
      "precor vitality row",
      "VSL019BP"
    ],
    "market": "commercial",
    "typeId": "row-machine-selectorized",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 240
    },
    "loadSpecEvidence": "Weight Stack: 240 lb",
    "loadSpecNote": "Stack weight as printed. The page lists a 5 lb add-on weight but not the plate increment or the lightest setting, and does not say whether the add-on is counted in the stack figure.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 56 x 48 x 70 in / 142 x 122 x 178 cm.",
        "evidence": "Dimensions (L x W x H): 56 x 48 x 70 in / 142 x 122 x 178 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Adjustable chest pad and adjustable seat; grips with multiple positions.",
        "evidence": "comfortable, oversized grips with multiple positions, an adjustable chest pad, and an adjustable seat",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Has a lever-engaged add-on weight; the page lists it as 5 lb / 2.5 kg.",
        "evidence": "Add-on Weight: 5 lb / 2.5 kg",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/VSL019BP",
        "title": "SEATED ROW - Vitality | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for VSL019BP prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-vitality-biceps-curl",
    "brand": "Precor",
    "model": "Vitality Biceps Curl (VSL003BP)",
    "aliases": [
      "vitality bicep curl",
      "precor vitality biceps curl",
      "VSL003BP",
      "vitality biceps curl"
    ],
    "market": "commercial",
    "typeId": "biceps-curl-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 170
    },
    "loadSpecEvidence": "Weight Stack: 170 lb",
    "loadSpecNote": "Stack weight as printed. The page lists a 5 lb add-on weight but not the plate increment or the lightest setting, and does not say whether the add-on is counted in the stack figure.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 55 x 41 x 61 in / 140 x 104 x 155 cm.",
        "evidence": "Dimensions (L x W x H): 55 x 41 x 61 in / 140 x 104 x 155 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Single ratcheting seat adjustment; auto-adjust hand grips.",
        "evidence": "Auto-adjust hand grips and single seat adjustment lever",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Counter-balanced movement arm.",
        "evidence": "Counter-balanced movement arm provide exercisers with a low starting lift weight.",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Has a lever-engaged add-on weight; the page lists it as 5 lb / 2.5 kg.",
        "evidence": "Add-on Weight: 5 lb / 2.5 kg",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/VSL003BP",
        "title": "Biceps Curl - Vitality | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for VSL003BP prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-vitality-triceps-extension",
    "brand": "Precor",
    "model": "Vitality Triceps Extension (VSL023BP)",
    "aliases": [
      "vitality tricep extension",
      "precor vitality triceps extension",
      "VSL023BP",
      "vitality triceps extension"
    ],
    "market": "commercial",
    "typeId": "triceps-extension-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 170
    },
    "loadSpecEvidence": "Weight Stack: 170 lb",
    "loadSpecNote": "Stack weight as printed. The page lists a 5 lb add-on weight but not the plate increment or the lightest setting, and does not say whether the add-on is counted in the stack figure.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 47 x 42 x 61 in / 119 x 107 x 155 cm.",
        "evidence": "Dimensions (L x W x H): 47 x 42 x 61 in / 119 x 107 x 155 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Single ratcheting seat adjustment; self-adjusting hand grips.",
        "evidence": "Preacher curl configuration with comfortable, self-adjusting hand grips and ergonomic padding.",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Counter-balanced movement arm.",
        "evidence": "Counter-balanced movement arm provides exercisers with a low start lift weight.",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Has a lever-engaged add-on weight; the page lists it as 5 lb / 2.5 kg.",
        "evidence": "Add-on Weight: 5 lb / 2.5 kg",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/VSL023BP",
        "title": "TRICEPS EXTENSION - Vitality | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for VSL023BP prints the weight stack. Increment and minimum are not published."
  },
  {
    "id": "precor-vitality-inner-outer-thigh",
    "brand": "Precor",
    "model": "Vitality Inner / Outer Thigh (VSL008BP)",
    "aliases": [
      "vitality inner outer thigh",
      "vitality inner/outer thigh",
      "precor vitality adductor abductor",
      "VSL008BP",
      "vitality inner / outer thigh"
    ],
    "market": "commercial",
    "typeId": "hip-adduction-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 170
    },
    "loadSpecEvidence": "Weight Stack: 170 lb",
    "loadSpecNote": "Stack weight as printed. The page lists a 5 lb add-on weight but not the plate increment or the lightest setting, and does not say whether the add-on is counted in the stack figure.",
    "builtIn": [
      {
        "typeId": "hip-abduction-machine",
        "name": "Outer thigh (abduction) setting of the same machine",
        "evidence": "Easy-to-adjust start position for both inner and outer thigh exercises.",
        "sourceIdx": [
          0
        ],
        "loadSpec": {
          "unit": "lb",
          "kind": "stack",
          "max": 170
        },
        "loadSpecEvidence": "Weight Stack: 170 lb"
      }
    ],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 65 x 32 x 60 in / 165 x 81 x 152 cm.",
        "evidence": "Dimensions (L x W x H): 65 x 32 x 60 in / 165 x 81 x 152 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Adjustable start position for both movements; pivoting thigh pads; dual foot pegs.",
        "evidence": "features an easy-to-adjust start position for both inner and outer thigh exercises. The pivoting thigh pads are angled for comfort during workouts. Dual foot pegs",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Has a lever-engaged add-on weight; the page lists it as 5 lb / 2.5 kg.",
        "evidence": "Add-on Weight: 5 lb / 2.5 kg",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/VSL008BP",
        "title": "INNER / OUTER THIGH - Vitality | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for VSL008BP prints the weight stack. Increment and minimum are not published. Judgment call: this is a two-movement machine, recorded as one main type plus the second movement as a built-in part that carries the same printed stack."
  },
  {
    "id": "precor-vitality-rear-delt-pec-fly",
    "brand": "Precor",
    "model": "Vitality Rear Delt / Pec Fly (VSL015BP)",
    "aliases": [
      "vitality pec fly",
      "vitality rear delt",
      "precor vitality pec deck",
      "VSL015BP",
      "vitality rear delt / pec fly"
    ],
    "market": "commercial",
    "typeId": "pec-deck-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 240
    },
    "loadSpecEvidence": "Weight Stack: 240 lb",
    "loadSpecNote": "Stack weight as printed. The page lists a 5 lb add-on weight but not the plate increment or the lightest setting, and does not say whether the add-on is counted in the stack figure.",
    "builtIn": [
      {
        "typeId": "rear-delt-fly-machine",
        "name": "Rear delt fly (same machine, facing the pad)",
        "evidence": "A long, narrow pad provides back support for Pec Fly and chest support for Rear Delt movements.",
        "sourceIdx": [
          0
        ],
        "loadSpec": {
          "unit": "lb",
          "kind": "stack",
          "max": 240
        },
        "loadSpecEvidence": "Weight Stack: 240 lb"
      }
    ],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 56 x 54 x 78 in / 142 x 137 x 198 cm.",
        "evidence": "Dimensions (L x W x H): 56 x 54 x 78 in / 142 x 137 x 198 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Pivoting arms adjust for arm length; adjustable start position; dual hand positions.",
        "evidence": "features pivoting arms that adjust for exerciser arm length. The easy-to-adjust start position and dual hand positions",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Has a lever-engaged add-on weight; the page lists it as 5 lb / 2.5 kg.",
        "evidence": "Add-on Weight: 5 lb / 2.5 kg",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/VSL015BP",
        "title": "REAR DELT / PEC FLY - Vitality | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for VSL015BP prints the weight stack. Increment and minimum are not published. Judgment call: this is a two-movement machine, recorded as one main type plus the second movement as a built-in part that carries the same printed stack."
  },
  {
    "id": "precor-discovery-chest-press",
    "brand": "Precor",
    "model": "Discovery Plate Loaded Chest Press (DPL0540)",
    "aliases": [
      "precor plate loaded chest press",
      "discovery chest press",
      "DPL0540"
    ],
    "market": "commercial",
    "typeId": "plate-loaded-chest-press",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 12
    },
    "loadSpecEvidence": "Starting Weight: 12 lb",
    "loadSpecNote": "The page also lists \"Max Lift Load Capacity: 450 lb\"; it does not say whether that figure includes the starting weight, so no max is recorded. The machine has independent arms and the page does not say whether the starting weight is per arm or total.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 43 x 67 x 70 in / 109 x 170 x 178 cm.",
        "evidence": "Dimensions (L x W x H): 43 x 67 x 70 in / 109 x 170 x 178 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Independent movement arms on converging paths.",
        "evidence": "features independent movement arms and converging pushing angles",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Oversized 1.5 in (3.8 cm) handles.",
        "evidence": "Oversized 1.5 in (3.8 cm) handles",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Ratcheting, gas-assisted seat adjustment.",
        "evidence": "The ratcheting, gas-assisted seat adjustment",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/DPL0540",
        "title": "Chest Press - Discovery | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for DPL0540 prints the starting weight and capacity. Only the starting weight is used as a load setting; the capacity figure is ambiguous (see loadSpecNote)."
  },
  {
    "id": "precor-discovery-incline-press",
    "brand": "Precor",
    "model": "Discovery Plate Loaded Incline Press (DPL0541)",
    "aliases": [
      "precor plate loaded incline press",
      "discovery incline press",
      "precor incline chest press",
      "DPL0541"
    ],
    "market": "commercial",
    "typeId": "plate-loaded-incline-press",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 12
    },
    "loadSpecEvidence": "Starting Weight: 12 lb",
    "loadSpecNote": "The page also lists \"Max Lift Load Capacity: 450 lb\"; it does not say whether that figure includes the starting weight, so no max is recorded. The machine has independent arms and the page does not say whether the starting weight is per arm or total.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 43 x 78 x 71 in / 109 x 198 x 180 cm.",
        "evidence": "Dimensions (L x W x H): 43 x 78 x 71 in / 109 x 198 x 180 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Independent movement arms on converging paths.",
        "evidence": "features independent movement arms and converging pushing angles",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Oversized 1.5 in (3.8 cm) handles.",
        "evidence": "Oversized 1.5 in (3.8 cm) handles",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Ratcheting, gas-assisted seat adjustment.",
        "evidence": "The ratcheting, gas-assisted seat adjustment",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/DPL0541",
        "title": "Incline Press - Discovery | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for DPL0541 prints the starting weight and capacity. Only the starting weight is used as a load setting; the capacity figure is ambiguous (see loadSpecNote)."
  },
  {
    "id": "precor-discovery-shoulder-press",
    "brand": "Precor",
    "model": "Discovery Plate Loaded Shoulder Press (DPL0550)",
    "aliases": [
      "precor plate loaded shoulder press",
      "discovery shoulder press",
      "DPL0550"
    ],
    "market": "commercial",
    "typeId": "plate-loaded-shoulder-press",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 10
    },
    "loadSpecEvidence": "Starting Weight: 10 lb",
    "loadSpecNote": "The page also lists \"Max Lift Load Capacity: 360 lb\"; it does not say whether that figure includes the starting weight, so no max is recorded. The machine has independent arms and the page does not say whether the starting weight is per arm or total.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 57 x 61 x 62 in / 145 x 155 x 157 cm.",
        "evidence": "Dimensions (L x W x H): 57 x 61 x 62 in / 145 x 155 x 157 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Independent movement arms on converging paths.",
        "evidence": "features independent movement arms and converging pushing angles",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Oversized 1.5 in (3.8 cm) handles.",
        "evidence": "Oversized 1.5 in (3.8 cm) handles",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Ratcheting, gas-assisted seat adjustment.",
        "evidence": "The ratcheting, gas-assisted seat adjustment",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/DPL0550",
        "title": "Shoulder Press - Discovery | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for DPL0550 prints the starting weight and capacity. Only the starting weight is used as a load setting; the capacity figure is ambiguous (see loadSpecNote)."
  },
  {
    "id": "precor-discovery-seated-row",
    "brand": "Precor",
    "model": "Discovery Plate Loaded Seated Row (DPL0309)",
    "aliases": [
      "precor plate loaded row",
      "discovery row",
      "discovery seated row",
      "DPL0309"
    ],
    "market": "commercial",
    "typeId": "plate-loaded-row",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 10
    },
    "loadSpecEvidence": "Starting Weight: 10 lb",
    "loadSpecNote": "The page also lists \"Max Lift Load Capacity: 450 lb\"; it does not say whether that figure includes the starting weight, so no max is recorded. The machine has independent arms and the page does not say whether the starting weight is per arm or total.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 58 x 50 x 49 in / 147 x 127 x 124 cm.",
        "evidence": "Dimensions (L x W x H): 58 x 50 x 49 in / 147 x 127 x 124 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Independent movement arms on diverging paths.",
        "evidence": "features independent movement arms with diverging pulling angles",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Has a chest pad and a large footplate.",
        "evidence": "The large footplate and chest pad",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/DPL0309",
        "title": "Seated Row - Discovery | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for DPL0309 prints the starting weight and capacity. Only the starting weight is used as a load setting; the capacity figure is ambiguous (see loadSpecNote)."
  },
  {
    "id": "precor-discovery-pulldown",
    "brand": "Precor",
    "model": "Discovery Plate Loaded Pulldown (DPL0305)",
    "aliases": [
      "precor plate loaded pulldown",
      "discovery pulldown",
      "discovery lat pulldown",
      "DPL0305"
    ],
    "market": "commercial",
    "typeId": "plate-loaded-pulldown",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 5
    },
    "loadSpecEvidence": "Starting Weight: 5 lb",
    "loadSpecNote": "The page also lists \"Max Lift Load Capacity: 450 lb\"; it does not say whether that figure includes the starting weight, so no max is recorded. The machine has independent arms and the page does not say whether the starting weight is per arm or total.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 66 x 51 x 77 in / 168 x 130 x 196 cm.",
        "evidence": "Dimensions (L x W x H): 66 x 51 x 77 in / 168 x 130 x 196 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Independent movement arms on diverging paths.",
        "evidence": "features independent movement arms and diverging pulling angles",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Wide and narrow grip positions.",
        "evidence": "A traditional wide grip position and narrow grip position",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/DPL0305",
        "title": "Pulldown - Discovery | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for DPL0305 prints the starting weight and capacity. Only the starting weight is used as a load setting; the capacity figure is ambiguous (see loadSpecNote)."
  },
  {
    "id": "precor-discovery-angled-leg-press",
    "brand": "Precor",
    "model": "Discovery Plate Loaded Angled Leg Press (DPL0601)",
    "aliases": [
      "precor angled leg press",
      "discovery leg press",
      "precor 45 leg press",
      "precor plate loaded leg press",
      "DPL0601",
      "discovery angled leg press"
    ],
    "market": "commercial",
    "typeId": "leg-press-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 136
    },
    "loadSpecEvidence": "Starting Weight: 136 lb",
    "loadSpecNote": "The page also lists \"Max Lift Load Capacity: 1080 lb\"; it does not say whether that figure includes the starting weight, so no max is recorded.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 96 x 57 x 57 in / 244 x 145 x 145 cm.",
        "evidence": "Dimensions (L x W x H): 96 x 57 x 57 in / 244 x 145 x 145 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "45 degree sled.",
        "evidence": "features a 45 degree angled carriage sled",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Foot platform has a built-in calf raise.",
        "evidence": "foot platform with built in calf raise",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Recommended plates per the page: 4 x 10 lb, 4 x 25 lb, 8 x 45 lb.",
        "evidence": "Recommended Plates: 4 x 10 lb, 4 x 25 lb, 8 x 45 lb",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/DPL0601",
        "title": "Angled Leg Press - Discovery | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for DPL0601 prints the starting weight and capacity. Only the starting weight is used as a load setting; the capacity figure is ambiguous (see loadSpecNote)."
  },
  {
    "id": "precor-discovery-hack-squat",
    "brand": "Precor",
    "model": "Discovery Plate Loaded Hack Squat (DPL0603)",
    "aliases": [
      "precor hack squat",
      "discovery hack squat",
      "DPL0603"
    ],
    "market": "commercial",
    "typeId": "hack-squat-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 89
    },
    "loadSpecEvidence": "Starting Weight: 89 lb",
    "loadSpecNote": "The page also lists \"Max Lift Load Capacity: 720 lb\"; it does not say whether that figure includes the starting weight, so no max is recorded.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 82 x 64 x 58 in / 208 x 163 x 147 cm.",
        "evidence": "Dimensions (L x W x H): 82 x 64 x 58 in / 208 x 163 x 147 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Seated \"hip sled\" design with an upright body position.",
        "evidence": "The upright body positioning of the unique \"hip sled\" design",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Foot platform has a calf raise lip.",
        "evidence": "The added calf raise lip",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/DPL0603",
        "title": "Hack Squat - Discovery | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for DPL0603 prints the starting weight and capacity. Only the starting weight is used as a load setting; the capacity figure is ambiguous (see loadSpecNote)."
  },
  {
    "id": "precor-discovery-smith-machine",
    "brand": "Precor",
    "model": "Discovery Plate Loaded Smith Machine (DPL0802)",
    "aliases": [
      "precor smith machine",
      "discovery smith",
      "precor smith",
      "DPL0802",
      "discovery smith machine"
    ],
    "market": "commercial",
    "typeId": "smith-machine",
    "loadSpec": {
      "unit": "lb",
      "kind": "plate_loaded",
      "baseWeight": 35
    },
    "loadSpecEvidence": "Starting Weight: Smith Bar Assembly (unloaded) 35 lb",
    "loadSpecNote": "The page also lists \"Max Load Weight: 600 lb\"; it does not say whether that figure includes the starting weight, so no max is recorded.",
    "builtIn": [],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 58 x 84 x 91 in / 147 x 213 x 231 cm.",
        "evidence": "Dimensions (L x W x H): 58 x 84 x 91 in / 147 x 213 x 231 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Bar path is angled 11 degrees.",
        "evidence": "Glide Path Angle: 11 degrees",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Bar travel 61.5 in / 156 cm; 16 hook positions at 4 in / 10 cm spacing.",
        "evidence": "Length of Smith Bar Travel: 61.5 in / 156 cm Smith Bar Hook Spacing: 16 hook positions at 4 in / 10 cm spacing",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "No counterbalance system.",
        "evidence": "providing a low start weight of 35 lb / 15.9 kg without the need for a complicated counterbalance system",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/products/DPL0802",
        "title": "Smith Machine - Discovery | Products | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page for DPL0802 prints the starting weight and capacity. Only the starting weight is used as a load setting; the capacity figure is ambiguous (see loadSpecNote)."
  },
  {
    "id": "precor-resolute-dual-adjustable-pulley",
    "brand": "Precor",
    "model": "Resolute Dual Adjustable Pulley (RUD0915)",
    "aliases": [
      "RUD0915",
      "RDAP",
      "precor dual adjustable pulley",
      "precor dap",
      "resolute dap",
      "precor functional trainer",
      "precor cable crossover"
    ],
    "market": "commercial",
    "typeId": "cable-crossover",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 400
    },
    "loadSpecEvidence": "Weight Stacks: 2 x 400 lb / 181 kg",
    "loadSpecNote": "Two stacks; max is the printed weight of each stack. The manufacturer states a 4:1 cable ratio. Plate increment and lightest setting are not published.",
    "builtIn": [
      {
        "typeId": "pull-up-bar",
        "name": "Multi-grip pull-up bar with integrated steps",
        "evidence": "the multi-grip pull up bar with integrated steps for easy access",
        "sourceIdx": [
          0,
          1
        ]
      }
    ],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Cable ratio as stated by Precor: 4:1.",
        "evidence": "4:1 Cable ratio Higher speed training and greater cable travel for more diverse movements.",
        "sourceIdx": [
          0,
          1
        ]
      },
      {
        "text": "Footprint and height (L x W x H): 54 x 62 x 94 in / 137 x 157 x 239 cm.",
        "evidence": "Dimensions (L x W x H): 54 x 62 x 94 in / 137 x 157 x 239 cm",
        "sourceIdx": [
          0,
          1
        ]
      },
      {
        "text": "Needs 12 in / 30 cm of extra clearance above the machine for pull-ups.",
        "evidence": "NOTE: 12 in / 30 cm of additional clearance is needed above machine for pull-ups",
        "sourceIdx": [
          0,
          1
        ]
      },
      {
        "text": "Ships with rope, V-handle, short and long straight bars, EZ curl bar, D-handles, ankle straps and a waist belt.",
        "evidence": "Standard Accessories: Triceps Pulldown Rope, Triceps V-Handle, Short Rotating Straight Bar, Long Dual Attachment Straight Bar, Rotating EZ Curl Bar, Nylon D-Handles (pair), Ankle Straps (pair), Waist Belt",
        "sourceIdx": [
          1
        ]
      }
    ],
    "sources": [
      {
        "url": "https://www.precor.com/en-US/strength/cable-stations/RDAP",
        "title": "Resolute™ Dual Adjustable Pulley | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://static.precor.com/sell-sheet/all/RUD/RUD0915-Dual-Adjustable-Pulley-Product-Brochure-NA.pdf",
        "title": "Resolute Strength Dual Adjustable Pulley RUD0915 product brochure (PDF)",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Precor's own product page and its RUD0915 brochure PDF both print 2 x 400 lb stacks and the 4:1 cable ratio. Increment and minimum are not published."
  },
  {
    "id": "precor-fts-glide",
    "brand": "Precor",
    "model": "FTS Glide Functional Training System",
    "aliases": [
      "FTS Glide",
      "precor fts",
      "precor glide",
      "precor functional trainer",
      "vitality fts glide",
      "functional training system"
    ],
    "market": "commercial",
    "typeId": "cable-crossover",
    "loadSpec": {
      "unit": "lb",
      "kind": "stack",
      "max": 200
    },
    "loadSpecEvidence": "Weight Stacks: 200 lb / 91 kg each",
    "loadSpecNote": "Two stacks; max is the printed weight of each stack. The brochure does not publish the cable ratio, the plate increment or the lightest setting.",
    "builtIn": [
      {
        "typeId": "pull-up-bar",
        "name": "Pull-up bar",
        "evidence": "With its adjustable height options for the pulleys, a pull-up bar, and a collection of accessories",
        "sourceIdx": [
          0
        ]
      }
    ],
    "attachments": [],
    "unmappedFeatures": [],
    "notes": [
      {
        "text": "Footprint and height (L x W x H): 58 x 52 x 85 in / 147 x 132 x 216 cm.",
        "evidence": "Dimensions (L x W x H): 58 x 52 x 85 in / 147 x 132 x 216 cm",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Needs 12 in / 30 cm of extra clearance above the machine for pull-ups.",
        "evidence": "NOTE: 12 in / 30 cm of additional clearance is needed above machine for pull-ups",
        "sourceIdx": [
          0
        ]
      },
      {
        "text": "Ships with two strap handles, one ankle/thigh strap and one straight pull bar.",
        "evidence": "Standard Accessories: Two d-rings, over-molded strap handles; one ankle/thigh strap; one straight pull bar",
        "sourceIdx": [
          0
        ]
      }
    ],
    "sources": [
      {
        "url": "https://static.precor.com/sell-sheet/all/FTS-Glide-Commercial-Product-Brochure-NA.pdf",
        "title": "Vitality Strength Functional Training System FTS Glide product brochure (PDF)",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      },
      {
        "url": "https://www.precor.com/en-US/strength/cable-stations/FTS",
        "title": "Cable Functional Trainer | Commercial Gym Equipment | Precor",
        "publisher": "Precor",
        "retrievedOn": "2026-12-15"
      }
    ],
    "confidence": "high",
    "confidenceReason": "Specs come from Precor's own FTS Glide brochure PDF (dated 2025), linked from the precor.com FTS Glide page; the HTML page itself prints no specs. Cable ratio, increment and minimum are not published."
  }
];

export const GAPS: ModelResearchGap[] = [
  {
    "brand": "Precor",
    "what": "Discovery Series Selectorized line (leg curl, leg extension, chest press, etc.)",
    "reason": "No product pages on the current precor.com: the strength menu lists only Resolute and Vitality under Selectorized. Nothing was filled in from memory.",
    "tried": [
      "https://www.precor.com/sitemap.xml (no DSL product codes)",
      "https://www.precor.com/en-US/products/DSL0619 (404)",
      "https://www.precor.com/en-US/strength/selectorized/discovery (404)",
      "https://www.precor.com/en-US/strength/selectorized (lists Resolute and Vitality only)"
    ]
  },
  {
    "brand": "Precor",
    "what": "Assisted chin / dip machine",
    "reason": "Neither the Resolute nor the Vitality selectorized listing contains one. Resolute Seated Dip (RSL0215) is a seated dip press, not an assisted pull-up/dip machine, and has no canonical type.",
    "tried": [
      "https://www.precor.com/en-US/strength/selectorized/resolute",
      "https://www.precor.com/en-US/strength/selectorized/vitality"
    ]
  },
  {
    "brand": "Precor",
    "what": "Weight stack of Vitality Chest Press (VSL001BP) and Vitality Leg Extension (VSL005BP)",
    "reason": "Their product pages print no Weight Stack row (VSL005BP prints only \"Max User Weight 200 lb / 91 kg\", which is not a stack), so both models were left out.",
    "tried": [
      "https://www.precor.com/en-US/products/VSL001BP",
      "https://www.precor.com/en-US/products/VSL005BP"
    ]
  },
  {
    "brand": "Precor",
    "what": "Plate increment and lightest setting of every Resolute / Vitality stack and of both cable units",
    "reason": "Product pages print only the total stack weight (Vitality also a 5 lb add-on weight). The four brochure PDFs that were read (RUD0915, FTS Glide, RSL0515, DPL0540) add nothing; the other per-product brochures were not opened. No increment or minimum is recorded.",
    "tried": [
      "All Resolute and Vitality product pages under https://www.precor.com/en-US/products/",
      "https://static.precor.com/sell-sheet/all/RSL/RSL0515-Converging-Shoulder-Press-NA.pdf",
      "https://static.precor.com/sell-sheet/all/DPL/DPL0540-Chest-Press-NA.pdf",
      "RUD0915 and FTS Glide brochure PDFs on static.precor.com"
    ]
  },
  {
    "brand": "Precor",
    "what": "FTS Glide cable ratio",
    "reason": "Not printed in the FTS Glide brochure; the HTML page has no specification table.",
    "tried": [
      "https://static.precor.com/sell-sheet/all/FTS-Glide-Commercial-Product-Brochure-NA.pdf",
      "https://www.precor.com/en-US/strength/cable-stations/FTS"
    ]
  },
  {
    "brand": "Precor",
    "what": "Maximum total load of Discovery plate-loaded machines and the Smith machine",
    "reason": "Pages print \"Max Lift Load Capacity\" / \"Max Load Weight\" without saying whether it includes the starting weight, so it is kept as a note and no loadSpec.max is set. For independent-arm machines the page also does not say whether the starting weight is per arm.",
    "tried": [
      "https://www.precor.com/en-US/strength/plate-loaded/discovery/all and the DPL product pages it links"
    ]
  },
  {
    "brand": "Precor",
    "what": "Resolute Multi-Stations (RMS)",
    "reason": "Configurable multi-station with no canonical type; the page publishes no stack weights.",
    "tried": [
      "https://www.precor.com/en-US/strength/cable-stations/RMS"
    ]
  }
];
