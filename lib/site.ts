export const SITE = {
  name: "Avery Yeung 楊庭軒",
  title: "Avery Yeung 楊庭軒 | Official Website & Music Producer",
  description:
    "Official page for Avery Yeung. Stream new single 《赤馬紅羊》, music production, songwriting, vocal coaching, and studio rentals.",
  email: "averymusicinstitute@gmail.com",
  phoneDisplay: "+852 6200 0423",
  phoneRaw: "85262000423",
  hyperfollow: "https://distrokid.com/hyperfollow/averyyeung/0o0zJugkhDU",
  instagram: "https://www.instagram.com/avery.yth/",
  youtube: "https://www.youtube.com/@AMIHK605",
  institute: "https://www.ami-hk.com",
} as const

export const WHATSAPP_MESSAGE =
  "Hello Avery, I'd like to inquire about your music services / booking."

export const WHATSAPP_URL = `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "https://avery-yth.com"
}
