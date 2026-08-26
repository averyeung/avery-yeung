"use client"

import { useEffect, useState } from "react"
import { Music4 } from "lucide-react"

const links = [
  { label: "Single 新歌", href: "#single" },
  { label: "Services 服務", href: "#services" },
  { label: "About 簡介", href: "#about" },
  { label: "Instagram 動態", href: "#instagram" },
  { label: "Contact 聯絡", href: "#contact" },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-border bg-background/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex items-center gap-2"
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Music4 className="size-4" />
          </span>
          <span className="font-serif text-lg tracking-tight">
            Avery Yeung<span className="ml-1.5 text-sm text-muted-foreground">楊庭軒</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollTo("#contact")}
          className="rounded-full border border-border px-4 py-1.5 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          Get in touch
        </button>
      </nav>
    </header>
  )
}
