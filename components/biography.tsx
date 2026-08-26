"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { Award, Trophy, Music2, Users } from "lucide-react"

const highlights = [
  'Chief Judge 總評判 — "That\'s Life Vocal Competition"',
  'Chief Judge 總評判 — "Voice Craftsman 2025"',
  "1st Runner-up 亞軍 — 6th BNI Singing Competition 2026",
  "Organizer 主辦人 — German Brass China Tour 2024",
]

const qualifications = [
  "University of Hong Kong — Master of Education 香港大學教育碩士",
  "Berklee College of Music — Master 伯克利音樂學院碩士",
  "University of Warwick — Accounting & Finance 華威大學會計與金融",
  "Rockschool Grade 8 Popular Vocals 流行聲樂八級",
]

const roles = [
  { icon: Music2, label: "Producer & Educator · 製作人及教育工作者" },
  { icon: Users, label: "President, Tsuen Wan Lions Club · 荃灣獅子會會長" },
  { icon: Users, label: "Vice Chairman, Shanghai–Hong Kong Youth Association · 滬港青年會副主席" },
]

export function Biography() {
  return (
    <section id="about" className="relative scroll-mt-20 border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Biography 個人簡介</p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-balance sm:text-5xl">
              Producer, educator &amp; community leader · 製作人、教育工作者及社區領袖
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-foreground/80">
              Avery Yeung (楊庭軒) is a Hong Kong–based music producer, songwriter and vocal coach, and the founder and
              executive director of Avery Music Institute. His work spans composition, arrangement and artist
              development, alongside an active role in the community.
            </p>
            <p lang="zh-Hant" className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              香港音樂製作人、創作人及歌唱導師，創辦 Avery Music Institute，並積極參與社區服務。
            </p>

            <div className="mt-8 flex flex-col gap-3">
              {roles.map((r) => {
                const Icon = r.icon
                return (
                  <div key={r.label} className="flex items-center gap-3 text-sm text-foreground/90">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-4" />
                    </span>
                    {r.label}
                  </div>
                )
              })}
            </div>

            <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl border border-border">
              <Image
                src="/images/avery-piano-live.jpg"
                alt="Avery Yeung performing live at a piano while singing"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border sm:aspect-[5/4]">
              <Image
                src="/images/avery-portrait.jpg"
                alt="Portrait of Avery Yeung"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover object-top"
              />
            </div>

            <div className="rounded-2xl border border-border bg-card p-7">
              <h3 className="flex items-center gap-2 font-serif text-xl">
                <Trophy className="size-5 text-accent" />
                Highlights
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85">
                    <Award className="mt-0.5 size-4 shrink-0 text-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-7">
              <h3 className="flex items-center gap-2 font-serif text-xl">
                <Music2 className="size-5 text-accent" />
                Qualifications
              </h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {qualifications.map((q) => (
                  <span
                    key={q}
                    className="rounded-full border border-border bg-secondary/50 px-3.5 py-1.5 text-sm text-foreground/85"
                  >
                    {q}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
