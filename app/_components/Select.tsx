"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import { Check, ChevronDown, Search } from "lucide-react"

export interface Choice {
  value: string
  label: string
  /** Small second line */
  sub?: string
  icon?: ReactNode
  /** Options with the same group sit under one heading. Keep them next to each other. */
  group?: string
  /** Extra words the search box should match */
  keywords?: string
}

interface Props {
  id: string
  /** Field name, so the form can move focus here on an error. The value itself lives in the parent. */
  name: string
  label: string
  value: string
  onChange: (value: string, label: string) => void
  choices: Choice[]
  /** Shown while value is "". Without it, the choice with value "" is shown. */
  placeholder?: string
  icon?: ReactNode
  /** Adds a search box with this hint */
  search?: string
  disabled?: boolean
  invalid?: boolean
  describedBy?: string
}

/** Dropdown in the site's own style. Works with touch, mouse, keyboard and screen readers. */
export function Select({ id, name, label, value, onChange, choices, placeholder, icon, search, disabled, invalid, describedBy }: Props) {
  const listId = useId()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  const selected = value || !placeholder ? choices.find((c) => c.value === value) : undefined
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = words.length ? choices.filter((c) => words.every((w) => `${c.label} ${c.sub ?? ""} ${c.group ?? ""} ${c.keywords ?? ""}`.toLowerCase().includes(w))) : choices

  function show() {
    setQuery("")
    setActive(selected ? choices.indexOf(selected) : 0)
    setOpen(true)
  }
  function hide(refocus = true) {
    setOpen(false)
    if (refocus) trigger.current?.focus()
  }
  function pick(c?: Choice) {
    if (!c) return
    onChange(c.value, c.label)
    hide()
  }

  useEffect(() => {
    if (!open) return
    const p = panel.current
    // On a phone, focusing the search box would push the keyboard over the list. Focus the list there.
    const touch = window.matchMedia("(pointer: coarse)").matches
    const box = p?.querySelector<HTMLElement>("input")
    const target = box && !touch ? box : p?.querySelector<HTMLElement>("[role=listbox]")
    target?.focus({ preventScroll: true })
    p?.scrollIntoView({ block: "nearest" })
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener("pointerdown", onDown)
    return () => document.removeEventListener("pointerdown", onDown)
  }, [open])

  // Keep the highlighted row in view, moving only the list and not the page.
  useEffect(() => {
    const row = panel.current?.querySelector<HTMLElement>("[data-active]")
    const list = row?.closest<HTMLElement>("[role=listbox]")
    if (!row || !list) return
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop - 8
    else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight + 8
  }, [active, open])

  function onKey(e: KeyboardEvent) {
    const last = shown.length - 1
    const typing = (e.target as Element).tagName === "INPUT"
    const move = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), ...(typing ? {} : { Home: 0, End: last }) }[e.key]
    if (move !== undefined) setActive(move)
    else if (e.key === "Enter" || (e.key === " " && !typing)) pick(shown[active])
    // Without preventDefault, Escape would also close the booking popup around this field.
    else if (e.key === "Escape") hide()
    else if (e.key === "Tab") return setOpen(false)
    else if (!typing && /^[a-z0-9]$/i.test(e.key)) {
      const hit = shown.findIndex((c, i) => i > active && c.label.toLowerCase().startsWith(e.key.toLowerCase()))
      return setActive(hit >= 0 ? hit : Math.max(0, shown.findIndex((c) => c.label.toLowerCase().startsWith(e.key.toLowerCase()))))
    } else return
    e.preventDefault()
    e.stopPropagation()
  }

  const focusProps = { "aria-controls": listId, "aria-activedescendant": shown[active] ? `${listId}-${active}` : undefined }

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        id={id}
        name={name}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        disabled={disabled}
        data-ev="dropdown_open"
        onClick={() => (open ? hide() : show())}
        onKeyDown={(e) => {
          if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            e.preventDefault()
            show()
          }
        }}
        className={`field flex items-center gap-3 text-left ${open ? "field-on" : ""}`}
      >
        <span className="shrink-0 text-flame">{selected?.icon ?? icon}</span>
        <span className={`min-w-0 flex-1 truncate ${selected ? "font-semibold" : "text-body"}`}>{selected?.label ?? placeholder}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-body transition-transform ${open ? "rotate-180 !text-flame" : ""}`} aria-hidden />
      </button>

      {open && (
        <div ref={panel} onKeyDown={onKey} className="absolute inset-x-0 top-full z-20 mt-1.5 animate-drop scroll-mb-28 overflow-hidden rounded-2xl border border-line bg-white shadow-menu lg:scroll-mb-4">
          {search && (
            <div className="relative border-b border-line bg-cream p-2">
              <Search className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-body" aria-hidden />
              <input
                type="text"
                role="combobox"
                aria-expanded
                aria-autocomplete="list"
                aria-label={`Search ${label.toLowerCase()}`}
                {...focusProps}
                placeholder={search}
                autoComplete="off"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActive(0)
                }}
                className="h-11 w-full rounded-xl border border-line bg-white pl-10 pr-3 text-base placeholder:text-body focus:border-flame focus:outline-none sm:text-[0.95rem]"
              />
            </div>
          )}
          <ul id={listId} role="listbox" aria-label={label} tabIndex={-1} {...(search ? {} : { "aria-activedescendant": focusProps["aria-activedescendant"] })} className="relative max-h-64 overflow-y-auto overscroll-contain p-1.5 focus:outline-none">
            {shown.map((c, i) => {
              const on = c.value === value && c === selected
              return [
                c.group && c.group !== shown[i - 1]?.group && <li key={`g-${c.group}`} role="presentation" className="px-3 pb-1 pt-3 text-xs font-semibold text-body">{c.group}</li>,
                <li
                  key={c.value || "none"}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={on}
                  data-active={i === active || undefined}
                  onPointerMove={() => i !== active && setActive(i)}
                  onClick={() => pick(c)}
                  className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 ${on ? "bg-flame-tint" : i === active ? "bg-cream" : ""}`}
                >
                  {c.icon && <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${on ? "bg-flame text-white" : "bg-flame-tint text-flame"}`}>{c.icon}</span>}
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug">{c.label}</span>
                    {c.sub && <span className="block truncate text-sm text-body">{c.sub}</span>}
                  </span>
                  {on && <Check className="h-5 w-5 shrink-0 text-flame" aria-hidden />}
                </li>,
              ]
            })}
            {!shown.length && <li role="presentation" className="px-3 py-6 text-center text-sm text-body">Nothing found. Try another word.</li>}
          </ul>
        </div>
      )}
    </div>
  )
}
