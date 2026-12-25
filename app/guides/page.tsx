import { BookOpen } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { GuideCards } from "../_components/Answers"
import { CtaBand } from "../_components/Sections"
import { Crumbs, Eyebrow } from "../_components/ui"

export const metadata = pageMeta("Gas Stove, Hob and Gas Pipe Guides | Gas Repair Wale", "Short answers to common gas stove and hob problems: yellow flame, low flame, no spark, gas smell, old pipe and moving from LPG to PNG.", "/guides")

export default function GuidesPage() {
  return (
    <>
      <div className="border-b border-line bg-cream"><div className="wrap py-8 sm:py-12">
        <Crumbs items={[["Guides", "/guides"]]} />
        <Eyebrow icon={BookOpen}>Guides</Eyebrow>
        <h1 className="h1">Gas stove and hob problems, <span className="text-flame">explained</span></h1>
        <p className="mt-4 max-w-2xl text-lg text-body">See what is wrong, what you can safely fix yourself and when a technician should look at it.</p>
      </div></div>
      <div className="wrap py-12 sm:py-16"><h2 className="sr-only">All guides</h2><GuideCards /></div>
      <CtaBand />
    </>
  )
}
