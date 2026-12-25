import Link from "next/link"
import { CATEGORIES } from "@/data/catalog"

export default function NotFound() {
  return (
    <div className="wrap max-w-2xl py-16 text-center">
      <p className="font-display text-7xl font-extrabold text-flame">404</p>
      <h1 className="h1">We could not find this page</h1>
      <p className="mt-3 text-lg text-body">The link may be old. Try one of these instead.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">{CATEGORIES.map((c) => <Link key={c.slug} href={`/services/${c.slug}`} className="btn-line">{c.name}</Link>)}</div>
      <Link href="/" className="link mt-8 inline-block">Go to the home page</Link>
    </div>
  )
}
