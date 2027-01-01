import type { Faq } from "./catalog"

/** One plain answer of about 40 to 60 words near the top of a page. */
export const ANSWERS: Record<string, Faq> = {
  home: {
    q: "What does Gas Repair Wale do?",
    a: "Gas Repair Wale repairs gas stoves, built-in hobs, gas pipelines, chimneys and gas geysers in Hyderabad, Mumbai and Pune. Most stove and hob prices are listed on this website, and other work is quoted after a visit. A visit costs ₹149, which is adjusted in your bill if you repair, and you pay after the work is done. We have done this work since 2013.",
  },
  "gas-stove-repair": {
    q: "How much does gas stove repair cost at home?",
    a: "A gas stove check-up costs ₹149, and that amount is adjusted in your bill if you go ahead. Minor repairs start at ₹309 and a small brass burner is ₹349. Labour is extra, up to ₹299 per appliance. You see the full price and agree to it before the technician starts.",
  },
  "gas-hob-repair": {
    q: "How much does hob repair cost at home?",
    a: "A hob check-up costs ₹149, adjusted in your bill if you repair. Ignition parts start at ₹139 for a wire. Valves and burners cost more and are priced by type on this page. Labour is extra, up to ₹299 per appliance. Most hobs are repaired at your counter without removing them from the house.",
  },
  "gas-pipeline-installation": {
    q: "How does gas pipeline repair work?",
    a: "The technician closes the supply, tests each joint and shows you where the leak or damage is. You then get a price for the repair, which may be a joint, a valve or a short length of pipe. The visit is ₹149, adjusted in the bill. The line is pressure tested before gas is turned back on.",
  },
  "emergency-gas-repair": {
    q: "Who should I call for a gas leak?",
    a: "Get outside first. For a leaking cylinder, call 1906, the national LPG emergency helpline. For a leak at the meter or in the building line, call your piped gas company. For the pipe, regulator, stove or hob inside your kitchen, call us. The leak check visit is ₹149, adjusted in the repair bill.",
  },
  "burner-descaling": {
    q: "How much does gas stove cleaning cost at home?",
    a: "Gas stove cleaning costs ₹599 and hob cleaning costs ₹799, with labour included. The technician opens the stove or hob, cleans the burners, nozzles and inner parts, puts it back and checks every flame. If a part is worn, you see its price first and decide.",
  },
  "commercial-bhatti": {
    q: "How is commercial kitchen repair priced?",
    a: "Commercial work is priced after a visit, because burner size, gas pressure and pipe length differ in every kitchen. The visit is ₹149 and is adjusted in the bill. You get a written quote before work starts, and we plan the job around your busy hours so service is not interrupted.",
  },
  "kitchen-appliance-repair": {
    q: "How much does chimney, geyser or cooking range repair cost?",
    a: "The visit costs ₹149, and that amount is adjusted in your bill if you go ahead. The repair price depends on the brand, the model and the part that has failed, so it is not fixed in advance. The technician checks the appliance at home and gives you a written quote before any work starts.",
  },
}

