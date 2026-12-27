// Makes public/og/**.jpg, one share picture per page. Run "npm run share-images" after changing a name, price, area or photo.
import { registerHooks } from "node:module"
import { existsSync } from "node:fs"
import { mkdir, rm, stat, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { createElement as h } from "react"
import sharp from "sharp"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")

// Lets node read the site's own TypeScript files: "@/lib/x" and "./x" both mean x.ts
registerHooks({
  resolve(spec, context, next) {
    const base = spec.startsWith("@/") ? join(root, spec.slice(2)) : spec.startsWith("./") && context.parentURL?.endsWith(".ts") ? join(dirname(fileURLToPath(context.parentURL)), spec) : null
    if (base && existsSync(`${base}.ts`)) return next(pathToFileURL(`${base}.ts`).href, context)
    return next(spec, context)
  },
})

const { PAGES, shareFile } = await import(pathToFileURL(join(root, "lib/pages.ts")).href)
const { ImageResponse } = await import("next/og.js")

const css = await (await fetch("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700&family=Inter:wght@500")).text()
const [display, text] = await Promise.all([...css.matchAll(/url\((.*?)\)/g)].map(async ([, url]) => (await fetch(url)).arrayBuffer()))
const fonts = [{ name: "Display", data: display, weight: 700 }, { name: "Text", data: text, weight: 500 }]

const FLAME = "M25.5 3.5C27 11.5 39 17 39 30.2A15 14.8 0 0 1 9 30.2C9 23.6 12.4 19.3 15.6 15.7C16.2 18.7 17.5 20.6 19.7 21.3C23 17.2 22.7 10 25.5 3.5Z"
const SPANNER = "M21.2 21.87A7.2 7.2 0 0 0 21 35.04V46H27V35.04A7.2 7.2 0 0 0 26.8 21.87V28.5A2.8 2.8 0 0 1 21.2 28.5Z"

const photos = {}
const photo = (name) => (photos[name] ??= sharp(join(root, `public/images/services/${name}.webp`)).resize(540, 630, { position: name === "hero-technician" ? "left" : "centre" }).toBuffer())

const box = (style, ...children) => h("div", { style: { display: "flex", ...style } }, ...children)

async function draw(path, page) {
  const size = page.title.length > 34 ? 58 : page.title.length > 24 ? 66 : 76
  const words = box({ width: 660, height: 630, background: "#F8F5F0", fontFamily: "Text", color: "#13233A" },
    box({ width: 660, height: 630, flexDirection: "column", justifyContent: "space-between", padding: "56px 48px 56px 64px" },
      box({ alignItems: "center" },
        h("svg", { width: 68, height: 68, viewBox: "0 0 48 48" }, h("rect", { width: 48, height: 48, rx: 13, fill: "#13233A" }), h("path", { d: FLAME, fill: "#FF7A3D" }), h("path", { d: SPANNER, fill: "#13233A" })),
        box({ marginLeft: 18, fontFamily: "Display", fontSize: 36 }, "Gas Repair", box({ marginLeft: 10, color: "#C8440C" }, "Wale"))),
      box({ flexDirection: "column" },
        box({ fontFamily: "Display", fontSize: size, lineHeight: 1.08, letterSpacing: -1.5 }, page.title),
        box({ flexDirection: "column", marginTop: 24, fontSize: 30, lineHeight: 1.4, color: "#4A5566" }, ...page.line.split("\n").map((l) => box({}, l)))),
      box({ alignSelf: "flex-start", background: "#C8440C", color: "#fff", borderRadius: 999, padding: "16px 32px", fontSize: 32 }, page.tag)))
  const png = Buffer.from(await new ImageResponse(words, { width: 660, height: 630, fonts }).arrayBuffer())
  const file = join(root, "public", shareFile(path))
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#F8F5F0" } }).composite([{ input: png, left: 0, top: 0 }, { input: await photo(page.photo), left: 660, top: 0 }]).jpeg({ quality: 82, mozjpeg: true }).toBuffer())
  return (await stat(file)).size
}

await rm(join(root, "public/og"), { recursive: true, force: true })
const sizes = []
for (const [path, page] of Object.entries(PAGES)) sizes.push(await draw(path, page))
console.log(`${sizes.length} pictures, largest ${Math.round(Math.max(...sizes) / 1024)} KB, total ${(sizes.reduce((a, b) => a + b) / 1048576).toFixed(1)} MB`)
