"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { Sparkles, Play, ArrowRight } from "lucide-react"
import { SITE } from "@/lib/site"

const STREAM_URL = SITE.hyperfollow

export function Hero() {
  const scrollToServices = () => {
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      {/* Blended portrait — fades into the background */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%]"
      >
        <Image
          src="/images/avery-guitar-hero.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover opacity-40 mix-blend-luminosity lg:opacity-60"
          style={{
            objectPosition: "center 20%",
            WebkitMaskImage:
              "radial-gradient(120% 120% at 78% 30%, #000 30%, transparent 72%), linear-gradient(to left, #000 40%, transparent 92%)",
            maskImage:
              "radial-gradient(120% 120% at 78% 30%, #000 30%, transparent 72%), linear-gradient(to left, #000 40%, transparent 92%)",
            WebkitMaskComposite: "source-in",
            maskComposite: "intersect",
          }}
          priority
        />
        {/* Recolor the portrait toward the crimson theme + fade bottom into bg */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/30 to-transparent" />
        <div className="absolute inset-0 bg-primary/15 mix-blend-color" />
      </motion.div>

      {/* Ambient glow backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/4 size-[42rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 size-[28rem] rounded-full bg-accent/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex max-w-2xl flex-col items-start"
        >
          <motion.a
            href={STREAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="group inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm text-foreground transition-colors hover:bg-primary/20"
          >
            <Sparkles className="size-3.5 text-primary" />
            <span>New Single Out Now:</span>
            <span className="font-medium text-primary">《赤馬紅羊》</span>
            <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-8 max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight text-balance sm:text-6xl md:text-7xl"
          >
            Avery Yeung
            <span className="ml-3 text-3xl text-muted-foreground sm:text-4xl md:text-5xl">楊庭軒</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-lg text-foreground/80 sm:text-xl"
          >
            Music Producer · Songwriter · Vocal Coach
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-4 max-w-xl text-pretty text-muted-foreground leading-relaxed"
          >
            Founder &amp; Executive Director of Avery Music Institute — crafting songs, shaping voices, and producing
            live experiences across Hong Kong and beyond.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={STREAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-ring inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              <Play className="size-4 fill-current" />
              Stream 《赤馬紅羊》
            </a>
            <button
              onClick={scrollToServices}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-3 font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Work With Me
              <ArrowRight className="size-4" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
