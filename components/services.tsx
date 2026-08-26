"use client"

import { motion } from "motion/react"
import {
  Music,
  PenLine,
  SlidersHorizontal,
  Mic2,
  Disc3,
  Building2,
  Gavel,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react"

type Service = {
  icon: LucideIcon
  title: string
  zh: string
  desc: string
}

const services: Service[] = [
  { icon: Music, title: "Songwriting", zh: "作曲", desc: "Original compositions and toplines tailored to your artist identity and story." },
  { icon: PenLine, title: "Lyrics Writing", zh: "填詞", desc: "Cantonese, Mandarin and English lyrics that sit naturally with melody and meaning." },
  { icon: SlidersHorizontal, title: "Music Arrangement", zh: "編曲", desc: "Full arrangements and productions — from intimate acoustic to cinematic scale." },
  { icon: Mic2, title: "Vocal Coaching", zh: "歌唱教學", desc: "One-on-one technique, performance and audition coaching for all levels." },
  { icon: Disc3, title: "Studio Rental", zh: "錄音室租賃", desc: "Professional recording studio available for sessions, tracking and mixing." },
  { icon: Building2, title: "Venue Rental", zh: "場地租賃", desc: "Flexible space for rehearsals, workshops, showcases and private events." },
  { icon: Gavel, title: "Competition Judging", zh: "歌唱比賽評判", desc: "Experienced adjudication and chief-judging for vocal competitions and events." },
]

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-20 border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Services 服務</p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight text-balance sm:text-5xl">
            Music services · 音樂服務
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
            End-to-end creative and educational services — from the first note to the final performance. 創作、教學及場地服務。
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 flex items-baseline gap-2 font-serif text-xl">
                  {s.title}
                  <span className="text-sm text-muted-foreground">{s.zh}</span>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-foreground"
                >
                  Inquire Service
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
