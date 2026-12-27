import {
  BadgeCheck, Cable, CalendarCheck, ChefHat, CircleDot, ClipboardCheck, Cog, CookingPot, Cylinder, Disc3, Factory, Flame, Grid2x2,
  Hammer, Heater, CloudFog, Fan, Microwave, ShowerHead, Soup, SquareDashed, Layers, Pipette, RefreshCw, Route, ScanSearch, Settings2, Siren, Sparkles, Spline, Wrench, Zap, type LucideIcon,
} from "lucide-react"

/** Icon for each category slug and service id. */
const ICONS: Record<string, LucideIcon> = {
  "gas-stove-repair": Flame,
  "gas-hob-repair": Heater,
  "burner-descaling": Sparkles,
  "gas-pipeline-installation": Spline,
  "emergency-gas-repair": Siren,
  "commercial-bhatti": ChefHat,
  "kitchen-appliance-repair": Fan,

  "gas-stove-check-up": ClipboardCheck,
  "stove-minor-repair": Wrench,
  "stove-burner-replacement": Flame,
  "stove-gas-valve-replacement": Settings2,
  "stove-mixing-tube": Pipette,
  "stove-nozzle-and-jet": CircleDot,
  "stove-knob-replacement": Disc3,
  "stove-stand-tray-legs": Grid2x2,

  "hob-check-up": ClipboardCheck,
  "hob-auto-ignition-repair": Zap,
  "hob-jet-and-minor-repair": Wrench,
  "hob-gas-valve-replacement": Settings2,
  "hob-burner-replacement": Flame,
  "hob-burner-ring-cap": Layers,
  "hob-pipe-and-tube-replacement": Pipette,
  "hob-installation": Hammer,

  "gas-stove-cleaning": Flame,
  "hob-cleaning": Heater,

  "gas-pipeline-repair": Spline,
  "gas-pipe-replacement": Cable,
  "lpg-to-png-conversion": RefreshCw,
  "copper-gas-pipeline": Route,
  "gas-safety-inspection": BadgeCheck,

  "gas-leak-check": ScanSearch,
  "regulator-and-hose-check": Cylinder,

  "commercial-stove-repair": CookingPot,
  "commercial-gas-line": Factory,
  "commercial-maintenance": CalendarCheck,

  "chimney-repair": CloudFog,
  "gas-geyser-repair": ShowerHead,
  "cooking-range-repair": Microwave,
  "glass-top-replacement": SquareDashed,
  "pressure-cooker-repair": Soup,
}

export function ServiceIcon({ id, className = "h-5 w-5" }: { id: string; className?: string }) {
  const Icon = ICONS[id] ?? Cog
  return <Icon className={className} aria-hidden />
}
