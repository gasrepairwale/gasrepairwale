/**
 * Service catalogue: the single source for every service page, price, card and booking option.
 *
 * Category (/services/<category>) → Service (/services/<category>/<service>) → Option (picked in "View details").
 *
 * How prices work (see PRICE_NOTES):
 *  - service: price includes labour.
 *  - visit:   inspection fee, adjusted in the repair bill.
 *  - parts:   price of the part or minor repair; labour is extra, capped at LABOUR_CAP per appliance.
 *  - quote:   priced after inspection (price is null).
 */
export type PriceKind = "service" | "visit" | "parts" | "quote"

export interface Option {
  id: string
  name: string
  /** Rupees. null = quoted after inspection. */
  price: number | null
  unit?: string
  note?: string
  /** Small extra such as a nut. Left out of the "Starts at" price. */
  addOn?: boolean
}

export interface OptionGroup {
  name: string
  /** one = radio, many = add with quantity */
  pick: "one" | "many"
  options: Option[]
}

export interface Faq {
  q: string
  a: string
}

export interface Service {
  id: string
  category: string
  name: string
  kind: PriceKind
  time: string
  image: string
  popular?: boolean
  points: string[]
  about: string
  included: string[]
  excluded: string[]
  groups: OptionGroup[]
  faqs: Faq[]
}

export interface Category {
  slug: string
  name: string
  short: string
  image: string
  intro: string
  description: string
}

export const INSPECTION_FEE = 149
export const LABOUR_CAP = 299
/** Usual time to reach a customer once the booking is confirmed. Same for every area. */
export const ARRIVAL = "within an hour"
/** Applies to every service, new pipelines included. */
export const WARRANTY_MONTHS = 2

export const PRICE_NOTES: Record<PriceKind, string> = {
  service: "Labour included. Spare parts, if needed, are extra and quoted first.",
  visit: `₹${INSPECTION_FEE} is the visit fee. It is adjusted in your bill if you go ahead with the repair.`,
  parts: `Prices are for the part or minor repair. Labour is extra, up to ₹${LABOUR_CAP} per appliance.`,
  quote: `Price depends on the job. You get a written quote after a ₹${INSPECTION_FEE} visit, adjusted in the bill.`,
}

/**
 * Category slugs to switch off. They vanish from every page, menu, price list and the sitemap.
 * Add a temporary redirect for the slug in next.config.mjs so old links keep working.
 */
const HIDDEN_CATEGORIES: string[] = []

const ALL_CATEGORIES: Category[] = [
  {
    slug: "gas-stove-repair",
    name: "Gas stove repair",
    short: "Stove repair",
    image: "gas-stove-check-up",
    intro: "Low flame, stiff knob, gas smell or a worn burner. Pick the problem or the part and see its price before you book.",
    description: "Gas stove repair at home: ₹149 check-up, brass burners from ₹349, valves, knobs and nozzles at listed prices. Book in Pune, Mumbai or Hyderabad.",
  },
  {
    slug: "gas-hob-repair",
    name: "Hob and cooktop repair",
    short: "Hob repair",
    image: "hob-check-up",
    intro: "Built-in hob not sparking, clicking non-stop or burning low? We repair ignition, valves, burners and pipes at your kitchen counter.",
    description: "Built-in hob repair at home: ₹149 check-up, auto-ignition parts from ₹139, hob valves and burners at listed prices. Pune, Mumbai and Hyderabad.",
  },
  {
    slug: "burner-descaling",
    name: "Gas stove and hob cleaning",
    short: "Stove cleaning",
    image: "gas-stove-cleaning",
    intro: "We open the stove or hob, clean the burners, nozzles and inner parts, and check the flame before we leave.",
    description: "Gas stove cleaning for ₹599 and hob cleaning for ₹799 at home, labour included. Burners, nozzles and inner parts cleaned, then the flame is checked.",
  },
  {
    slug: "gas-pipeline-installation",
    name: "Gas pipeline repair and installation",
    short: "Gas pipeline",
    image: "copper-gas-pipeline",
    intro: "Leaking joint, bent copper pipe, stuck valve or low pressure? We find the fault, repair the line and pressure test it. New lines and LPG to PNG conversion too.",
    description: "Gas pipeline repair at home: leaking joints, damaged copper pipe and valves. ₹149 visit, adjusted in the bill. New copper lines and LPG to PNG conversion.",
  },
  {
    slug: "emergency-gas-repair",
    name: "Gas leak check and repair",
    short: "Gas leak",
    image: "gas-leak-check",
    intro: "If you smell gas now, do not fill a form. Close the cylinder valve, open the windows and call us.",
    description: "Gas leak check at home for stoves, hobs, regulators and pipes. Close the valve, open windows and call. ₹149 visit, adjusted in the repair bill.",
  },
  {
    slug: "commercial-bhatti",
    name: "Commercial kitchen and bhatti repair",
    short: "Commercial kitchen",
    image: "commercial-maintenance",
    intro: "Bhatti, Chinese range and multi-burner repair for restaurants, cloud kitchens, canteens and hostels.",
    description: "Commercial gas stove, bhatti and Chinese range repair for restaurants and canteens. Inspection first, written quote, work planned around your hours.",
  },
  {
    slug: "kitchen-appliance-repair", name: "Chimney, geyser and appliance repair", short: "Chimney and geyser", image: "chimney-repair",
    intro: "Chimney not pulling smoke, gas geyser not lighting or oven not heating? We also fit new stove glass and repair pressure cookers. Pick the problem and book a visit.",
    description: "Chimney, gas geyser, cooking range, glass top and pressure cooker repair at home in Pune, Mumbai and Hyderabad. ₹149 visit, adjusted in the bill.",
  },
]

const o = (id: string, name: string, price: number | null, extra: Partial<Option> = {}): Option => ({ id, name, price, ...extra })

const PROBLEMS = [
  o("low-flame", "Low flame", 149),
  o("no-flame", "No flame", 149),
  o("knob-issue", "Knob stiff or loose", 149),
  o("gas-smell", "Gas smell", 149, { note: "Smell it now? Close the valve and call us instead." }),
  o("physical-damage", "Broken or damaged part", 149),
  o("not-sure", "Not sure of the problem", 149),
]

const VISIT_INCLUDED = ["Full check of burners, valves, knobs and pipe", "Soap-solution or detector leak check", "A clear repair quote before any work starts"]
const PART_INCLUDED = ["The new part you select", "Flame and leak check after fitting"]
const LABOUR_EXTRA = `Labour, up to ₹${LABOUR_CAP} per appliance`

