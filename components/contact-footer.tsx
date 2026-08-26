"use client"

import { type FormEvent, useState } from "react"
import { Check, Globe, LoaderCircle, Mail, MessageCircle, Send } from "lucide-react"
import { motion } from "motion/react"
import { InstagramIcon, YoutubeIcon } from "@/components/social-icons"
import { SITE, WHATSAPP_URL } from "@/lib/site"

const services = [
  "Songwriting 作曲",
  "Lyrics Writing 填詞",
  "Music Arrangement 編曲",
  "Vocal Coaching 歌唱教學",
  "Studio Rental 錄音室租賃",
  "Venue Rental 場地租賃",
  "Competition Judging 歌唱比賽評判",
  "Other / Collaboration",
]

const socials = [
  { icon: InstagramIcon, label: "@avery.yth", href: SITE.instagram },
  { icon: YoutubeIcon, label: "@AMIHK605", href: SITE.youtube },
  { icon: Globe, label: "www.ami-hk.com", href: SITE.institute },
]

type SubmitStatus = "idle" | "submitting" | "success" | "error"

export function ContactFooter() {
  const [status, setStatus] = useState<SubmitStatus>("idle")
  const [error, setError] = useState("")

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus("submitting")
    setError("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          service: data.get("service"),
          message: data.get("message"),
          botcheck: data.get("botcheck"),
        }),
      })
      const result = (await response.json()) as { message?: string }

      if (!response.ok) throw new Error(result.message || "Your message could not be sent.")

      form.reset()
      setStatus("success")
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Your message could not be sent.")
      setStatus("error")
    }
  }

  return (
    <footer id="contact" className="relative scroll-mt-20 overflow-hidden border-t border-border py-20 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Contact 聯絡</p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-balance sm:text-5xl">Let&apos;s make something · 一起創作</h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
              For bookings, collaborations, lessons and studio inquiries. 歡迎預約、合作及課程查詢。
            </p>

            <div className="mt-8 flex flex-col gap-4">
              <a href={`mailto:${SITE.email}`} className="group flex items-center gap-3 text-foreground/90 transition-colors hover:text-primary">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-wider text-muted-foreground">Commercial booking</span>
                  <span className="break-all sm:break-normal">{SITE.email}</span>
                </span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-foreground/90 transition-colors hover:text-primary"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MessageCircle className="size-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-muted-foreground">WhatsApp booking</span>
                  {SITE.phoneDisplay}
                </span>
              </a>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-medium text-[#071d0f] transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="size-5" /> Chat with Avery on WhatsApp
            </a>

            <div className="mt-8 flex flex-wrap gap-3">
              {socials.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-foreground/90 transition-colors hover:border-primary hover:text-primary"
                  >
                    <Icon className="size-4" /> {social.label}
                  </a>
                )
              })}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-border bg-card p-5 sm:p-7"
          >
            <div className="flex flex-col gap-5">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="botcheck">Leave this field empty</label>
                <input id="botcheck" name="botcheck" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm text-muted-foreground">Name *</label>
                <input
                  id="name"
                  name="name"
                  required
                  maxLength={100}
                  autoComplete="name"
                  className="rounded-lg border border-border bg-secondary/40 px-4 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                  placeholder="Your name"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm text-muted-foreground">Email *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  className="rounded-lg border border-border bg-secondary/40 px-4 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                  placeholder="you@example.com"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="service" className="text-sm text-muted-foreground">Service requested *</label>
                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  className="rounded-lg border border-border bg-secondary/40 px-4 py-2.5 text-foreground outline-none transition-colors focus:border-primary"
                >
                  <option value="" disabled>Select a service</option>
                  {services.map((service) => <option key={service} value={service}>{service}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm text-muted-foreground">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  maxLength={5000}
                  rows={5}
                  className="resize-y rounded-lg border border-border bg-secondary/40 px-4 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                  placeholder="Tell me about your project or inquiry…"
                />
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <><LoaderCircle className="size-4 animate-spin" /> Sending…</>
                ) : status === "success" ? (
                  <><Check className="size-4" /> Message sent</>
                ) : (
                  <><Send className="size-4" /> Send inquiry</>
                )}
              </button>
              {status === "success" && (
                <p role="status" className="text-sm text-emerald-400">Thank you. Your inquiry has been sent to Avery.</p>
              )}
              {status === "error" && (
                <p role="alert" className="text-sm text-red-400">
                  {error} You can also email <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
                </p>
              )}
            </div>
          </motion.form>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-center text-sm text-muted-foreground sm:flex-row sm:text-left">
          <span className="font-serif text-base text-foreground">Avery Yeung <span className="text-muted-foreground">楊庭軒</span></span>
          <span>© {new Date().getFullYear()} Avery Music Institute. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
