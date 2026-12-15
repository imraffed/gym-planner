# Life Fitness / Hammer Strength: research log

Retrieved 2026-12-15. Publisher of every page: Life Fitness (lifefitness.com, en-us equipment catalog; Hammer Strength is a Life Fitness brand and its products live on the same site).

## How pages were read

- Every page was fetched with plain `curl -sL` (default user agent); the product content was present in every response (status codes were spot-checked as 200 on four product pages and the category pages). Scripts/styles/tags were stripped and the remaining text read. All specs come from that raw text. WebFetch summaries were NOT used for any fact.
- Each product page has a "Specs" block where a label line is followed by its value line (e.g. line "Standard Weight Stack", next line "260 lb (130 kg)"). Evidence quotes in `life-fitness.ts` are "<label> <value>": the two adjacent lines joined by a space, otherwise verbatim (non-breaking spaces normalised to spaces). Sentence quotes are verbatim sentences from the page body.
- The raw HTML including `<script>` blocks was also grepped (cable crossover, Insignia Seated Leg Curl, Hammer Select Seated Leg Curl, Insignia Leg Curl, both row pages) for `increment|add-on|drop down|prone|lying|chest pad|chest support`: no extra spec was found. The cable crossover has an embedded feature text ("intuitive Increment Weight Adjustment lets you fine-tune weight with a simple push or pull") with no increment size.
- No PDF spec sheet / cut sheet is linked from any fetched product page, so none was read.
- Category pages fetched to discover product URLs: `/catalog/strength-training/selectorized`, `/plate-loaded`, `/cable-motion` (page title "Cable Machines and Functional Strength Training | Life Fitness").

## Rules applied

- Unit is `lb` everywhere (first figure on the page). The bracketed kg figures are the page's own and are NOT exact conversions (e.g. "260 lb (130 kg)", "295 lb (138 kg)", "390 lb (195 kg)"); they may describe a different regional stack. Nothing was reconciled or converted.
- Selectorized: only `max` (stack weight). No page prints a plate increment or a lightest setting, so `increment`/`min` are omitted. Insignia pages label "Standard Weight Stack" and "Heavy Weight Stack": standard -> `max`, heavy -> `loadSpecNote`.
- Plate-loaded: `baseWeight` = printed "Starting Resistance". On Iso-Lateral machines it is printed "(per arm)"/"(per workarm)" and is recorded as printed (not doubled), flagged in `loadSpecNote`. "Max Load Capacity" is printed as a plate count ("5 x 45 lb plates"), not a total, so no `max`; it is kept as a note.
- Notes are limited to published size, max user weight, ratio, adjustments. No muscle/effectiveness text was used (sentences containing such wording were avoided as evidence).

## Models included

