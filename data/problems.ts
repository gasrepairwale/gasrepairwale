/** "What you see → likely cause → what to book" table on each category page. `service` is an id in the same category. */
export interface Problem {
  sign: string
  cause: string
  service: string
}

/** The most common signs from all categories, for people who do not know what to book. */
export const START_HERE: [category: string, sign: string][] = [
  ["gas-stove-repair", "Flame is low on one burner"],
  ["gas-stove-repair", "Yellow flame and black vessels"],
  ["gas-stove-repair", "Knob is hard to turn"],
  ["gas-hob-repair", "No spark when you press the knob"],
  ["gas-pipeline-installation", "All burners are low together"],
  ["emergency-gas-repair", "Smell near the cylinder"],
]

export const PROBLEMS: Record<string, Problem[]> = {
  "gas-stove-repair": [
    { sign: "Flame is low on one burner", cause: "Jet or burner holes are blocked by spilled food", service: "stove-minor-repair" },
    { sign: "Yellow flame and black vessels", cause: "Mixing tube is blocked or rusted, so too little air gets in", service: "stove-mixing-tube" },
    { sign: "Knob is hard to turn", cause: "Gas valve has dried out or is worn", service: "stove-gas-valve-replacement" },
    { sign: "Knob turns but the gas does not", cause: "Knob is cracked inside and slips on the pin", service: "stove-knob-replacement" },
    { sign: "Flame lifts or burns on one side", cause: "Burner head is bent, cracked or worn out", service: "stove-burner-replacement" },
  ],
  "gas-hob-repair": [
    { sign: "No spark when you press the knob", cause: "Battery is flat, or a wire or microswitch has failed", service: "hob-auto-ignition-repair" },
    { sign: "Clicking does not stop", cause: "Moisture or a stuck microswitch", service: "hob-auto-ignition-repair" },
    { sign: "Flame goes out when you release the knob", cause: "Safety part of the gas valve is not holding", service: "hob-check-up" },
    { sign: "Low or uneven flame", cause: "Jet is blocked or the wrong size for your gas", service: "hob-jet-and-minor-repair" },
    { sign: "Ring cap is warped or chipped", cause: "Heat damage, so gas escapes unevenly", service: "hob-burner-ring-cap" },
  ],
  "burner-descaling": [
    { sign: "Flame is uneven on a gas stove", cause: "Spilled food has dried inside the burner holes", service: "gas-stove-cleaning" },
    { sign: "Grease under the stove or on the trays", cause: "Oil has collected where a cloth cannot reach", service: "gas-stove-cleaning" },
    { sign: "Hob burners are sticky or slow to light", cause: "Spills have dried on the jets and ignition pins", service: "hob-cleaning" },
  ],
  "gas-pipeline-installation": [
    { sign: "Gas smell along the wall or cabinet", cause: "A joint in the line is leaking. Close the valve and call us", service: "gas-pipeline-repair" },
    { sign: "All burners are low together", cause: "Pipe is bent or blocked, or the valve is half shut", service: "gas-pipeline-repair" },
    { sign: "Green or rusty marks on the pipe", cause: "Corrosion near a sink or a damp wall", service: "gas-pipeline-repair" },
    { sign: "Rubber hose is stiff or cracked", cause: "Hose is old or past the date printed on it", service: "gas-pipe-replacement" },
    { sign: "Weak flame after moving to piped gas", cause: "Stove still has LPG jets", service: "lpg-to-png-conversion" },
  ],
  "emergency-gas-repair": [
    { sign: "Smell near the cylinder", cause: "Regulator washer is worn or the regulator is not seated. Close the valve and call us", service: "regulator-and-hose-check" },
    { sign: "Hissing sound", cause: "Regulator is loose or the hose has come off the nozzle", service: "regulator-and-hose-check" },
    { sign: "Smell only when the stove is on", cause: "Leak at the stove valve or mixing tube", service: "gas-leak-check" },
    { sign: "Smell that comes and goes", cause: "Small leak at a pipe joint or an old hose", service: "gas-leak-check" },
  ],
  "commercial-bhatti": [
    { sign: "Bhatti flame is weak in rush hours", cause: "Line pressure drops or jets are blocked", service: "commercial-stove-repair" },
    { sign: "Burner goes out by itself", cause: "Pilot, valve or air setting has a fault", service: "commercial-stove-repair" },
    { sign: "Manifold valve leaks or is stuck", cause: "Valve seat is worn", service: "commercial-gas-line" },
    { sign: "The same burner fails again and again", cause: "No regular service, so small faults grow", service: "commercial-maintenance" },
  ],
  "kitchen-appliance-repair": [
    { sign: "Chimney runs but smoke stays in the kitchen", cause: "Filters or fan are full of grease, or the duct is bent", service: "chimney-repair" },
    { sign: "Oil drips from the chimney", cause: "Filter is soaked or the oil tray is full", service: "chimney-repair" },
    { sign: "Gas geyser does not light", cause: "Battery is weak, water flow is low or the water filter is blocked", service: "gas-geyser-repair" },
    { sign: "Oven stays cold but the top burners work", cause: "Oven igniter, safety valve or heating element has failed", service: "cooking-range-repair" },
    { sign: "Stove or hob glass has a crack", cause: "A knock or repeated heating. Close the gas and stop using it", service: "glass-top-replacement" },
    { sign: "Cooker leaks steam and does not whistle", cause: "Gasket is worn, or the vent is blocked", service: "pressure-cooker-repair" },
  ],
}
