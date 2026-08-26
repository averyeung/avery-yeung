import { ExternalLink } from "lucide-react"
import { InstagramIcon } from "@/components/social-icons"
import { SITE } from "@/lib/site"

type InstagramPost = {
  id: string
  caption?: string
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM"
  media_url?: string
  permalink: string
  thumbnail_url?: string
  timestamp: string
}

type InstagramResponse = {
  data?: InstagramPost[]
}

async function getLatestPosts() {
  const userId = process.env.INSTAGRAM_USER_ID
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN

  if (!userId || !accessToken) return []

  const url = new URL(`https://graph.instagram.com/v25.0/${encodeURIComponent(userId)}/media`)
  url.searchParams.set(
    "fields",
    "id,caption,media_type,media_url,permalink,thumbnail_url,timestamp",
  )
  url.searchParams.set("limit", "3")
  url.searchParams.set("access_token", accessToken)

  try {
    const response = await fetch(url, { next: { revalidate: 3600 } })
    if (!response.ok) return []
    const result = (await response.json()) as InstagramResponse
    return result.data?.slice(0, 3) ?? []
  } catch {
    return []
  }
}

export async function InstagramFeed() {
  const posts = await getLatestPosts()

  return (
    <section id="instagram" className="scroll-mt-20 border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Instagram 最新動態</p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-balance sm:text-5xl">Latest from @avery.yth</h2>
          </div>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-primary hover:text-primary"
          >
            <InstagramIcon className="size-4" /> Follow on Instagram <ExternalLink className="size-3.5" />
          </a>
        </div>

        {posts.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const imageUrl = post.media_type === "VIDEO" ? post.thumbnail_url : post.media_url
              return (
                <a
                  key={post.id}
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/60"
                >
                  {imageUrl && (
                    <div className="aspect-square overflow-hidden bg-secondary">
                      {/* Instagram CDN URLs expire and therefore cannot use the static Next Image allowlist. */}
                      <img
                        src={imageUrl}
                        alt={post.caption?.slice(0, 120) || "Instagram post by Avery Yeung"}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {post.caption || "View this post on Instagram"}
                    </p>
                    <time className="mt-3 block text-xs text-muted-foreground/70" dateTime={post.timestamp}>
                      {new Intl.DateTimeFormat("en-HK", { dateStyle: "medium" }).format(new Date(post.timestamp))}
                    </time>
                  </div>
                </a>
              )
            })}
          </div>
        ) : (
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 p-8 text-center transition-colors hover:border-primary/60"
          >
            <InstagramIcon className="size-8 text-primary" />
            <span className="mt-4 font-serif text-xl">See Avery&apos;s latest posts</span>
            <span className="mt-2 text-sm text-muted-foreground">Follow @avery.yth on Instagram</span>
          </a>
        )}
      </div>
    </section>
  )
}