/** Extra questions for each category page, shown with the questions from its services. */
export const CATEGORY_FAQS: Record<string, Faq[]> = {
  "gas-stove-repair": [
    { q: "What is the total cost to clear a blocked burner?", a: "Clearing a blocked burner is listed at ₹309. Labour is extra, up to ₹299 per appliance, so this job alone comes to ₹608 at most. The ₹149 visit fee is adjusted in that bill. If the technician finds another fault, you hear the price first and decide." },
    { q: "Should I call the brand or an independent technician?", a: "Call the brand first if your stove is under warranty, because an outside repair can end it. Once it is over, you can choose an independent service like ours. We repair all brands but are not an authorised centre." },
    { q: "Do you repair 2, 3 and 4 burner stoves?", a: "Yes, both steel and glass-top stoves. Tell us the number of burners and the brand when you book." },
    { q: "How long does a stove repair take?", a: "A burner, knob or jet usually takes under an hour. Time is shown next to each service on this page." },
    { q: "Do I need to clean the stove before the visit?", a: "No. Turn it off an hour earlier so it is cool, and clear the counter around it." },
  ],
  "gas-hob-repair": [
    { q: "Can you fit a hob or stove I bought online?", a: "Yes. Hob installation costs ₹479 and gas stove installation costs ₹529, with labour included. We connect the gas, check for leaks and show you how the burners work. The counter cut-out must be ready, because we do not cut granite." },
    { q: "Does the warranty cover new parts?", a: "Repairs carry a 2-month warranty for the same problem. New parts follow the warranty given by their maker, which can be different. Ask the technician about the part before you agree to the price." },
    { q: "Why does my hob flame go out when I release the knob?", a: "The safety sensor is dirty or worn, so it does not hold the gas open. Keep the knob pressed for a few seconds. If it still goes out, book a check-up." },
    { q: "Will the glass be removed during repair?", a: "For most internal parts, yes. The technician lifts the glass, does the repair and fits it back. Any crack that is already there is shown to you first." },
  ],
  "gas-pipeline-installation": [
    { q: "What gas checks should I do before moving into a rented flat?", a: "Book a gas safety inspection for ₹149. The technician checks the joints for leaks and looks at the pipe, regulator and valves, and you get a clear list of what to fix. Repairs and parts are extra. It is not a government or gas company certificate." },
    { q: "Do you repair the line before the gas meter?", a: "No. The meter and everything before it belong to your gas company. We work on the line after the meter, and on cylinder lines inside your home." },
    { q: "How long is the gas off during a repair?", a: "Most single-joint repairs take one to two hours, including the pressure test. A new line can take half a day or more." },
    { q: "Can you shift a gas point during a kitchen renovation?", a: "Yes. Call us before the tiles go up, because the pipe route is easier to change at that stage." },
  ],
  "emergency-gas-repair": [
    { q: "What does LPG smell like?", a: "Like rotten eggs or cabbage. Cooking gas has no smell of its own, so the smell is added to warn you about a leak." },
    { q: "Can a gas leak happen when the stove is off?", a: "Yes. If the cylinder or main valve is open, gas can leak from the regulator, the pipe or a joint even when no burner is on. Close the valve at night." },
    { q: "Is it safe to use soapy water to find a leak?", a: "Yes, for a faint smell with no flame nearby. Bubbles show the leak. Never use a match." },
  ],
  "burner-descaling": [
    { q: "Is the visit fee extra when I book cleaning?", a: "No. You pay the listed cleaning price. Spare parts are extra, and only if you agree to them." },
    { q: "What should I do before the technician comes?", a: "Turn the stove off an hour earlier so it is cool, and clear the counter around it." },
  ],
  "commercial-bhatti": [
    { q: "Which commercial equipment do you repair?", a: "Bhattis, Chinese ranges, multi-burner stoves and the gas lines and manifolds that feed them." },
    { q: "Can the repair be done at night?", a: "Tell us your closing time when you book, and we will confirm if a technician is free." },
  ],
  "kitchen-appliance-repair": [
    { q: "Which brands of chimney, geyser and cooking range do you repair?", a: "We work on all brands sold in India. We are independent and not a brand service centre. Send the brand and model when you book, so the technician can check if parts are available before coming." },
    { q: "My appliance is still under warranty. Should I book you?", a: "No, call the brand first. A repair by anyone else can end the brand warranty, and the brand may fix the fault for free. Book us when the warranty is over or the brand says the fault is not covered." },
    { q: "What happens if I do not accept the quote?", a: "You pay only the ₹149 visit fee. No part is changed and no repair is started until you agree to the price. The technician still tells you what is wrong and whether the appliance is safe to use." },
  ],
}

/** Brands we work on, by appliance. We are independent of all of them. */
export const BRANDS: [group: string, names: string[]][] = [
  ["Gas stoves", ["Prestige", "Butterfly", "Glen", "Sunflame", "Pigeon", "Hindware", "Elica", "Faber", "Kaff", "Bajaj", "Lifelong", "Vidiem", "Preethi", "Milton", "Borosil", "Wonderchef"]],
  ["Hobs and chimneys", ["Elica", "Faber", "Glen", "Kaff", "Hindware", "Kutchina", "Bosch", "Siemens", "Hafele", "Whirlpool", "Sunflame", "Prestige", "Inalsa", "Crompton", "IFB", "Carysil"]],
  ["Gas geysers", ["Racold", "Bajaj", "V-Guard", "Havells", "Hindware", "Surya", "Blowhot"]],
  ["Cooking ranges", ["Glen", "Faber", "Kaff", "Elica", "Hindware", "Smeg", "La Germania"]],
]
