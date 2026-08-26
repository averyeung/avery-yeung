"use client"

import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { motion } from "motion/react"
import { SITE } from "@/lib/site"

const SPOTIFY_EMBED_URL = "https://open.spotify.com/embed/track/34aiRTsvHXV0S9zzKbDVn0"
const APPLE_MUSIC_EMBED_URL = "https://embed.music.apple.com/hk/song/%E8%B5%A4%E9%A6%AC%E7%B4%85%E7%BE%8A/6799064435"
const YOUTUBE_MV_URL = "https://www.youtube-nocookie.com/embed/a2beSvdzbEk"

type EmbedCardProps = {
  label: string
  children: React.ReactNode
}

function EmbedCard({ label, children }: EmbedCardProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="border-b border-border px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      {children}
    </div>
  )
}

export function FeaturedSingle() {
  return (
    <section id="single" className="relative scroll-mt-20 border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-14"
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Featured Single 最新單曲</p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight text-balance sm:text-5xl">《赤馬紅羊》</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Stream the new single on Spotify and Apple Music. 立即收聽最新單曲及觀看影片。
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="glow-ring relative aspect-square overflow-hidden rounded-2xl border border-border">
              <Image
                src="/images/chima-hongyang-cover.jpg"
                alt="Album artwork for the single 《赤馬紅羊》 by Avery Yeung"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <a
              href={SITE.hyperfollow}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              Stream on all platforms <ExternalLink className="size-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid content-start gap-5"
          >
            <EmbedCard label="Spotify · 《赤馬紅羊》">
              <iframe
                className="h-[152px] w-full"
                src={SPOTIFY_EMBED_URL}
                title="Listen to 《赤馬紅羊》 by Avery Yeung on Spotify"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </EmbedCard>
            <EmbedCard label="Apple Music · 《赤馬紅羊》">
              <iframe
                className="h-[175px] w-full"
                src={APPLE_MUSIC_EMBED_URL}
                title="Listen to 《赤馬紅羊》 by Avery Yeung on Apple Music"
                allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
                loading="lazy"
                sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation"
              />
            </EmbedCard>
            <EmbedCard label="Official MV · YouTube">
              <div className="aspect-video w-full">
                <iframe
                  className="size-full"
                  src={YOUTUBE_MV_URL}
                  title="《赤馬紅羊》 official music video by Avery Yeung"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </EmbedCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
