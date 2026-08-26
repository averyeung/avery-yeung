import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Inter, Noto_Sans_TC, Noto_Serif_TC, Playfair_Display } from "next/font/google"
import { getSiteUrl, SITE } from "@/lib/site"
import "./globals.css"

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const notoSansTC = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-tc",
  display: "swap",
})
const notoSerifTC = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-serif-tc",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: SITE.title,
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: "Avery Music Institute",
  keywords: [
    "Avery Yeung",
    "楊庭軒",
    "赤馬紅羊",
    "Hong Kong music producer",
    "songwriter",
    "vocal coach",
    "music studio rental",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: SITE.title,
    description: SITE.description,
    siteName: SITE.name,
    locale: "en_HK",
    alternateLocale: ["zh_HK"],
    images: [
      {
        url: "/images/avery-guitar-crossed.jpg",
        width: 4000,
        height: 6000,
        alt: "Avery Yeung 楊庭軒 performing with a guitar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/images/avery-guitar-crossed.jpg"],
  },
  robots: { index: true, follow: true },
  other: {
    "instagram:creator": "@avery.yth",
    "youtube:channel": SITE.youtube,
  },
}

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#231314" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-HK"
      className={`dark bg-background ${playfair.variable} ${inter.variable} ${notoSansTC.variable} ${notoSerifTC.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
