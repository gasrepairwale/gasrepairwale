/** Help articles at /guides/<slug>. Each one answers a single question. `services` are "category/service" keys. */
export interface Guide {
  slug: string
  /** Page heading, written the way people ask it */
  question: string
  title: string
  description: string
  /** 40 to 60 words. Shown first, so readers and search engines get the answer straight away. */
  answer: string
  table: { title: string; head: string[]; rows: string[][] }
  steps: { title: string; items: string[] }
  more: { title: string; text: string }[]
  faqs: { q: string; a: string }[]
  services: string[]
}

export const GUIDES_UPDATED = "2026-12-27"

export const GUIDES: Guide[] = [
  {
    slug: "yellow-gas-flame",
    question: "Why is my gas stove flame yellow?",
    title: "Why Is My Gas Stove Flame Yellow? Causes and Fixes",
    description: "A yellow gas flame means the burner is short of air. See the usual causes, what you can clean yourself and when to call a technician.",
    answer: "A gas stove flame turns yellow when the gas is not mixing with enough air. The usual reasons are food stuck in the burner holes, a blocked mixing tube under the burner, or a jet of the wrong size. Clean and dry the burner first. If the flame is still yellow, the tube or jet needs checking.",
    table: {
      title: "What the yellow flame tells you",
      head: ["What you see", "Likely cause", "What fixes it"],
      rows: [
        ["Yellow tips on one burner", "Food or oil in the burner holes", "Clean and dry the burner head"],
        ["Full yellow flame, black vessels", "Blocked or rusted mixing tube", "Clean or replace the mixing tube"],
        ["Yellow after changing from LPG to PNG, or back", "Jets do not match the gas", "Change the jets"],
        ["Yellow right after washing", "Water left inside the burner", "Dry it fully and light again"],
      ],
    },
    steps: {
      title: "How to clean the burner yourself",
      items: [
        "Turn off the cylinder or main valve and let the stove cool.",
        "Lift off the burner head and brush the holes with an old toothbrush.",
        "Wash it with warm water and dish soap, then dry it completely.",
        "Put it back so it sits flat, open the valve and light it. The flame should be blue and even.",
      ],
    },
    more: [
      { title: "Is a yellow flame dangerous?", text: "It should not be ignored. A flame short of air can produce carbon monoxide, which has no smell. Keep a window open while you cook and get the burner checked soon. If anyone feels dizzy or gets a headache near the stove, turn it off and go out into fresh air." },
      { title: "Why vessels turn black", text: "The black layer is soot from gas that has not burned fully. Scrubbing the vessel will not stop it. It ends when the flame is blue again." },
    ],
    faqs: [
      { q: "Can I clean the jet with a pin?", a: "Do not try it at home. The jet hole is measured, and a pin of the wrong size widens it. That makes the flame more yellow and uses more gas." },
      { q: "Does a yellow flame use more gas?", a: "Usually yes. Part of the gas is wasted as soot, so the same cooking takes longer." },
      { q: "How much does it cost to fix?", a: "A check-up visit is ₹149 and is adjusted in the bill if you repair. Mixing tube prices are on our price list. Labour is extra, up to ₹299 per appliance." },
    ],
    services: ["gas-stove-repair/stove-mixing-tube", "gas-stove-repair/stove-minor-repair", "burner-descaling/gas-stove-cleaning"],
  },
  {
    slug: "low-gas-flame",
    question: "Why is my gas stove flame low?",
    title: "Why Is My Gas Stove Flame Low? Check These First",
    description: "Low flame on one burner points to a blocked jet. Low flame on all burners points to the pipe, regulator or cylinder. How to tell which it is.",
    answer: "Look at how many burners are low. If it is one burner, its jet or burner holes are probably blocked with spilled food. If all burners are low, the problem is before the stove: a nearly empty cylinder, a bent rubber pipe, a faulty regulator or a half-closed valve.",
    table: {
      title: "One burner or all of them?",
      head: ["What is low", "Check this", "Who fixes it"],
      rows: [
        ["One burner only", "Burner holes and jet", "You can clean the holes. A technician clears the jet"],
        ["All burners, cylinder gas", "Gas left in the cylinder, bends in the pipe", "You can check both"],
        ["All burners, cylinder is full", "Regulator", "Your LPG dealer or a technician"],
        ["All burners, piped gas", "Main valve fully open, then line pressure", "A technician, or your gas company if the supply is low"],
      ],
    },
    steps: {
      title: "Checks that take five minutes",
      items: [
        "Light every burner one by one and note which are low.",
        "Look along the rubber pipe for a sharp bend or a heavy object on it.",
        "See that the main valve is fully open.",
        "Turn everything off, let it cool and clean the holes of the low burner.",
        "If you smell gas at any point, stop, close the valve and open the windows.",
      ],
    },
    more: [
      { title: "Low flame after shifting to piped gas", text: "PNG runs at a lower pressure than a cylinder. A stove with LPG jets gives a small, weak flame on PNG until the jets are changed. The stove itself is fine." },
      { title: "When only the big burner is low", text: "The big burner needs the most gas, so it shows a supply problem first. Test it with the other burners off. If it improves, look at the pipe and regulator before you spend on the burner." },
    ],
    faqs: [
      { q: "Will a new burner fix a low flame?", a: "Only when the burner itself is cracked or worn. A blocked jet is more common and costs less to put right, so get that checked first." },
      { q: "Can the regulator cause a low flame?", a: "Yes. A regulator that is ageing or not seated properly can hold back the gas, and then every burner is low." },
      { q: "Why is the flame low only in winter?", a: "LPG turns to gas more slowly when the cylinder is cold, so the pressure falls. It is more noticeable when the cylinder is nearly empty. Never heat a cylinder to fix this." },
    ],
    services: ["gas-stove-repair/stove-minor-repair", "gas-hob-repair/hob-jet-and-minor-repair", "gas-pipeline-installation/gas-pipeline-repair"],
  },
  {
    slug: "hob-not-sparking",
    question: "Why is my hob not sparking?",
    title: "Hob Not Sparking or Clicking Non-Stop? Causes, Fixes",
    description: "Start with the battery, then dry the ignition pins. What it means when one burner, all burners or the clicking sound is the problem.",
    answer: "Start with the battery, because a weak one is the most common and cheapest cause. If only one burner fails to spark, its ignition pin is wet or dirty, or its wire has come loose. If a new battery does not help any burner, the ignition generator or a switch has probably failed.",
    table: {
      title: "Match the sound to the fault",
      head: ["What happens", "Likely cause", "Try this first"],
      rows: [
        ["No spark on any burner", "Flat battery, or failed generator", "Fit a new battery"],
        ["No spark on one burner", "Wet or dirty pin, loose wire", "Dry and wipe the pin"],
        ["Clicking does not stop", "Moisture, or a stuck switch behind the knob", "Dry the knobs and burners"],
        ["Sparks, but does not light", "Gas is not reaching the burner", "Check the valve and the burner cap"],
      ],
    },
    steps: {
      title: "What to do before you call",
      items: [
        "Close the gas valve and let the hob cool.",
        "Find the battery box, usually under the hob, and fit a new battery the right way round.",
        "Lift the burner caps and dry the white ignition pins with a soft cloth.",
        "Put the caps back so they sit flat, open the valve and try again.",
      ],
    },
    more: [
      { title: "Hobs without a battery", text: "Some hobs take power from a wall socket. Check that the plug is in and the switch is on. If the socket works but the hob is silent, have the wiring looked at by a technician." },
      { title: "The flame goes out when you release the knob", text: "This is a separate fault. Many hobs have a safety sensor that must feel heat before it holds the gas open. Keep the knob pressed for a few seconds. If the flame still dies, the sensor is dirty or worn." },
    ],
    faqs: [
      { q: "Can I use a lighter until it is repaired?", a: "On most hobs, yes, if there is no gas smell. Hold the lighter at the burner first and then turn the knob." },
      { q: "Is non-stop clicking dangerous?", a: "The spark itself is small, but it drains the battery and points to moisture or a stuck switch. Close the gas valve while you dry it." },
      { q: "How long does the repair take?", a: "Most ignition jobs are done in one visit. Prices for the battery, wire, switch and generator are on our price list." },
    ],
    services: ["gas-hob-repair/hob-auto-ignition-repair", "gas-hob-repair/hob-check-up"],
  },
  {
    slug: "gas-smell-at-home",
    question: "What should I do if I smell gas at home?",
    title: "Gas Smell at Home: What to Do Right Now",
    description: "Close the valve, open windows, touch no switches, step outside and call. Who to call for a cylinder, a pipe or the building gas line.",
    answer: "Close the cylinder or main gas valve and put out every flame. Open the doors and windows. Do not switch anything electrical on or off, and do not use your phone inside. Take everyone outside, then call for help. For a cylinder leak call 1906, the national LPG emergency helpline.",
    table: {
      title: "Where the smell is coming from",
      head: ["Where it smells", "Common cause", "Who to call"],
      rows: [
        ["Around the cylinder top", "Worn washer or loose regulator", "1906 or your LPG dealer"],
        ["Along the rubber pipe or behind the stove", "Cracked pipe or loose clamp", "A gas technician"],
        ["Near one knob", "Worn stove or hob valve", "A gas technician"],
        ["Near the meter, stairs or outside", "Leak in the supply line", "Your piped gas company"],
      ],
    },
    steps: {
      title: "In this order",
      items: [
        "Turn off all burners, then close the cylinder regulator or the main valve.",
        "Put out lamps, incense and candles.",
        "Open doors and windows. Do not use a fan or an exhaust.",
        "Leave light switches and plugs exactly as they are.",
        "Go outside and make the call from there.",
        "Do not go back in or relight the stove until the leak is found and fixed.",
      ],
    },
    more: [
      { title: "Why you should not touch a switch", text: "A switch makes a tiny spark each time it moves, whether you turn it on or off. That is enough to light gas that has collected in a room." },
      { title: "LPG collects near the floor", text: "Cylinder gas is heavier than air and settles low, so open doors as well as windows. Piped natural gas is lighter and rises, so high windows matter more." },
    ],
    faqs: [
      { q: "Can I look for the leak myself?", a: "Only for a faint smell, after the gas is off and the room is aired. Put soapy water on the joints, open the gas briefly and look for bubbles. Never use a match or lighter." },
      { q: "The smell comes and goes. Is that serious?", a: "Yes. A small leak at a joint or an old pipe often behaves like this. Keep the valve closed when you are not cooking and book a leak check." },
      { q: "What does a gas leak check cost?", a: "The visit is ₹149, adjusted in the bill if you repair. If the smell is strong right now, call and do not wait for a booking." },
    ],
    services: ["emergency-gas-repair/gas-leak-check", "emergency-gas-repair/regulator-and-hose-check", "gas-pipeline-installation/gas-pipeline-repair"],
  },
  {
    slug: "when-to-change-gas-pipe",
    question: "When should I change my gas pipe?",
    title: "When to Change a Gas Pipe: Expiry Date and Signs",
    description: "Check the date printed on the rubber gas pipe and look for cracks near both ends. When to change it at once and how to test for a leak.",
    answer: "Change the rubber gas pipe by the date printed on it, even if it looks fine. Change it straight away if it feels hard, shows cracks near either end, has melted from heat or has been bitten by a rat. Use only an ISI or ISO certified pipe, and test both joints with soapy water after fitting.",
    table: {
      title: "Which pipe is which",
      head: ["Type", "Where it is used", "Good to know"],
      rows: [
        ["Rubber hose with steel wire inside", "Cylinder to stove", "Has a date printed on it. Keep it short and in sight"],
        ["Steel-braided flexible pipe", "Hobs and piped gas", "Handles heat and rats better. Still needs checking"],
        ["Copper pipe", "Fixed lines on the wall", "Lasts long, but joints can leak and dents reduce flow"],
      ],
    },
    steps: {
      title: "A two-minute check",
      items: [
        "Read the date printed along the pipe.",
        "Bend it gently near both ends and look for fine cracks.",
        "See that no part touches the stove body or passes behind a hot oven.",
        "Put soapy water on both joints with the gas on and no flame. Bubbles mean a leak.",
      ],
    },
    more: [
      { title: "Do not join two pipes", text: "A joint in the middle is one more place to leak. If the pipe is too short, fit one piece of the right length." },
      { title: "Why the ends fail first", text: "The ends are stretched over the nozzle, squeezed by a clamp and sit closest to the heat. Most cracks start there, often under the clamp where you cannot see them." },
    ],
    faqs: [
      { q: "Can I change the gas pipe myself?", a: "People do, but a loose clamp is a common cause of leaks. If you are not sure, have it fitted and tested." },
      { q: "Can I use a plain green or orange plastic tube?", a: "No. Use a certified pipe made for LPG, with the ISI or ISO mark on it. Ordinary tubes harden quickly and are not made for gas." },
      { q: "What does a new pipe cost?", a: "Gas pipes start at ₹399 on our price list. Labour is extra, up to ₹299 per appliance, and the leak check is part of the job." },
    ],
    services: ["gas-pipeline-installation/gas-pipe-replacement", "emergency-gas-repair/regulator-and-hose-check"],
  },
  {
    slug: "lpg-to-png-stove-change",
    question: "What changes when I move from LPG to PNG?",
    title: "LPG to PNG: What Changes in Your Stove and Hob",
    description: "Piped gas needs different jets. What the gas company does, what the technician does and how to tell that your stove is set correctly.",
    answer: "Your stove needs new jets. PNG is piped to your home at a lower pressure than a cylinder, so it needs a larger jet hole to give the same heat. A technician changes the jets, sets the flame and checks for leaks. The meter and the supply line stay the gas company's job.",
    table: {
      title: "Cylinder and piped gas compared",
      head: ["", "LPG cylinder", "PNG, piped gas"],
      rows: [
        ["Supply", "Refill when it is empty", "Runs through a meter"],
        ["Payment", "Per cylinder", "Bill for what you use"],
        ["Jet hole", "Smaller", "Larger"],
        ["If it leaks", "Settles near the floor", "Rises towards the ceiling"],
        ["Emergency call", "1906", "Your gas company's number"],
      ],
    },
    steps: {
      title: "How the change happens",
      items: [
        "The gas company brings the line to your kitchen and makes the meter live.",
        "Tell us how many burners you have and the stove or hob brand.",
        "The technician closes the gas and changes the jet on every burner.",
        "Each flame is set, and the joints are tested for leaks.",
        "Return or store the cylinder as your LPG dealer advises.",
      ],
    },
    more: [
      { title: "What happens if the jets are not changed", text: "On PNG, an LPG jet gives a small flame that takes ages to boil water. The reverse is worse: a PNG jet on a cylinder lets out too much gas and gives a tall yellow flame." },
      { title: "Keep the old jets", text: "If you may move to a home with a cylinder, keep the jets in a labelled packet. They can go back in if they are in good condition." },
    ],
    faqs: [
      { q: "Do I have to buy a new stove for PNG?", a: "Usually not. Most stoves and hobs work after the jets are changed. A few older models do not, and the technician will tell you." },
      { q: "How much does LPG to PNG conversion cost?", a: "Conversion with the jet change is ₹449 per burner on our price list, and labour is extra, up to ₹299 per appliance." },
      { q: "Can I keep a cylinder as backup?", a: "Ask your gas company and LPG dealer, because the rules on holding both can differ. The stove would also need its jets changed each time." },
    ],
    services: ["gas-pipeline-installation/lpg-to-png-conversion", "gas-pipeline-installation/gas-safety-inspection", "gas-pipeline-installation/copper-gas-pipeline"],
  },
  {
    slug: "repair-or-replace-gas-stove",
    question: "Should I repair my gas stove or buy a new one?",
    title: "Repair or Replace a Gas Stove? How to Decide",
    description: "Burners, knobs, valves and jets are worth repairing. A rusted body usually is not, and cracked glass depends on the quote. A simple way to decide.",
    answer: "Repair it if the body is sound, because burners, jets, knobs and valves can all be changed one at a time. Think about a new stove when the base has rusted through, or when the repair quote comes to more than half the price of a similar new stove.",
    table: {
      title: "Repair or replace",
      head: ["Problem", "Better choice", "Why"],
      rows: [
        ["Low or yellow flame", "Repair", "Usually dirt, a jet or a mixing tube"],
        ["Hard or slipping knob", "Repair", "The knob or valve is changed alone"],
        ["One worn burner", "Repair", "Burners are sold by size"],
        ["Cracked glass top", "Compare the quote for new glass", "Stop using it until the glass is changed"],
        ["Base rusted through", "Replace", "Burners no longer sit level"],
        ["Several valves leaking", "Compare the quote", "The parts add up"],
      ],
    },
    steps: {
      title: "How to work it out",
      items: [
        "Note every fault, so you compare the full cost.",
        "Add up the parts on the price list and include labour.",
        "Check whether the stove is still under the maker's warranty. If it is, call the brand first.",
        "Compare the total with a new stove that has the same number of burners.",
      ],
    },
    more: [
      { title: "Stop using cracked glass", text: "Heat can make a crack spread without warning. Do not cook on it, even if the burners work." },
      { title: "Built-in hobs are different", text: "A new hob may not fit the hole already cut in your counter. That makes repair worth more here, so get a check-up before you decide." },
    ],
    faqs: [
      { q: "How do I get an exact quote?", a: "Book a ₹149 check-up. The technician finds every fault and gives you the total before any work. The fee is adjusted if you go ahead." },
      { q: "What if I decide not to repair?", a: "You pay only the ₹149 visit fee." },
      { q: "Do you sell new stoves?", a: "No. We repair stoves and hobs, and we can fit a new stove or hob that you have bought." },
    ],
    services: ["gas-stove-repair/gas-stove-check-up", "gas-stove-repair/stove-burner-replacement", "gas-hob-repair/hob-check-up", "kitchen-appliance-repair/glass-top-replacement"],
  },
  {
    slug: "gas-geyser-safety",
    question: "How do I use a gas geyser safely?",
    title: "Gas Geyser Safety: Where to Fit It and How to Use It",
    description: "A gas geyser can fill a closed bathroom with carbon monoxide. Where to fit it, how to use it, the warning signs and what to do if someone feels dizzy.",
    answer: "Fit the gas geyser outside the bathroom, in a place with steady fresh air, and bring only the hot water pipe inside. A burning geyser uses up oxygen and can produce carbon monoxide, which has no smell or colour and can kill. If anyone feels dizzy or gets a headache, get out into fresh air at once.",
    table: {
      title: "Warning signs and what to do",
      head: ["What you notice", "What it can mean", "What to do"],
      rows: [
        ["Headache, dizziness, nausea or weakness", "Carbon monoxide in the room", "Go out into fresh air and get medical help"],
        ["Yellow flame or black soot", "Gas is not burning fully", "Turn it off and have it checked"],
        ["Geyser keeps shutting off", "Low water flow, weak battery or not enough fresh air", "Air the room and do not keep restarting it"],
        ["Smell of gas", "Leak at a joint, pipe or valve", "Close the gas, open windows, touch no switches"],
      ],
    },
    steps: {
      title: "Every time you use it",
      items: [
        "Open a window or door near the geyser before you light it, and keep it open.",
        "See that the flame is blue. If it is yellow, turn the geyser off.",
        "Keep towels, clothes and plastic away from the top and sides of the geyser.",
        "Do not run it for a long time without a break. Let the room air out between two baths.",
        "Turn off the geyser and its gas valve when you finish.",
      ],
    },
    more: [
      { title: "If your geyser is already inside the bathroom", text: "Have it moved. The safety rules of the piped gas company in Pune do not allow gas geysers in bathrooms, because fumes can collect there. Until it is moved, do not bathe while it is running. Keep the door and window open, fill a bucket, turn the geyser off, let the room air out and only then go in to bathe." },
      { title: "If someone faints in the bathroom", text: "Open the door and windows, turn the geyser off if you can reach it quickly and bring the person out into fresh air. Do not stay inside yourself. Call 112 or 108 and tell them a gas geyser was running. Take the person to hospital even if they wake up and feel better." },
      { title: "Where to fit a gas geyser", text: "Choose a kitchen, utility area or passage with good airflow, and follow the maker's manual for the exhaust pipe and the gaps around it. Do not hide it in a closed cabinet. An open balcony with strong wind is also a poor place, because wind can disturb the flame or put it out." },
    ],
    faqs: [
      { q: "Can I smell carbon monoxide?", a: "No. It has no smell and no colour. The smell added to cooking gas warns you about a gas leak, but it does not warn you about carbon monoxide. That is why fresh air matters even when everything seems normal." },
      { q: "Is a geyser with an oxygen sensor safe in a bathroom?", a: "No. The sensor is made to turn the geyser off when oxygen runs low, and it is a useful backup. It can fail like any part, and it does not replace fresh air. Keep the geyser outside the bathroom." },
      { q: "Does an exhaust fan make a bathroom geyser safe?", a: "Do not rely on it. A fan can stop in a power cut or be left off, and it needs fresh air coming in to work properly. Moving the geyser out of the bathroom is the safer fix." },
      { q: "How often should a gas geyser be checked?", a: "Every six months is a sensible gap for the burner and heat exchanger. Look at the flame and the gas pipe yourself more often. Our visit is ₹149, adjusted in the bill if you go ahead with a repair." },
    ],
    services: ["kitchen-appliance-repair/gas-geyser-repair"],
  },
]

/** Guides that mention a service in this category. */
export const guidesFor = (category: string) => GUIDES.filter((g) => g.services.some((s) => s.startsWith(`${category}/`)))
