import { Biography } from "@/components/biography"
import { ContactFooter } from "@/components/contact-footer"
import { FeaturedSingle } from "@/components/featured-single"
import { Hero } from "@/components/hero"
import { InstagramFeed } from "@/components/instagram-feed"
import { Services } from "@/components/services"
import { SiteNav } from "@/components/site-nav"
import { getSiteUrl, SITE } from "@/lib/site"

export default function Page() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Avery Yeung",
    alternateName: "楊庭軒",
    url: getSiteUrl(),
    image: new URL("/images/avery-guitar-crossed.jpg", getSiteUrl()).toString(),
    email: `mailto:${SITE.email}`,
    jobTitle: ["Music Producer", "Songwriter", "Vocal Coach"],
    sameAs: [SITE.instagram, SITE.youtube, SITE.institute],
    worksFor: { "@type": "Organization", name: "Avery Music Institute", url: SITE.institute },
    knowsAbout: ["Music production", "Songwriting", "Vocal coaching", "Studio recording"],
  }

  return (
    <main className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <SiteNav />
      <Hero />
      <FeaturedSingle />
      <Services />
      <Biography />
      <InstagramFeed />
      <ContactFooter />
    </main>
  )
}