const ALL_SERVICES: Service[] = [
  /* ---------- Gas stove repair ---------- */
  {
    id: "gas-stove-check-up", category: "gas-stove-repair", name: "Gas stove check-up", kind: "visit", time: "45 mins", image: "gas-stove-check-up", popular: true,
    points: ["For low flame, no flame, knob, pipe and smell problems", "Repair starts only after you approve the quote", "Visit fee adjusted in the repair bill"],
    about: "Choose this when the stove has a problem but you do not know which part has failed. The technician opens the stove, checks the burners, jets, valves and pipe, and tells you what is wrong. You then get a quote from the same price list you see on this site. If you approve it, the ₹149 visit fee is adjusted in the bill. If you decide not to repair, you pay only the visit fee.",
    included: VISIT_INCLUDED, excluded: ["Spare parts and repair labour", "Full stove servicing"],
    groups: [{ name: "What is the problem?", pick: "one", options: PROBLEMS }],
    faqs: [
      { q: "Do I pay ₹149 on top of the repair?", a: "No. The ₹149 visit fee is adjusted in your final bill when you go ahead with the repair." },
      { q: "Can the stove be repaired in one visit?", a: "Most burner, jet, knob and pipe problems can be fixed in the same visit. If a part for your model is not in stock, the technician tells you when it will be available." },
    ],
  },
  {
    id: "stove-minor-repair", category: "gas-stove-repair", name: "Gas stove minor repair", kind: "parts", time: "30 mins", image: "stove-minor-repair", popular: true,
    points: ["Blocked burner, loose knob, pipe or ignition wire", "No new part needed for most of these jobs", "Flame checked on every burner"],
    about: "Many stove problems only need an adjustment. A burner with some holes blocked gives a broken flame. A jet clogged with boiled-over milk gives a low flame. A knob that slips usually needs refitting. Pick the job here if you already know the problem. If you are unsure, book a check-up first.",
    included: ["Adjustment or unblocking of the selected part", "Flame check on every burner"], excluded: [LABOUR_EXTRA, "New spare parts"],
    groups: [{ name: "Select repair", pick: "many", options: [o("knob-adjustment", "Knob adjustment", 309), o("pipe-adjustment", "Pipe adjustment", 309), o("wire-adjustment", "Ignition wire adjustment", 309), o("burner-block", "Blocked burner clearing", 309), o("jet-repair", "Jet unblocking and repair", 399)] }],
    faqs: [
      { q: "Why is only one burner burning low?", a: "The jet or burner holes of that burner are usually blocked. If all burners are low, the cause is more often the regulator, pipe or cylinder." },
      { q: "Is it safe to clean the jet with a pin?", a: "Do not try it at home. A pin of the wrong size widens the jet hole, which makes the flame yellow and uses more gas. The technician uses one that fits the jet." },
    ],
  },
  {
    id: "stove-burner-replacement", category: "gas-stove-repair", name: "Brass burner replacement", kind: "parts", time: "20 mins", image: "stove-burner-replacement", popular: true,
    points: ["Small, medium, large and jumbo sizes", "Brass burner heads matched to your stove", "Price shown is per burner"],
    about: "Replace a burner head when it is cracked, bent or so worn that the flame lifts or burns unevenly even after cleaning. Size is measured across the burner head, so keep a ruler handy if you want to select it yourself. If you are not sure, choose the nearest size and the technician will confirm it before fitting.",
    included: PART_INCLUDED, excluded: [LABOUR_EXTRA, "Mixing tube or jet, if those are also worn"],
    groups: [{ name: "Select burner size", pick: "many", options: [o("small", "Small burner", 349, { unit: "per burner", note: "Below 67 mm" }), o("medium", "Medium burner", 449, { unit: "per burner", note: "Below 78 mm" }), o("large", "Large burner", 549, { unit: "per burner", note: "Below 84 mm" }), o("jumbo", "Jumbo burner", 699, { unit: "per burner", note: "Below 92 mm" })] }],
    faqs: [
      { q: "How do I know the burner needs replacing?", a: "If the flame stays uneven or yellow after a proper clean, or you can see cracks or a warped rim, the burner head is worn out." },
      { q: "Will the burner fit my brand?", a: "Most Indian stoves use common sizes. The technician checks the fit before you pay for the part." },
    ],
  },
  {
    id: "stove-gas-valve-replacement", category: "gas-stove-repair", name: "Stove gas valve replacement", kind: "parts", time: "40 mins", image: "stove-gas-valve-replacement",
    points: ["For stiff knobs and smell near the knob", "Brass, cast iron, aluminium and auto-ignition types", "Leak check after fitting"],
    about: "The valve sits behind each knob and controls the gas. When its grease dries out the knob turns hard, and when it wears out gas can escape near the knob. Greasing helps in early stages. A valve that still leaks or jams must be replaced. Turn off the cylinder until the technician has checked it.",
    included: PART_INCLUDED, excluded: [LABOUR_EXTRA, "New knobs"],
    groups: [{ name: "Select valve type", pick: "many", options: [o("brass-cast-iron", "Brass or cast iron valve", 449, { unit: "per valve" }), o("aluminium", "Aluminium valve", 709, { unit: "per valve" }), o("auto-ignition", "Auto-ignition valve", 829, { unit: "per valve" })] }],
    faqs: [
      { q: "My knob is very hard to turn. Do I need a new valve?", a: "Not always. The technician tries cleaning and greasing first. Replacement is needed only if it stays jammed or leaks." },
      { q: "Can I keep using the stove if I smell gas near a knob?", a: "No. Close the cylinder or main valve, open the windows and call us." },
    ],
  },
  {
    id: "stove-mixing-tube", category: "gas-stove-repair", name: "Mixing tube replacement", kind: "parts", time: "30 mins", image: "stove-mixing-tube",
    points: ["For yellow flame that returns after cleaning", "Small, large, jumbo and auto-ignition tubes", "Fresh nut available if the thread is worn"],
    about: "The mixing tube blends gas with air below the burner. A rusted or blocked tube lets in too little air, so the flame turns yellow and blackens your vessels. If cleaning the burner has not helped, the tube is the next part to check.",
    included: PART_INCLUDED, excluded: [LABOUR_EXTRA, "Burner head"],
    groups: [{ name: "Select tube", pick: "many", options: [o("small", "Small mixing tube", 249, { note: "Below 78 mm" }), o("large-jumbo", "Large or jumbo mixing tube", 449, { note: "Below 92 mm" }), o("auto-ignition", "Auto-ignition mixing tube", 449), o("nut", "Mixing tube nut", 189, { addOn: true })] }],
    faqs: [{ q: "Why do my vessels turn black?", a: "Black soot comes from a yellow flame, which means the gas is not getting enough air. The usual causes are a dirty burner, a blocked mixing tube or a wrong jet." }],
  },
  {
    id: "stove-nozzle-and-jet", category: "gas-stove-repair", name: "L nozzle replacement", kind: "parts", time: "20 mins", image: "stove-nozzle-and-jet",
    points: ["For a gas pipe that slips off the stove inlet", "L nozzle in brass or cast iron", "Joint leak checked after fitting"],
    about: "The L nozzle is the bent inlet where the gas pipe joins the stove. Replace it if the pipe slips off easily, the end is worn or gas leaks at that joint. The technician fits the new nozzle, puts the pipe back, tightens the clamp and checks the joint for leaks.",
    included: PART_INCLUDED, excluded: [LABOUR_EXTRA, "Gas pipe"],
    groups: [{ name: "Select part", pick: "many", options: [o("cast-iron-l-nozzle", "Cast iron L nozzle", 349), o("brass-l-nozzle", "Brass L nozzle", 549)] }],
    faqs: [{ q: "Brass or cast iron, which nozzle should I take?", a: "Match the one already on your stove if you are not sure. The technician shows you the old nozzle and confirms the fit before changing it." }],
  },
  {
    id: "stove-knob-replacement", category: "gas-stove-repair", name: "Stove and hob knob replacement", kind: "parts", time: "15 mins", image: "stove-knob-replacement", popular: true,
    points: ["Plastic and metal knobs", "For melted, cracked or slipping knobs", "Works for stoves and many hobs"],
    about: "Knobs crack or melt from heat and start slipping on the valve pin, which makes it hard to tell if the gas is fully off. A new knob is a small, quick fix. Select the number of knobs you need. If the pin itself is worn, the technician will show you before suggesting a valve.",
    included: PART_INCLUDED, excluded: [LABOUR_EXTRA, "Gas valve"],
    groups: [{ name: "Select knob", pick: "many", options: [o("plastic", "Plastic knob", 39, { unit: "per knob" }), o("metal", "Metal knob", 109, { unit: "per knob" }), o("dial", "Knob dial", 25, { unit: "per dial", addOn: true })] }],
    faqs: [{ q: "Can I change just one knob?", a: "Yes. If you want all knobs to match, select the full set." }],
  },
  {
    id: "stove-stand-tray-legs", category: "gas-stove-repair", name: "Pan stand, tray and leg replacement", kind: "parts", time: "15 mins", image: "stove-stand-tray-legs",
    points: ["Pan support stands and drip trays", "Rubber or metal leg sets", "Stops the stove from shaking"],
    about: "A bent pan stand lets a heavy cooker tilt, and worn rubber legs let the stove slide on granite. Both are safety problems that are cheap to fix. Select what you need and share your stove brand in the notes so the technician can bring the right size.",
    included: ["The new part you select", "Levelling the stove on the counter"], excluded: [LABOUR_EXTRA],
    groups: [{ name: "Select part", pick: "many", options: [o("pan-stand", "Pan support stand", 159, { unit: "per stand" }), o("deep-tray", "Deep tray plate", 109, { unit: "per plate" }), o("rubber-legs", "Rubber leg set", 69), o("metal-legs", "Metal leg set", 109)] }],
    faqs: [{ q: "Will the stand match my stove?", a: "Common sizes fit most stoves. Mention the brand or send a photo on WhatsApp so we can check first." }],
  },

  /* ---------- Hob repair ---------- */
  {
    id: "hob-check-up", category: "gas-hob-repair", name: "Hob check-up", kind: "visit", time: "45 mins", image: "hob-check-up", popular: true,
    points: ["For no spark, low flame, knob and smell problems", "Glass top opened carefully at your counter", "Visit fee adjusted in the repair bill"],
    about: "Built-in hobs hide their parts under a glass top, so the fault is hard to spot from outside. The technician lifts the glass, checks ignition, valves, burners and pipes, and shows you the faulty part. You get a quote from our listed prices and decide whether to go ahead.",
    included: VISIT_INCLUDED, excluded: ["Spare parts and repair labour", "Replacement glass top"],
    groups: [{ name: "What is the problem?", pick: "one", options: PROBLEMS }],
    faqs: [
      { q: "Which hob brands do you repair?", a: "We work on most Indian and imported hobs. Share the brand and model while booking so the technician can check parts before coming." },
      { q: "Will you take my hob away?", a: "We try to repair it at home. If a workshop repair is needed, you are told the reason and cost first." },
    ],
  },
  {
    id: "hob-auto-ignition-repair", category: "gas-hob-repair", name: "Hob auto-ignition repair", kind: "parts", time: "40 mins", image: "hob-auto-ignition-repair", popular: true,
    points: ["For no spark or non-stop clicking", "Battery, wire, microswitch and generator", "Every burner tested after the repair"],
    about: "If the hob does not spark, start with the battery. It is the cheapest fix and often the right one. Clicking that does not stop usually points to moisture or a stuck microswitch. When only one burner fails to spark, its wire is the likely fault. If no burner sparks with a new battery, the generator needs checking.",
    included: PART_INCLUDED, excluded: [LABOUR_EXTRA],
    groups: [{ name: "Select part", pick: "many", options: [o("battery", "Battery 1.5 V", 199), o("battery-box", "Battery box", 189), o("ignition-wire", "Auto-ignition wire", 139, { unit: "per wire" }), o("universal-wire", "Universal ignition wire", 189, { unit: "per wire" }), o("microswitch", "Microswitch", 139, { unit: "per switch" }), o("microswitch-set", "Microswitch set", 949), o("generator", "Spark generator", 849)] }],
    faqs: [
      { q: "Why does my hob keep clicking after it is lit?", a: "Water or grease near the switch is the most common reason. Dry the area first. If it continues, the microswitch may be stuck." },
      { q: "Can I light the hob with a lighter until it is fixed?", a: "On most hobs, yes, if there is no gas smell. Hold the lighter at the burner first, then turn the knob." },
    ],
  },
  {
    id: "hob-jet-and-minor-repair", category: "gas-hob-repair", name: "Hob jet and minor repair", kind: "parts", time: "30 mins", image: "hob-jet-and-minor-repair",
    points: ["For low or uneven flame", "Blocked jet opened and cleaned", "Flame checked at low and high"],
    about: "A hob burner with a weak flame often has a blocked jet. Food and water fall through the burner opening and settle there. The technician removes the burner, clears the jet and checks the flame at low and high settings.",
    included: ["Jet unblocking and cleaning", "Flame check at low and high"], excluded: [LABOUR_EXTRA, "New spare parts"],
    groups: [{ name: "Select repair", pick: "many", options: [o("minor-repair", "Jet unblocking and minor repair", 409)] }],
    faqs: [{ q: "How can I stop the jet from blocking again?", a: "Wipe spills once the burner cools, and keep the burner cap on when you wash the glass so water does not run inside." }],
  },
  {
    id: "hob-gas-valve-replacement", category: "gas-hob-repair", name: "Hob gas valve replacement", kind: "parts", time: "1 hr", image: "hob-gas-valve-replacement",
    points: ["For a flame that will not go to simmer", "Common and dual-output valves", "Leak check after fitting"],
    about: "A worn hob valve can jam, leak near the knob or stop holding a low flame. Most burners use a common valve. Large burners with an inner and outer ring use a dual-output valve, which costs more. The technician confirms the type after opening the hob.",
    included: PART_INCLUDED, excluded: [LABOUR_EXTRA, "Knobs"],
    groups: [{ name: "Select valve", pick: "many", options: [o("common", "Common hob valve", 1449, { unit: "per valve" }), o("dual-output", "Dual-output hob valve", 2989, { unit: "per valve", note: "For burners with two flame rings" })] }],
    faqs: [{ q: "The flame goes out when I release the knob. Is it the valve?", a: "On hobs with flame-failure safety, a dirty or faulty sensor is more likely. Book a hob check-up so the cause is confirmed before you buy a valve." }],
  },
  {
    id: "hob-burner-replacement", category: "gas-hob-repair", name: "Hob burner replacement", kind: "parts", time: "30 mins", image: "hob-burner-replacement",
    points: ["Indian and Italian type burners", "Small, medium, mini triple-ring and triple-ring", "Fit confirmed before you pay"],
    about: "Hob burners come in two families, Indian and Italian, and they do not fit each other. Choose the type if you know it from your hob manual. If not, send us a photo on WhatsApp. A burner is expensive, so we suggest a check-up first when the flame problem may be only dirt.",
    included: PART_INCLUDED, excluded: [LABOUR_EXTRA, "Ring caps"],
    groups: [
      { name: "Indian type", pick: "many", options: [o("indian-small", "Small burner, Indian", 1349), o("indian-medium", "Medium burner, Indian", 2269), o("indian-mtr", "Mini triple-ring burner, Indian", 2269), o("indian-tr", "Triple-ring burner, Indian", 3339)] },
      { name: "Italian type", pick: "many", options: [o("italian-small", "Small burner, Italian", 1429), o("italian-medium", "Medium burner, Italian", 2149), o("italian-mtr", "Mini triple-ring burner, Italian", 2269), o("italian-tr", "Triple-ring burner, Italian", 2269)] },
    ],
    faqs: [{ q: "What is a triple-ring burner?", a: "It is the large burner with inner and outer flame rings, used for a kadai or big vessel. The mini version is slightly smaller." }],
  },
  {
    id: "hob-burner-ring-cap", category: "gas-hob-repair", name: "Hob burner ring cap", kind: "parts", time: "15 mins", image: "hob-burner-ring-cap",
    points: ["Replace the cap without changing the full burner", "Indian and Italian types", "For chipped, warped or missing caps"],
    about: "The ring cap sits on top of the burner and shapes the flame. A chipped or warped cap sends the flame to one side. If the burner body is fine, changing only the cap can be enough.",
    included: PART_INCLUDED, excluded: [LABOUR_EXTRA, "Burner body"],
    groups: [
      { name: "Indian type", pick: "many", options: [o("indian-small", "Small ring cap, Indian", 829), o("indian-medium", "Medium ring cap, Indian", 1669), o("indian-mtr", "Mini triple-ring cap, Indian", 1789), o("indian-tr", "Triple-ring cap, Indian", 2869)] },
      { name: "Italian type", pick: "many", options: [o("italian-small", "Small ring cap, Italian", 1669), o("italian-medium", "Medium ring cap, Italian", 2149), o("italian-mtr", "Mini triple-ring cap, Italian", 2269), o("italian-tr", "Triple-ring cap, Italian", 2869)] },
    ],
    faqs: [{ q: "Should I change the cap or the full burner?", a: "Compare both prices for your size. If the burner body is also worn, the full burner is the better buy." }],
  },
  {
    id: "hob-pipe-and-tube-replacement", category: "gas-hob-repair", name: "Hob inner pipe and mixing tube", kind: "parts", time: "1 hr", image: "hob-pipe-and-tube-replacement",
    points: ["Main pipe, bundy tube and L nozzle", "Mixing tubes for every burner size", "Joints checked for leaks"],
    about: "Under the glass, a main pipe carries gas to each valve and thin bundy tubes carry it on to the burners. Rust or a bent tube can cause a leak or a weak flame. This repair needs the hob opened fully, so allow about an hour.",
    included: PART_INCLUDED, excluded: [LABOUR_EXTRA, "Gas pipe outside the hob"],
    groups: [
      { name: "Pipes", pick: "many", options: [o("bundy-tube", "Bundy tube pipe", 279), o("main-pipe", "Main distribution pipe", 829), o("l-nozzle", "L nozzle", 349), o("deep-tray", "Deep tray plate", 189)] },
      { name: "Mixing tubes", pick: "many", options: [o("tube-small", "Small mixing tube", 189), o("tube-medium", "Medium mixing tube", 279), o("tube-mtr", "Mini triple-ring mixing tube", 279), o("tube-tr", "Triple-ring mixing tube", 279)] },
    ],
    faqs: [{ q: "I smell gas from under the hob. What should I do?", a: "Close the cylinder or main valve, do not switch any light on or off, open the windows and call us." }],
  },
  {
    id: "hob-installation", category: "gas-hob-repair", name: "Hob and gas stove installation", kind: "service", time: "1 hr", image: "hob-installation",
    points: ["Built-in hob or counter-top gas stove", "Gas connection and leak check", "Short demo of every burner"],
    about: "For a new gas stove, or a new hob that goes into a counter with the cut-out already made. The technician sets it in place, connects the gas pipe, checks each joint for leaks and shows you how the burners and ignition work. Keep the manual ready, as each brand has its own clearance rules.",
    included: ["Placing and fixing the hob or stove", "Gas connection", "Leak check and demo"], excluded: ["Cutting or resizing granite", "New gas pipe or pipeline changes"],
    groups: [{ name: "Select", pick: "one", options: [o("installation-demo", "Hob installation and demo", 479), o("stove-installation", "Gas stove installation", 529)] }],
    faqs: [{ q: "Do you cut the granite?", a: "No. Please get the cut-out made by a granite worker using the size in your hob manual." }],
  },

  /* ---------- Cleaning ---------- */
  {
    id: "gas-stove-cleaning", category: "burner-descaling", name: "Gas stove cleaning", kind: "service", time: "1 hr", image: "gas-stove-cleaning", popular: true,
    points: ["Burners, nozzles and inner parts cleaned", "Leak and flame check included", "Kitchen counter cleaned after the work"],
    about: "Grease and food collect inside burners where a cloth cannot reach. The technician turns off the gas, takes the stove apart, cleans the burners, nozzles and trays, then puts it back and checks each flame. It suits stoves that burn unevenly or have not been serviced for six months or more. Cleaning does not fix a worn part, so you are told if something needs replacing.",
    included: ["Inspection before cleaning", "Cleaning of burners, nozzles and trays", "Flame and leak check", "Clean-up after work"], excluded: ["Spare parts", "Rust or burn marks that are permanent"],
    groups: [{ name: "Select", pick: "one", options: [o("stove-cleaning", "Gas stove cleaning", 599)] }],
    faqs: [
      { q: "How often should a stove be serviced?", a: "Once or twice a year is enough for most homes. Do it sooner if the flame turns yellow or uneven." },
      { q: "Will cleaning fix a low flame?", a: "It does when the cause is dirt. If a jet or valve is damaged, the technician shows you and quotes the part." },
    ],
  },
  {
    id: "hob-cleaning", category: "burner-descaling", name: "Hob cleaning", kind: "service", time: "1 hr 15 mins", image: "hob-cleaning", popular: true,
    points: ["Glass, burners and inner parts cleaned", "For 2, 3, 4 and 5 burner hobs", "Ignition checked on every burner"],
    about: "Spills on a hob run under the burner caps and dry on the jets and ignition pins. The technician opens the hob, cleans the burners and inner parts, dries the ignition points and tests every burner. Wet ignition is a common cause of clicking, so parts are dried before the hob is closed.",
    included: ["Inspection before cleaning", "Cleaning of burners, nozzles and glass", "Ignition, flame and leak check", "Clean-up after work"], excluded: ["Spare parts", "Scratches on glass"],
    groups: [{ name: "Select", pick: "one", options: [o("hob-cleaning", "Hob cleaning", 799)] }],
    faqs: [{ q: "What if the hob glass already has a crack?", a: "The technician shows you any crack before work starts. The hob is cleaned only when it is cool." }],
  },

  /* ---------- Pipe and pipeline ---------- */
  {
    id: "gas-pipeline-repair", category: "gas-pipeline-installation", name: "Gas pipeline repair", kind: "visit", time: "1 to 2 hrs", image: "gas-pipeline-repair", popular: true,
    points: ["Leaking joints, damaged pipe and stuck valves", "Copper lines inside your home", "Pressure tested after the repair"],
    about: "A fixed gas line can leak at a joint, bend when furniture hits it, corrode near a sink or get pierced by a wall drill. The technician closes the supply, tests each joint to find the exact spot and shows it to you. You then get a price for the repair, which may be a new joint, a new valve or a short piece of pipe. The line is pressure tested before gas is turned back on. If you smell gas now, close the main valve and call us instead of booking online.",
    included: ["Leak test on every joint of the line", "Finding and showing the exact fault", "Repair quote before any work starts"], excluded: ["Repair labour, pipe, joints and valves, quoted after the check", "Tile, plaster and paint repair", "Building line or meter, which your gas company must handle"],
    groups: [{ name: "What is wrong with the line?", pick: "one", options: [o("joint-leak", "Leak at a joint or bend", 149), o("damaged-pipe", "Bent, cut or drilled pipe", 149), o("valve", "Valve leaking or stuck", 149), o("low-pressure", "Low gas pressure on all burners", 149), o("corrosion", "Rust or green marks on the pipe", 149), o("not-sure", "Not sure", 149)] }],
    faqs: [
      { q: "How much does gas pipeline repair cost?", a: "The visit is ₹149 and is adjusted in your bill. The repair price depends on the joint, valve or pipe length needed. You see it before work starts." },
      { q: "Can a leaking copper pipe be repaired, or must it be replaced?", a: "A leak at one joint is usually repaired there. If the pipe is corroded or damaged in several places, replacing that section is safer." },
      { q: "Do you break the wall to find a leak?", a: "Not to find it. Joints are tested first and the line is pressure tested to narrow down the section. If a hidden part must be opened, you decide after seeing the quote." },
    ],
  },
  {
    id: "gas-pipe-replacement", category: "gas-pipeline-installation", name: "Gas pipe replacement", kind: "parts", time: "20 mins", image: "gas-pipe-replacement", popular: true,
    points: ["ISI or ISO certified stove pipe, or 1.5 m flexible pipe", "Both ends clamped and leak checked", "Change it if you see cracks or stiffness"],
    about: "The rubber pipe between the regulator and stove hardens with heat and age. Check the date printed on it and look for cracks near both ends. Replace it if it is damaged or past its date. The technician fits the new pipe, tightens both clamps and checks the joints.",
    included: ["The new pipe", "Clamps at both ends", "Leak check"], excluded: [LABOUR_EXTRA, "New regulator"],
    groups: [{ name: "Select pipe", pick: "many", options: [o("iso-pipe", "ISI or ISO certified gas stove pipe", 449), o("flexible-pipe", "Flexible gas pipe, 1.5 m", 399)] }],
    faqs: [{ q: "When should I change the gas pipe?", a: "Follow the expiry date printed on the pipe. Change it earlier if it feels hard, looks cracked or has been bitten by rodents." }],
  },
  {
    id: "lpg-to-png-conversion", category: "gas-pipeline-installation", name: "LPG to PNG conversion", kind: "parts", time: "45 mins", image: "lpg-to-png-conversion", popular: true,
    points: ["Jets changed to suit piped gas", "Priced per burner", "Flame set on every burner"],
    about: "Piped natural gas runs at a lower pressure than a cylinder, so a stove set for LPG gives a weak flame on PNG. The technician changes the jets, sets the flame and checks for leaks. Your PNG connection must already be active. Work on the meter or the supply line belongs to your gas company.",
    included: ["Jet change on the selected burners", "Flame setting and leak check"], excluded: [LABOUR_EXTRA, "PNG meter or supply line work"],
    groups: [{ name: "How many burners?", pick: "many", options: [o("per-burner", "LPG to PNG conversion with jet change", 449, { unit: "per burner" })] }],
    faqs: [
      { q: "Can I use my old stove with PNG?", a: "Usually yes, after the jets are changed. A few older models are not suitable, and the technician will tell you." },
      { q: "Can you change it back to LPG?", a: "Yes. The same job is done with LPG jets." },
    ],
  },
  {
    id: "copper-gas-pipeline", category: "gas-pipeline-installation", name: "Copper gas pipeline installation", kind: "quote", time: "Half day to 1 day", image: "copper-gas-pipeline", popular: true,
    points: ["From balcony or utility area to the kitchen", "Shut-off valves where you can reach them", "Written quote after measuring"],
    about: "A copper line lets you keep the cylinder outside the kitchen. The cost depends on pipe length, number of bends, wall drilling and valves, so we measure first and give a written quote. The line is pressure tested before use, and you are shown where to close the gas.",
    included: ["Site measurement and route planning", "Pipe laying, clamps and valves as quoted", "Pressure test before handover"], excluded: ["Civil, tile or paint repair", "Gas company approvals"],
    groups: [{ name: "What do you need?", pick: "one", options: [o("new-line", "New copper line", null), o("extension", "Extend an existing line", null), o("shifting", "Shift the line for renovation", null)] }],
    faqs: [
      { q: "Why is there no fixed price?", a: "Pipe length and wall work differ in every home. You get an itemised quote before any work starts." },
      { q: "What warranty do I get?", a: `New installations carry a ${WARRANTY_MONTHS}-month warranty, as stated in our terms of service.` },
    ],
  },
  {
    id: "gas-safety-inspection", category: "gas-pipeline-installation", name: "Gas safety inspection", kind: "visit", time: "45 mins", image: "gas-safety-inspection",
    points: ["Stove, pipe, regulator and joints checked", "Good before moving in or after renovation", "Problems explained with a quote"],
    about: "A planned check of the full gas path in your kitchen, from the cylinder or meter outlet to each burner. It is useful when you move into a rented flat, finish a renovation or have old pipes. The technician checks joints for leaks, looks at pipe age and valve condition, and tells you what needs attention first.",
    included: ["Leak check on all joints", "Pipe, regulator and valve condition check", "Clear list of what to fix"], excluded: ["Repairs and spare parts", "Government or gas company certificates"],
    groups: [{ name: "Select", pick: "one", options: [o("home", "Home kitchen inspection", 149)] }],
    faqs: [{ q: "How often should I get this done?", a: "Once a year is a sensible habit, and any time you shift home or change kitchen cabinets." }],
  },

  /* ---------- Gas leak ---------- */
  {
    id: "gas-leak-check", category: "emergency-gas-repair", name: "Gas leak check", kind: "visit", time: "45 mins", image: "gas-leak-check", popular: true,
    points: ["Stove, hob, pipe, regulator and joints", "Smell gas now? Call, do not book online", "Leak shown to you before repair"],
    about: "Use this for a faint or on-and-off smell when the gas is already closed. The technician tests every joint from the cylinder or meter to the burner, finds the source and shows it to you. Most leaks come from an old pipe, a loose clamp, a worn valve or the regulator washer. If the smell is strong right now, call us instead of filling the form.",
    included: ["Leak check from supply to burner", "Making the connection safe", "Repair quote before work"], excluded: ["Spare parts and repair labour", "Leaks before your gas meter, which your gas company must handle"],
    groups: [{ name: "Where is the smell?", pick: "one", options: [o("stove", "Near the gas stove", 149), o("hob", "Near the hob", 149), o("cylinder", "Near the cylinder or regulator", 149), o("pipe", "Along the pipe or in a cabinet", 149), o("not-sure", "Not sure", 149)] }],
    faqs: [
      { q: "What should I do first if I smell gas?", a: "Close the cylinder or main valve, put out all flames, open doors and windows, and do not touch any electrical switch. Then step outside and call." },
      { q: "Who handles a leak in the building line?", a: "Your piped gas company. Call its emergency number for any leak before the meter or in common areas. For an LPG cylinder leak you can also call the national helpline 1906." },
    ],
  },
  {
    id: "regulator-and-hose-check", category: "emergency-gas-repair", name: "Regulator and hose check", kind: "visit", time: "30 mins", image: "regulator-and-hose-check",
    points: ["For hissing, loose fit or a stuck regulator", "Washer, clamp and hose checked", "Visit fee adjusted in the bill"],
    about: "A hiss near the cylinder usually means the regulator is not seated well or the rubber washer inside the cylinder valve is damaged. Turn the regulator off and fit the safety cap. The technician checks the regulator, hose and clamps and tells you what to change. A faulty cylinder must go back to your LPG dealer.",
    included: ["Regulator, clamp and hose check", "Leak check at both ends"], excluded: ["New regulator or hose", "Cylinder replacement, which your LPG dealer handles"],
    groups: [{ name: "What is the problem?", pick: "one", options: [o("hissing", "Hissing sound", 149), o("loose", "Loose or tilted regulator", 149), o("stuck", "Regulator stuck", 149), o("not-sure", "Not sure", 149)] }],
    faqs: [{ q: "Can I reuse the cylinder?", a: "Not if the cylinder valve itself leaks. Fit the safety cap, move it to an open area and call your LPG dealer or 1906." }],
  },

  /* ---------- Commercial ---------- */
  {
    id: "commercial-stove-repair", category: "commercial-bhatti", name: "Commercial stove and bhatti repair", kind: "quote", time: "1 to 3 hrs", image: "commercial-stove-repair", popular: true,
    points: ["Bhatti, Chinese range and multi-burner stoves", "Visit planned outside your rush hours", "Written quote before work"],
    about: "High-pressure burners in a restaurant run for hours and wear out faster than home burners. We repair weak or lifting flames, jammed valves, failed pilots and leaking joints. Tell us the type of equipment and your quiet hours, and we plan the visit around them.",
    included: ["Inspection of the equipment", "Written quote", "Flame and leak check after repair"], excluded: ["Spare parts unless quoted", "Exhaust and hood work"],
    groups: [{ name: "Equipment", pick: "one", options: [o("bhatti", "Bhatti or single burner range", null), o("chinese-range", "Chinese range", null), o("multi-burner", "Multi-burner range", null), o("other", "Other equipment", null)] }],
    faqs: [{ q: "Can you come before we open?", a: "Yes. Share your timings while booking and we will confirm a slot that suits your kitchen." }],
  },
  {
    id: "commercial-gas-line", category: "commercial-bhatti", name: "Commercial gas line and manifold", kind: "quote", time: "Depends on the site", image: "commercial-gas-line",
    points: ["Cylinder manifold repair and new lines", "Shut-off valves for each section", "Pressure tested before use"],
    about: "For restaurants that run several cylinders on one line. We repair leaking manifold joints, change pigtail hoses and valves, and lay lines for new equipment. The quote follows a site visit because pipe size depends on the number and type of burners.",
    included: ["Site visit and measurement", "Itemised quote", "Pressure test before handover"], excluded: ["Statutory licences and approvals", "Civil work"],
    groups: [{ name: "What do you need?", pick: "one", options: [o("manifold-repair", "Manifold repair", null), o("new-line", "New gas line", null), o("new-point", "Add a point for new equipment", null)] }],
    faqs: [{ q: "Do you provide a fire or gas licence?", a: "No. Licences come from the relevant authority. We can explain what work was done for your records." }],
  },
  {
    id: "commercial-maintenance", category: "commercial-bhatti", name: "Commercial kitchen maintenance plan", kind: "quote", time: "Monthly or quarterly", image: "commercial-maintenance",
    points: ["Regular burner, valve and leak checks", "Monthly or quarterly visits", "Plan priced by number of burners"],
    about: "Regular service costs less than a breakdown on a busy night. A plan covers burner checks, valve greasing and leak checks at fixed intervals. We visit once, count the equipment and send you a plan with the price and what it covers.",
    included: ["Burner check and flame setting", "Leak check on each visit", "Service record for your kitchen"], excluded: ["Spare parts", "Equipment under brand warranty"],
    groups: [{ name: "How often?", pick: "one", options: [o("monthly", "Monthly visit", null), o("quarterly", "Quarterly visit", null)] }],
    faqs: [{ q: "Is there a minimum contract?", a: "The period is written in the quote, so you can decide before you agree." }],
  },

  /* ---------- Chimney, geyser and other appliances. Owner has not given prices yet, so all are quoted after a visit. ---------- */
  {
    id: "chimney-repair", category: "kitchen-appliance-repair", name: "Kitchen chimney repair and cleaning", kind: "quote", time: "1 to 2 hrs", image: "chimney-repair", popular: true,
    points: ["For weak suction, noise, dripping oil and dead buttons", "Filter and filterless chimneys", "Written quote before any work"],
    about: "A chimney that leaves smoke in the kitchen is often choked with grease, but a bent duct or a tired motor can do the same. The technician checks the filters, oil tray, fan, motor, switches and duct, then tells you if it needs cleaning, a part or both. You see the price first and decide.",
    included: ["Check of filters, fan, motor, switches and duct", "Fault explained and shown to you", "Written quote for cleaning or repair"], excluded: ["Cleaning, repair labour and spare parts, quoted after the check", "Duct work inside a false ceiling", "Chimneys under brand warranty, which the brand must handle"],
    groups: [{ name: "What is the problem?", pick: "one", options: [o("low-suction", "Weak suction or smoke stays", null), o("noise", "Loud noise or rattling", null), o("oil-dripping", "Oil dripping", null), o("not-starting", "Motor, light or buttons not working", null), o("cleaning", "Needs a full cleaning", null), o("not-sure", "Not sure", null)] }],
    faqs: [{ q: "Why is my chimney not pulling smoke?", a: "Grease in the filters or fan is the usual reason. A crushed duct, too many bends or a stuck outlet flap can also hold back the air. Clean the filters and empty the oil tray first. If the smoke still stays, the fan and duct need checking." }, { q: "How often should a kitchen chimney be cleaned?", a: "Wash baffle filters about once a month, and more often if you fry daily. The fan and inner body need a deeper clean once or twice a year in most homes. If your chimney manual gives a different time, follow the manual." }, { q: "Does an auto-clean chimney still need cleaning?", a: "Yes. Auto-clean heats the inside so that trapped oil melts and runs into a tray. The tray has to be emptied by hand, and grease can still settle on the body, the duct and the fan. Book a cleaning when suction drops or oil starts to drip." }, { q: "Why is oil dripping from my chimney?", a: "The filter is soaked with oil or the oil tray is full. Switch the chimney off, let it cool, then wash the filter and empty the tray. If it still drips, oil has collected deeper inside or the chimney may be fitted too low." }],
  },
  {
    id: "gas-geyser-repair", category: "kitchen-appliance-repair", name: "Gas geyser repair", kind: "quote", time: "1 hr", image: "gas-geyser-repair", popular: true,
    points: ["For no spark, no hot water or a flame that goes out", "LPG and piped gas geysers", "Gas joints and room air checked too"],
    about: "A gas geyser lights only when water flows fast enough, so a weak battery, a blocked water filter or low pressure can all stop it. The technician checks these first, then the ignition, sensor, burner and gas joints. A gas geyser can produce carbon monoxide, a deadly gas with no smell. The technician also checks the place where it is fitted and the fresh air around it.",
    included: ["Battery, water filter and ignition check", "Burner flame and gas leak check", "Check of the location and ventilation", "Written quote before any repair"], excluded: ["Spare parts and repair labour, quoted after the check", "Electric geysers", "Geysers under brand warranty, which the brand must handle"],
    groups: [{ name: "What is the problem?", pick: "one", options: [o("not-lighting", "Does not light", null), o("flame-goes-out", "Flame goes out during use", null), o("water-not-hot", "Water is not hot enough", null), o("yellow-flame", "Yellow flame or black soot", null, { note: "Stop using it until it is checked." }), o("water-leak", "Water leaking", null), o("gas-smell", "Gas smell", null, { note: "Smell it now? Close the valve and call us instead." })] }],
    faqs: [{ q: "Why is my gas geyser not lighting?", a: "A flat battery or low water flow is the first thing to check. Fit new batteries, open the tap fully and see that the gas valve is on. If you still hear no spark, or it sparks without lighting, the ignition, sensor or gas valve needs a technician." }, { q: "Is it safe to fit a gas geyser inside a bathroom?", a: "No. A small closed room can fill with carbon monoxide, which has no colour or smell and can kill. Keep the geyser outside the bathroom, in a place with steady fresh air, and bring only the hot water pipe inside." }, { q: "Why does the gas geyser turn off while I am bathing?", a: "Low water flow, a weak battery or a nearly empty cylinder can stop it. A safety sensor may also shut the gas when there is not enough fresh air. If anyone feels dizzy or has a headache, go out into fresh air at once and do not restart it." }, { q: "How often should a gas geyser be serviced?", a: "Every six months is a sensible gap, and the piped gas company in Pune advises the same. The burner and heat exchanger should be checked by a trained person. Call sooner if the flame turns yellow or you see black soot." }],
  },
  {
    id: "cooking-range-repair", category: "kitchen-appliance-repair", name: "Cooking range repair", kind: "quote", time: "1 to 2 hrs", image: "cooking-range-repair",
    points: ["Top burners, oven and grill checked", "Gas and electric ovens in a cooking range", "Written quote before any work"],
    about: "A cooking range is a stove and an oven in one body, so two separate faults can show up together. The technician tests the top burners first, then the oven burner or heating element, igniter, thermostat and door seal. Share the brand and model when you book. Oven parts differ between models and may have to be ordered.",
    included: ["Test of every burner, the oven and the grill", "Gas leak check at the joints", "Written quote before any repair"], excluded: ["Spare parts and repair labour, quoted after the check", "Separate built-in ovens and microwaves", "Ranges under brand warranty, which the brand must handle"],
    groups: [{ name: "What is the problem?", pick: "one", options: [o("oven-not-heating", "Oven does not heat", null), o("uneven-baking", "Oven heats unevenly", null), o("top-burner", "Top burner low or not lighting", null), o("knob-or-door", "Knob or oven door problem", null), o("gas-smell", "Gas smell", null, { note: "Smell it now? Close the valve and call us instead." }), o("not-sure", "Not sure", null)] }],
    faqs: [{ q: "Why do the burners work but the oven does not heat?", a: "The gas supply is fine, so the fault is inside the oven. In a gas oven it is often the igniter, safety valve or a blocked burner. In an electric oven it is usually the heating element or thermostat. The technician tests each one before quoting." }, { q: "Why does my oven bake unevenly?", a: "A worn door seal, a faulty thermostat or a partly blocked oven burner can cause it. Check that the door shuts fully and that trays are not covering the vents. If food still burns on one side, book a visit and tell us which side." }, { q: "Can a cooking range be repaired at home?", a: "Usually, yes. A range is heavy, so the work is done in your kitchen wherever possible. If a part for your model has to be ordered, the technician tells you before you agree, and comes back when it is available." }],
  },
  {
    id: "glass-top-replacement", category: "kitchen-appliance-repair", name: "Stove and hob glass top replacement", kind: "quote", time: "45 mins to 1 hr", image: "glass-top-replacement",
    points: ["For cracked, chipped or shattered glass", "Toughened glass matched to your model", "Glass is ordered after you approve the quote"],
    about: "Stop using the stove if the glass is cracked, even when the burners still light. Heat can make the crack spread suddenly. The new top must be toughened glass with the burner and knob holes in the right places, so the brand and model matter. The technician measures it, checks what is available and gives you a quote. Fitting is done once the glass arrives.",
    included: ["Measuring the glass and checking the model", "Check of the burners and body for damage", "Written quote for glass and fitting"], excluded: ["The glass and fitting labour, quoted after the check", "Glass for models that are no longer available", "Glass still under brand warranty, which the brand must handle"],
    groups: [{ name: "What is the problem?", pick: "one", options: [o("stove-cracked", "Stove glass cracked", null), o("stove-shattered", "Stove glass shattered", null), o("hob-cracked", "Hob glass cracked", null), o("hob-shattered", "Hob glass shattered", null), o("glass-loose", "Glass loose or lifting", null)] }],
    faqs: [{ q: "Can I use a gas stove with cracked glass?", a: "No. Close the gas valve and stop cooking on it. Each time the glass heats and cools, the crack can grow until the whole top breaks. A hot vessel could fall when that happens. Tape does not make it safe." }, { q: "Why did my stove glass break by itself?", a: "It usually starts with tiny damage you did not notice. A knock from a heavy vessel leaves a fine crack, and repeated heating makes it grow. Very large vessels also push heat down onto the glass, and cold water on hot glass can break it." }, { q: "Can a local glass shop cut a new top?", a: "Only if the shop cuts it and drills the holes before the glass is toughened. Toughened glass breaks if you try to cut it later. Plain window glass is not safe on a stove. A glass made for your exact model is the better choice." }, { q: "Is broken stove glass covered by warranty?", a: "It may be. Some brands cover the glass for longer than the rest of the stove, though breakage from a knock is often left out. Check the warranty card and call the brand first. We can help if it is out of warranty." }],
  },
  {
    id: "pressure-cooker-repair", category: "kitchen-appliance-repair", name: "Pressure cooker repair", kind: "quote", time: "30 mins", image: "pressure-cooker-repair",
    points: ["Gasket, whistle, safety valve and handle", "Parts matched to your cooker brand and size", "Tested with water before you pay"],
    about: "Most cooker faults come from a small part: a loose gasket, a blocked vent, a worn whistle or a safety valve that has melted. The technician finds the cause, fits a part that suits your brand and size, and tests the cooker with water. A cooker with a cracked, swollen or badly bent body is not repaired, because it may fail under pressure.",
    included: ["Check of the gasket, vent, whistle, valve and handles", "Quote for the part and labour", "Steam test with water after the repair"], excluded: ["Spare parts and labour, quoted after the check", "Cracked, swollen or badly bent bodies and lids", "Electric cookers and cookers under brand warranty"],
    groups: [{ name: "What is the problem?", pick: "one", options: [o("no-whistle", "No whistle or no pressure", null), o("steam-leak", "Steam or water leaks from the lid", null), o("safety-valve", "Safety valve melted or leaking", null), o("handle", "Handle loose or broken", null), o("lid-stuck", "Lid hard to open or close", null, { note: "Never force a lid open. Let it cool fully." }), o("not-sure", "Not sure", null)] }],
    faqs: [{ q: "Why is my pressure cooker not whistling?", a: "Steam is escaping somewhere or the vent is blocked. Check that the gasket sits flat, the rim is clean and there is enough water. Turn off the heat, let it cool and clear the vent tube before you try again. If steam still leaks, the gasket is probably worn." }, { q: "What should I do if the safety valve melts?", a: "Turn off the gas and let the cooker cool fully before you touch the lid. The valve melts to release pressure when the vent is blocked or the cooker runs dry. It cannot be used again. Fit the right valve for your brand and clear the vent first." }, { q: "When should I change the cooker gasket?", a: "Change it when it feels hard, looks cracked, has stretched or lets steam out at the sides. Wash it after each use and store it loose, not locked under the lid, so it lasts longer. Always match the brand and the size in litres." }, { q: "How do I know a pressure cooker is safe to buy?", a: "Look for the ISI mark. Home pressure cookers sold in India must meet the Indian standard IS 2347 and carry that mark. Buy spare valves and gaskets made for your brand too, because a loose or wrong part can fail under pressure." }],
  },
]

export const CATEGORIES = ALL_CATEGORIES.filter((c) => !HIDDEN_CATEGORIES.includes(c.slug))
export const SERVICES = ALL_SERVICES.filter((s) => !HIDDEN_CATEGORIES.includes(s.category))