### Life Fitness Insignia Series Seated Leg Curl (`life-fitness-insignia-seated-leg-curl`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-seated-leg-curl
- Page title: Insignia Series Seated Leg Curl | Life Fitness
- Type: `seated-leg-curl-machine`; confidence medium: Life Fitness's own product page for exactly this model (SS-SLC) lists the stacks in its spec table, but the model is sold with two stack options (standard and heavy) that change the spec. Which stack a given gym bought is not knowable from the model name; the standard one is recorded.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 260}` from: "Standard Weight Stack 260 lb (130 kg); Heavy Weight Stack 305 lb (152 kg)"
- Spec note: Also sold with a heavy weight stack: 305 lb. The page prints no plate increment or lightest setting. The kg figure in the quote is the page's own.
- Note line relied on: "Dimensions (L x W x H) 61" x 39.7" x 58.1" (155 cm x 101 cm x 148 cm)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Life Fitness Insignia Series Leg Extension (`life-fitness-insignia-leg-extension`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-leg-extension
- Page title: Insignia Series Leg Extension | Life Fitness
- Type: `leg-extension-machine`; confidence medium: Life Fitness's own product page for exactly this model (SS-LE) lists the stacks in its spec table, but the model is sold with two stack options (standard and heavy) that change the spec. Which stack a given gym bought is not knowable from the model name; the standard one is recorded.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 260}` from: "Standard Weight Stack 260 lb (130 kg); Heavy Weight Stack 305 lb (152 kg)"
- Spec note: Also sold with a heavy weight stack: 305 lb. The page prints no plate increment or lightest setting. The kg figure in the quote is the page's own.
- Note line relied on: "Dimensions (L x W x H) 65.4" x 41.5" x 58.1" (166 cm x 106 cm x 148 cm)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Life Fitness Insignia Series Pulldown (`life-fitness-insignia-pulldown`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-pulldown
- Page title: Insignia Series Pulldown | Life Fitness
- Type: `lat-pulldown-machine`; confidence medium: Life Fitness's own product page for exactly this model (SS-PD) lists the stacks in its spec table, but the model is sold with two stack options (standard and heavy) that change the spec. Which stack a given gym bought is not knowable from the model name; the standard one is recorded.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 260}` from: "Standard Weight Stack 260 lb (130 kg); Heavy Weight Stack 305 lb (152 kg)"
- Spec note: Also sold with a heavy weight stack: 305 lb. The page prints no plate increment or lightest setting. The kg figure in the quote is the page's own.
- Note line relied on: "Dimensions (L x W x H) 55.6" x 56.9" x 76.2" (141 cm x 145 cm x 194 cm)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Life Fitness Insignia Series Chest Press (`life-fitness-insignia-chest-press`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-chest-press
- Page title: Insignia Series Chest Press | Life Fitness
- Type: `chest-press-machine`; confidence medium: Life Fitness's own product page for exactly this model (SS-CP) lists the stacks in its spec table, but the model is sold with two stack options (standard and heavy) that change the spec. Which stack a given gym bought is not knowable from the model name; the standard one is recorded.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 260}` from: "Standard Weight Stack 260 lb (130 kg); Heavy Weight Stack 305 lb (152 kg)"
- Spec note: Also sold with a heavy weight stack: 305 lb. The page prints no plate increment or lightest setting. The kg figure in the quote is the page's own.
- Note line relied on: "Dimensions (L x W x H) 43.2" x 55.3" x 58.1" (110 cm x 140 cm x 148 cm)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Life Fitness Insignia Series Shoulder Press (`life-fitness-insignia-shoulder-press`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-shoulder-press
- Page title: Insignia Series Shoulder Press | Life Fitness
- Type: `shoulder-press-machine`; confidence medium: Life Fitness's own product page for exactly this model (SS-SP) lists the stacks in its spec table, but the model is sold with two stack options (standard and heavy) that change the spec. Which stack a given gym bought is not knowable from the model name; the standard one is recorded.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 170}` from: "Standard Weight Stack 170 lb (85 kg); Heavy Weight Stack 200 lb (100 kg)"
- Spec note: Also sold with a heavy weight stack: 200 lb. The page prints no plate increment or lightest setting. The kg figure in the quote is the page's own.
- Note line relied on: "Dimensions (L x W x H) 64.4" x 56.8" x 72.8" (164 cm x 144 cm x 185 cm)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Life Fitness Insignia Series Biceps Curl (`life-fitness-insignia-biceps-curl`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-biceps-curl
- Page title: Insignia Series Biceps Curl | Life Fitness
- Type: `biceps-curl-machine`; confidence medium: Life Fitness's own product page for exactly this model (SS-BC) lists the stacks in its spec table, but the model is sold with two stack options (standard and heavy) that change the spec. Which stack a given gym bought is not knowable from the model name; the standard one is recorded.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 170}` from: "Standard Weight Stack 170 lb (85 kg); Heavy Weight Stack 200 lb (100 kg)"
- Spec note: Also sold with a heavy weight stack: 200 lb. The page prints no plate increment or lightest setting. The kg figure in the quote is the page's own.
- Note line relied on: "Dimensions (L x W x H) 47.9" x 62.7" x 58.1" (122 cm x 159 cm x 148 cm)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Life Fitness Insignia Series Triceps Extension (`life-fitness-insignia-triceps-extension`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-triceps-extension
- Page title: Insignia Series Triceps Extension | Life Fitness
- Type: `triceps-extension-machine`; confidence medium: Life Fitness's own product page for exactly this model (SS-TE) lists the stacks in its spec table, but the model is sold with two stack options (standard and heavy) that change the spec. Which stack a given gym bought is not knowable from the model name; the standard one is recorded.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 170}` from: "Standard Weight Stack 170 lb (85 kg); Heavy Weight Stack 200 lb (100 kg)"
- Spec note: Also sold with a heavy weight stack: 200 lb. The page prints no plate increment or lightest setting. The kg figure in the quote is the page's own.
- Note line relied on: "Dimensions (L x W x H) 53.9" x 39.6" x 58.1" (137 x 100.6 cm x 148 cm)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Life Fitness Insignia Series Hip Adduction (`life-fitness-insignia-hip-adduction`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-hip-adduction
- Page title: Insignia Series Hip Adduction | Life Fitness
- Type: `hip-adduction-machine`; confidence medium: Life Fitness's own product page for exactly this model (SS-HAD) lists the stacks in its spec table, but the model is sold with two stack options (standard and heavy) that change the spec. Which stack a given gym bought is not knowable from the model name; the standard one is recorded.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 260}` from: "Standard Weight Stack 260 lb (130 kg); Heavy Weight Stack 305 lb (152 kg)"
- Spec note: Also sold with a heavy weight stack: 305 lb. The page prints no plate increment or lightest setting. The kg figure in the quote is the page's own.
- Note line relied on: "Dimensions (L x W x H) 62.6" x 49.8" x 58.1" (159 cm x 126 cm x 148 cm)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Life Fitness Insignia Series Assist Dip Chin (`life-fitness-insignia-assist-dip-chin`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-assist-dip-chin
- Page title: Insignia Series Assist Dip Chin | Life Fitness
- Type: `assisted-pullup-dip-machine`; confidence medium: Life Fitness's own product page for exactly this model (SS-ADC) lists the stacks in its spec table, but the model is sold with two stack options (standard and heavy) that change the spec. Which stack a given gym bought is not knowable from the model name; the standard one is recorded.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 170}` from: "Standard Weight Stack 170 lb (85 kg); Heavy Weight Stack 200 lb (100 kg)"
- Spec note: On an assist machine the stack is assistance weight. Also sold with a heavy weight stack: 200 lb. The page prints no plate increment or lightest setting. The kg figure in the quote is the page's own.
- Note line relied on: "Dimensions (L x W x H) 63.8" x 58" x 87" (162 cm x 147 cm x 221 cm)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Life Fitness Insignia Series Lateral Raise (`life-fitness-insignia-lateral-raise`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-lateral-raise
- Page title: Insignia Series Lateral Raise | Life Fitness
- Type: `lateral-raise-machine`; confidence medium: Life Fitness's own product page for exactly this model (SS-LR) lists the stacks in its spec table, but the model is sold with two stack options (standard and heavy) that change the spec. Which stack a given gym bought is not knowable from the model name; the standard one is recorded.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 170}` from: "Standard Weight Stack 170 lb (85 kg); Heavy Weight Stack 200 lb (100 kg)"
- Spec note: Also sold with a heavy weight stack: 200 lb. The page prints no plate increment or lightest setting. The kg figure in the quote is the page's own.
- Note line relied on: "Dimensions (L x W x H) 51.6" x 52.5" x 58.1" (131 cm x 133 cm x 148 cm)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Hammer Strength Hammer Strength Select Seated Leg Curl (`hammer-strength-select-seated-leg-curl`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/hammer-strength-select-seated-leg-curl
- Page title: Hammer Strength Select Seated Leg Curl | Hammer Strength
- Type: `seated-leg-curl-machine`; confidence high: The manufacturer's own product page for exactly this model (HS-SLC) lists the weight stack in its spec table. The lb and kg figures on the page are not exact conversions of each other; the lb figure is recorded as printed.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 295}` from: "Weight Stack(s) 295 lb (138 kg)"
- Spec note: The page prints one stack figure and no plate increment or lightest setting. It mentions a 'Drop down incremental weight system (standard on SE models)' without giving its size. The kg figure in the quote is the page's own.
- Note line relied on: "Size (L x W x H) 55" x 34" x 55" (metric cm: 140 x 86 x 140)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"
- Note line relied on: "Adjustable back and thigh pads for better alignment and stabilization, and adjustable start position provides five different starting points."

### Hammer Strength Hammer Strength Select Leg Extension (`hammer-strength-select-leg-extension`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/hammer-strength-select-leg-extension
- Page title: Select Leg Extension | Hammer Strength
- Type: `leg-extension-machine`; confidence high: The manufacturer's own product page for exactly this model (HS-LE) lists the weight stack in its spec table. The lb and kg figures on the page are not exact conversions of each other; the lb figure is recorded as printed.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 295}` from: "Weight Stack(s) 295 lb (138 kg)"
- Spec note: The page prints one stack figure and no plate increment or lightest setting. It mentions a 'Drop down incremental weight system (standard on SE models)' without giving its size. The kg figure in the quote is the page's own.
- Note line relied on: "Size (L x W x H) 47" x 41" x 64" (metric cm: 119 x 104 x 163)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Hammer Strength Hammer Strength Select Lat Pulldown (`hammer-strength-select-lat-pulldown`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/hammer-strength-select-lat-pulldown
- Page title: Select Lat Pulldown | Hammer Strength
- Type: `lat-pulldown-machine`; confidence high: The manufacturer's own product page for exactly this model (HS-PD) lists the weight stack in its spec table. The lb and kg figures on the page are not exact conversions of each other; the lb figure is recorded as printed.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 295}` from: "Weight Stack(s) 295 lb (138 kg)"
- Spec note: The page prints one stack figure and no plate increment or lightest setting. It mentions a 'Drop down incremental weight system (standard on SE models)' without giving its size. The kg figure in the quote is the page's own.
- Note line relied on: "Size (L x W x H) 54" x 33" x 89" (metric cm: 137 x 84 x 226)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Hammer Strength Hammer Strength Select Chest Press (`hammer-strength-select-chest-press`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/hammer-strength-select-chest-press
- Page title: Select Chest Press | Hammer Strength
- Type: `chest-press-machine`; confidence high: The manufacturer's own product page for exactly this model (HS-CP) lists the weight stack in its spec table. The lb and kg figures on the page are not exact conversions of each other; the lb figure is recorded as printed.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 295}` from: "Weight Stack(s) 295 lb (138 kg)"
- Spec note: The page prints one stack figure and no plate increment or lightest setting. It mentions a 'Drop down incremental weight system (standard on SE models)' without giving its size. The kg figure in the quote is the page's own.
- Note line relied on: "Size (L x W x H) 41" x 57" x 64" (metric cm: 104 x 145 x 163)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Hammer Strength Hammer Strength Select Seated Leg Press (`hammer-strength-select-seated-leg-press`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/hammer-strength-select-seated-leg-press
- Page title: Select Seated Leg Press | Hammer Strength
- Type: `leg-press-machine`; confidence high: The manufacturer's own product page for exactly this model (HS-SLP) lists the weight stack in its spec table. The lb and kg figures on the page are not exact conversions of each other; the lb figure is recorded as printed.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 390}` from: "Weight Stack(s) 390 lb (195 kg)"
- Spec note: The page prints one stack figure and no plate increment or lightest setting. It mentions a 'Drop down incremental weight system (standard on SE models)' without giving its size. The kg figure in the quote is the page's own.
- Note line relied on: "Size (L x W x H) 79" x 40" x 71" (metric cm: 201 x 102 x 180)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"

### Hammer Strength Hammer Strength Select Pectoral Fly (`hammer-strength-select-pectoral-fly`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/hammer-strength-select-pectoral-fly
- Page title: Hammer Strength Select Pectoral Fly | Hammer Strength
- Type: `pec-deck-machine`; confidence high: The manufacturer's own product page for exactly this model (HS-PEC) lists the weight stack in its spec table. The lb and kg figures on the page are not exact conversions of each other; the lb figure is recorded as printed.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 295}` from: "Weight Stack(s) 295 lb (138 kg)"
- Spec note: The page prints one stack figure and no plate increment or lightest setting. It mentions a 'Drop down incremental weight system (standard on SE models)' without giving its size. The kg figure in the quote is the page's own.
- Note line relied on: "Size (L x W x H) 49" x 56" x 71" (metric cm: 124 x 142 x 206)"
- Note line relied on: "Max User Weight 300 lb (136 kg)"
- Note line relied on: "The arms pivot to accommodate various users, the built-in foot bar enhances user stabilization, and the five-position adjustable start mechanism is for individual range-of-motion preferences."

### Hammer Strength Plate Loaded Iso-Lateral Bench Press (`hammer-strength-iso-lateral-bench-press`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-bench-press
- Page title: Plate Loaded Iso-Lateral Bench Press | Hammer Strength
- Type: `plate-loaded-chest-press`; confidence high: The manufacturer's own product page for exactly this model (IL-BP) prints the starting resistance and plate capacity in its spec table.
- loadSpec `{"unit": "lb", "kind": "plate_loaded", "baseWeight": 7}` from: "Starting Resistance (per arm) 7 lb (3.2 kg)"
- Spec note: The starting resistance is published PER ARM; it is recorded as printed, not doubled. Maximum load is published as a plate count, not a total, so no max is recorded (see notes).
- Note line relied on: "Max Load Capacity (per arm) 5 x 45 lb plates (5 x 20 kg plates)"
- Note line relied on: "Dimensions (L x W x H) 48 in x 67 in x 72 in (122 cm x 170 cm x 183 cm)"

### Hammer Strength Plate Loaded Iso-Lateral Incline Press (`hammer-strength-iso-lateral-incline-press`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-incline-press
- Page title: Plate Loaded Iso-Lateral Incline Press | Hammer Strength
- Type: `plate-loaded-incline-press`; confidence high: The manufacturer's own product page for exactly this model (IL-IP) prints the starting resistance and plate capacity in its spec table.
- loadSpec `{"unit": "lb", "kind": "plate_loaded", "baseWeight": 8}` from: "Starting Resistance (per arm) 8 lb (3.6 kg)"
- Spec note: The starting resistance is published PER ARM; it is recorded as printed, not doubled. Maximum load is published as a plate count, not a total, so no max is recorded (see notes).
- Note line relied on: "Max Load Capacity (per arm) 5 x 45 lb plates (5 x 20 kg plates)"
- Note line relied on: "Dimensions (L x W x H) 46 x 55 x 75 in (117 x 140 x 191 cm)"

### Hammer Strength Plate Loaded Iso-Lateral Shoulder Press (`hammer-strength-iso-lateral-shoulder-press`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-shoulder-press
- Page title: Iso-Lateral Shoulder Press | Hammer Strength
- Type: `plate-loaded-shoulder-press`; confidence high: The manufacturer's own product page for exactly this model (IL-SP) prints the starting resistance and plate capacity in its spec table.
- loadSpec `{"unit": "lb", "kind": "plate_loaded", "baseWeight": 10}` from: "Starting Resistance (per arm) 10 lb (4.5 kg)"
- Spec note: The starting resistance is published PER ARM; it is recorded as printed, not doubled. Maximum load is published as a plate count, not a total, so no max is recorded (see notes).
- Note line relied on: "Max Load Capacity (per arm) 4 x 45 lb plates (4 x 20 kg plates)"
- Note line relied on: "Dimensions (L x W x H) 52 x 60 x 73 in (132 x 152 x 185 cm)"

### Hammer Strength Plate Loaded Iso-Lateral Row (`hammer-strength-iso-lateral-row`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-row
- Page title: Plate Loaded Iso-Lateral Row | Hammer Strength
- Type: `plate-loaded-row`; confidence high: The manufacturer's own product page for exactly this model (IL-ROW) prints the starting resistance and plate capacity in its spec table.
- loadSpec `{"unit": "lb", "kind": "plate_loaded", "baseWeight": 12}` from: "Starting Resistance (per workarm) 12 lbs (5.4 kg)"
- Spec note: The starting resistance is published PER ARM; it is recorded as printed, not doubled. Maximum load is published as a plate count, not a total, so no max is recorded (see notes).
- Note line relied on: "Max Load Capacity (per workarm) 5 x 45 lb plates (5 x 20 kg plates)"
- Note line relied on: "Dimensions (L x W x H) 61 in x 50 in x 52 in (155 cm x 127 cm x 132 cm)"
- Note line relied on: "The chest pad also features a strategically elongated design to accommodate athletes of varying sizes."

### Hammer Strength Plate Loaded Iso-Lateral Front Lat Pulldown (`hammer-strength-iso-lateral-front-lat-pulldown`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-front-lat-pulldown
- Page title: Plate Loaded Iso-Lateral Front Lat Pulldown | Hammer Strength
- Type: `plate-loaded-pulldown`; confidence high: The manufacturer's own product page for exactly this model (IL-PD) prints the starting resistance and plate capacity in its spec table.
- loadSpec `{"unit": "lb", "kind": "plate_loaded", "baseWeight": 1}` from: "Starting Resistance (per arm) 1 lb (0.5 kg)"
- Spec note: The starting resistance is published PER ARM; it is recorded as printed, not doubled. Maximum load is published as a plate count, not a total, so no max is recorded (see notes).
- Note line relied on: "Max Load Capacity (per arm) 5 x 45 lb plates (5 x 20 kg plates)"
- Note line relied on: "Dimensions (L x W x H) 65 in x 49 in x 79 in (165 cm x 124 cm x 201 cm)"

### Hammer Strength Plate Loaded Linear Leg Press (`hammer-strength-linear-leg-press`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-linear-leg-press
- Page title: Plate Loaded Linear Leg Press | Hammer Strength
- Type: `leg-press-machine`; confidence high: The manufacturer's own product page for exactly this model (HSLLP) prints the starting resistance and plate capacity in its spec table.
- loadSpec `{"unit": "lb", "kind": "plate_loaded", "baseWeight": 118}` from: "Starting Resistance 118 lbs (53 kg)"
- Spec note: Starting resistance is published as a single figure. Maximum load is published as a plate count, not a total, so no max is recorded (see notes).
- Note line relied on: "Max Load Capacity (per horn) 10 x 45 lb plates (10 x 20 kg plates)"
- Note line relied on: "Dimensions (L x W x H) 95 in x 65 in x 57 in (241 cm x 165 cm x 145 cm)"
- Note line relied on: "Its 45-degree linear design keeps movement smooth and stable, ensuring athletes can push maximum weight with confidence."

### Hammer Strength Plate Loaded Hack Squat (`hammer-strength-hack-squat`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/hack-squat
- Page title: Plate Loaded Hack Squat | Hammer Strength
- Type: `hack-squat-machine`; confidence medium: Official product page for exactly this model (PL-HSQ2), but the spec label is ambiguous: The page labels the hack squat's starting resistance and capacity '(per arm)'; it does not say whether 125 lb is the whole carriage or one side.
- loadSpec `{"unit": "lb", "kind": "plate_loaded", "baseWeight": 125}` from: "Starting Resistance (per arm) 125 lb (57 kg)"
- Spec note: The starting resistance is published PER ARM; it is recorded as printed, not doubled. Maximum load is published as a plate count, not a total, so no max is recorded (see notes). The page labels the hack squat's starting resistance and capacity '(per arm)'; it does not say whether 125 lb is the whole carriage or one side.
- Note line relied on: "Max Load Capacity (per arm) 8 x 45 lb plates (8 x 20 kg plates)"
- Note line relied on: "Dimensions (L x W x H) 85 x 61 x 59 in (216 x 155 x 153 cm)"

### Life Fitness Adjustable Cable Crossover (`life-fitness-adjustable-cable-crossover`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/cable-machines-functional-trainers/adjustable-cable-crossover
- Page title: Adjustable Cable Crossover | Life Fitness
- Type: `cable-crossover`; confidence high: Life Fitness's own product page for exactly this model (LCM-CC) prints the per-stack weight, cable ratio and user effective resistance in its spec table.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 197.5}` from: "Weights Stacks (each) 197.5 lbs (92.5 kg)"
- Spec note: max is the published weight of EACH stack. The page separately publishes a 2:1 cable ratio and a user effective resistance (see notes); the page prints no plate increment.
- Built-in `pull-up-bar`: "with the Cable Crossover machine’s multi-grip pull-up handles. These handles provide various grip positions, from wide to neutral, supporting a range of upper body exercises."
- Note line relied on: "Cable Ratio 2:1"
- Note line relied on: "User Effective Resistance 98.75 lbs (46.25 kg)"
- Note line relied on: "Carriage Adjustments 7" to 76" above the floor"
- Note line relied on: "Dimensions (L x W x H) 150” x 28.5” x 94” (381 x 72 x 239 cm)"

### Life Fitness Dual Adjustable Pulley (`life-fitness-dual-adjustable-pulley`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/cable-machines-functional-trainers/life-fitness-dual-adjustable-pulley
- Page title: Life Fitness Dual Adjustable Pulley | Life Fitness
- Type: `cable-crossover`; confidence medium: Life Fitness's own product page for this model (CMDAP), but the stack figure does not say per stack or combined, and a separate 'Dual Adjustable Pulley 2:1' product exists that people may confuse with it.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 390}` from: "Weight Stack Weight in lbs 390"
- Spec note: The page prints "Weight Stack Weight in lbs 390" without saying whether that is each stack or both together, and states a 4:1 resistance level (see notes). No plate increment is printed.
- Note line relied on: "The Life Fitness Dual Adjustable Pulley has a weight stack that delivers a 4:1 resistance level to provide lower starting resistances for less experienced users."
- Note line relied on: "Dimensions (L x W x H) 44 in x 62 in x 95 in (112 cm x 158 cm x 242 cm)"

### Hammer Strength HS Dual Adjustable Pulley (`hammer-strength-dual-adjustable-pulley`)
- URL (curl raw text): https://www.lifefitness.com/en-us/catalog/strength-training/cable-machines-functional-trainers/hammer-strength-dual-adjustable-pulley
- Page title: Hammer Strength Dual Adjustable Pulley | Hammer Strength
- Type: `cable-crossover`; confidence medium: The manufacturer's own product page for this model (HDU-CCOR), but the stack figure does not say per stack or combined and the page is sparse.
- loadSpec `{"unit": "lb", "kind": "stack", "max": 400}` from: "Weight Stacks 400 lbs (181 kg)"
- Spec note: The page prints "Weight Stacks 400 lbs" without saying whether that is each stack or both together, and a ratio written as 1:4 (see notes). No plate increment is printed.
- Note line relied on: "Ratio 1:4"
- Note line relied on: "Width 42” or 72”"
- Note line relied on: "Dimensions (D x W x H) 61” x 51” x 96” (155 x 130 x 244 cm)"

## Fetched but left out (and why)

- **Insignia Series Row (SS-RW)** and **Hammer Strength Select Seated Row (HS-RW)**: stacks are published ("Standard Weight Stack 260 lb (130 kg)" / "Heavy Weight Stack 305 lb (152 kg)"; "Weight Stack(s) 295 lb (138 kg)") but neither page's text mentions a chest pad, so `row-machine-selectorized` (chest-supported) vs `seated-cable-row-machine` could not be confirmed from text. Logged in GAPS.
- **Insignia Series Leg Curl (SS-LC)**: "Standard Weight Stack 170 lb (85 kg)", "Heavy Weight Stack 200 lb (100 kg)". Page says "features a diverging hip and chest pad angle" but never says prone/lying; not mapped to `lying-leg-curl-machine`. Logged in GAPS.
- **Insignia Series Arc Leg Press (SS-LP)**: no stack weight printed; only "Product Weight 936 lb (424 cm) Weight based on product with C weight stack" (the "cm" is the page's typo). Logged in GAPS. Hammer Strength Select Seated Leg Press is the pin leg press entry instead.
- Not fetched at all (scope): Axiom Series, Hammer Strength MTS, Insignia Glute/Calf/Abdominal/Torso/Back Extension, other Select pieces, racks, benches, Smith machines, G-series home gyms.

## No canonical type (combo machines)

- **Insignia Series Pectoral Fly / Rear Deltoid (SS-FLY)**: one machine doing both `pec-deck-machine` and `rear-delt-fly-machine`. Published: "Standard Weight Stack 260 lb (130 kg)", "Heavy Weight Stack 305 lb (152 kg)". Not entered (combo). URL: https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-pectoral-fly-rear-deltoid
- **Insignia Series Hip Abductor / Adductor (SS-HAA)**: one machine doing both `hip-abduction-machine` and `hip-adduction-machine`. Published: "Standard Weight Stack 260 lb (118 kg)", "Heavy Weight Stack 305 lb (139 kg)". Not entered (combo). URL: https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-hip-abductor-adductor

## Taxonomy requests for the orchestrator

- **Dual-function selectorized machines** recur and are extremely common in commercial gyms: pec fly / rear delt (seen: Insignia SS-FLY, Hammer Strength Select Pectoral Fly/Rear Deltoid), hip abductor / adductor (Insignia SS-HAA). Suggest either combo ids (`pec-fly-rear-delt-machine`, "Pec fly / rear delt machine", machines; `hip-abduction-adduction-machine`, "Hip abduction / adduction machine", machines) or an agreed convention (main type + `builtIn` second type sharing the stack). The published stacks above are ready to use once decided.
- **Selectorized seated row without stated chest support**: `row-machine-selectorized` is named "chest-supported"; manufacturer pages often do not say. A convention is needed.

## Inconsistencies seen on the pages (not corrected)

- Same lb stack, different kg: most Insignia pages print "260 lb (130 kg)" / "305 lb (152 kg)"; Hip Abductor/Adductor prints "260 lb (118 kg)" / "305 lb (139 kg)".
- Hammer Strength Select Leg Extension prints "Machine Weight 570 lb (368 kg)" (not used).
- Hack Squat prints "Starting Resistance (per arm) 125 lb (57 kg)" and "Max Load Capacity (per arm) 8 x 45 lb plates": "per arm" on a hack squat is ambiguous -> confidence medium.
- Life Fitness Dual Adjustable Pulley prints "Weight Stack Weight in lbs 390" and Hammer Strength DAP "Weight Stacks 400 lbs (181 kg)" without saying per stack or combined -> confidence medium. Ratios quoted as written ("4:1 resistance level" vs "Ratio 1:4").

## Could not source

- Optima Series, Signature Series: not in the en-us catalog; `/selectorized/optima-series` and `/selectorized/signature-series` return 404. (Likely discontinued/renamed; no claim made.)
- Plate increments / lightest setting for any stack; Hammer Select "Drop down incremental weight system (standard on SE models)" is mentioned with no size.
- Attachments: no product page fetched lists manufacturer add-ons for a specific model, so every `attachments` array is empty.
