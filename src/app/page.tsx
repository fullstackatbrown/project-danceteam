import Link from "next/link";
import { getHomepage } from "@/lib/homepage";
import { getLatestPosts } from "@/lib/post";

// Shown until the `homepage` object exists in Cosmic.
const fallback = {
  hero_title: "Brown Dance Team",
  hero_tagline: "Placeholder tagline.",
  intro_text: "Placeholder: one or two sentences about the team.",
};

export default async function Home() {
  const [homepage, posts] = await Promise.all([getHomepage(), getLatestPosts(3)]);
  const content = { ...fallback, ...homepage?.metadata };

  return (
    <main className="flex flex-col bg-white text-zinc-900">
      {/* Hero */}
      <section className="relative bg-zinc-100 py-24">
        {content.hero_image && (
          <img
            src={content.hero_image.imgix_url}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
        )}
        <div className="content-width relative flex flex-col gap-6">
          <h1 className="text-5xl font-semibold tracking-tight">{content.hero_title}</h1>
          <p className="max-w-xl text-lg text-zinc-700">{content.hero_tagline}</p>
          <Link href="/events" className="w-fit rounded-full bg-black px-6 py-3 text-white">
            See upcoming events
          </Link>
        </div>
      </section>

      {/* Intro */}
      <section className="content-width py-16">
        <p className="max-w-2xl text-lg leading-8 text-zinc-600">
          {content.intro_text}{" "}
          <Link href="/about" className="underline">Learn more about us</Link>
        </p>
      </section>

      {/* Latest posts */}
      <section className="content-width flex flex-col gap-6 pb-16">
        <h2 className="text-2xl font-semibold">Latest Updates</h2>
        {posts.length === 0 ? (
          <p className="text-zinc-600">Nothing posted yet. Check back soon!</p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-3">
            {posts.map((post) => (
              <li key={post.id}>
                <Link href={`/events/${post.slug}`} className="flex flex-col gap-2">
                  <img
                    src={post.metadata.poster?.imgix_url ?? "/window.svg"}
                    alt={post.title}
                    className="aspect-[4/5] w-full rounded-md bg-zinc-100 object-cover"
                  />
                  <span className="font-semibold">{post.metadata.post_name || post.title}</span>
                  <span className="text-sm text-zinc-600">
                    {[post.metadata.date_posted, post.metadata.location].filter(Boolean).join(" · ")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
