import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { getHomepage } from "@/lib/homepage";
import { getAllPosts } from "@/lib/post";
import { getSponsors } from "@/lib/sponsor";
import { eventDateParts } from "@/app/events/formatEventDate";
import PhotoCarousel from "@/components/PhotoCarousel";

// Shown until the `homepage` object exists in Cosmic.
const fallback = {
  hero_title: "Brown Dance Team",
  hero_tagline: "Placeholder tagline.",
  intro_text: "Placeholder: one or two sentences about the team.",
};

// The three category cards. `slug` matches the categories in Cosmic,
// so each card opens the Events page filtered to that category.
// `photo` is a temporary file in /public; without one, a post poster is used.
const categoryCards = [
  { slug: "halftime-shows", label: "Halftime Shows", photo: "/home/halftime-shows.png" },
  { slug: "competitions", label: "Competitions", photo: "/home/competitions.png" },
  { slug: "community-performances", label: "Community Performances", photo: "/home/halftime-shows.png" },
];

export default async function Home() {
  const [homepage, posts, sponsors] = await Promise.all([
    getHomepage(),
    getAllPosts(),
    getSponsors(),
  ]);
  const content = { ...fallback, ...homepage?.metadata };
  const slides = (content.hero_slides ?? []).filter((s) => s.image);

  // Events dated today or later, soonest first.
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = posts
    .filter((p) => p.metadata.date_posted >= today)
    .sort((a, b) => a.metadata.date_posted.localeCompare(b.metadata.date_posted))
    .slice(0, 3);

  // Cards without a `photo` show the poster from that category's newest post.
  const categoryImage = (slug: string) =>
    posts.find((p) => p.metadata.category?.slug === slug && p.metadata.poster)?.metadata
      .poster?.imgix_url;

  // The gallery banner reuses the last hero photo for now.
  const galleryImage = slides.at(-1)?.image?.imgix_url;

  return (
    <main className="flex flex-col bg-white text-ink">
      {/* Hero
          Phone: title on a brown block, photo underneath.
          Laptop (md+): photo fills the whole hero, title sits on top of it. */}
      <section className="relative flex flex-col bg-brand-brown text-white md:min-h-[70vh] md:justify-end md:bg-zinc-950">
        <div className="content-width relative z-10 flex items-end justify-between gap-6 py-10 md:flex-col md:items-start md:py-16">
          <h1 className="font-display text-6xl leading-[0.9] md:max-w-md md:text-9xl">
            {content.hero_title}
          </h1>
          <div className="flex max-w-[10rem] flex-col gap-3 md:max-w-md">
            <p className="text-xs uppercase tracking-wide text-white/80 md:text-sm">
              {content.hero_tagline}
            </p>
            <Link
              href="/events"
              className="inline-flex w-fit items-center gap-2 border-b border-white pb-1 text-xs font-semibold uppercase tracking-wide md:text-sm"
            >
              Upcoming Events <FiArrowUpRight />
            </Link>
          </div>
        </div>
        {slides.length > 0 && (
          <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
            <PhotoCarousel slides={slides} />
          </div>
        )}
      </section>

      {/* Upcoming events */}
      <section className="content-width grid gap-10 py-16 md:grid-cols-[1fr_2fr] md:py-24">
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-5xl leading-none">Upcoming Events</h2>
          <Link
            href="/events"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold uppercase tracking-wide text-brand-red hover:underline"
          >
            View All Events <FiArrowUpRight />
          </Link>
        </div>

        {upcoming.length === 0 ? (
          <p className="text-ink">No upcoming events right now. Check back soon!</p>
        ) : (
          <ul className="flex flex-col border-t border-divider">
            {upcoming.map((event) => {
              const date = eventDateParts(event.metadata.date_posted);
              // Strip HTML tags and markdown symbols (#, *, >) for a plain one-line preview.
              const excerpt = event.metadata.content
                ?.replace(/<[^>]+>/g, " ")
                .replace(/[#*>_`]/g, "")
                .trim();
              return (
                <li key={event.id} className="border-b border-divider">
                  <Link
                    href={`/events/${event.slug}`}
                    className="group flex items-start gap-6 py-5"
                  >
                    {date && (
                      <div className="flex w-12 shrink-0 flex-col items-center text-brand-red">
                        <span className="font-display text-3xl leading-none">{date.day}</span>
                        <span className="text-xs uppercase">{date.month}</span>
                      </div>
                    )}
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      {event.metadata.location && (
                        <span className="text-xs text-ink">{event.metadata.location}</span>
                      )}
                      <span className="font-display text-2xl leading-tight group-hover:text-brand-red">
                        {event.metadata.post_name || event.title}
                      </span>
                      {excerpt && <p className="line-clamp-1 text-sm text-ink">{excerpt}</p>}
                    </div>
                    <FiArrowUpRight className="mt-1 shrink-0 text-brand-red" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Category cards */}
      <section className="bg-cream py-16">
        <ul className="content-width grid gap-6 sm:grid-cols-3">
          {categoryCards.map(({ slug, label, photo }) => {
            const image = photo ?? categoryImage(slug);
            return (
              <li key={slug}>
                <Link href={`/events?category=${slug}`} className="group flex flex-col gap-3">
                  <div className="aspect-[4/3] overflow-hidden bg-zinc-300">
                    {image && (
                      <img
                        src={image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                      />
                    )}
                  </div>
                  <span className="flex items-center justify-between border-b border-divider pb-2 font-display text-2xl group-hover:text-brand-red">
                    {label} <FiArrowUpRight className="text-base text-brand-red" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Photo gallery banner */}
      <Link href="/gallery" className="group relative flex min-h-[50vh] items-end bg-zinc-950">
        {galleryImage && (
          <img
            src={galleryImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-50 transition-opacity group-hover:opacity-60"
          />
        )}
        <div className="content-width relative flex items-center gap-3 py-12 text-white">
          <h2 className="font-display text-5xl md:text-6xl">Photo Gallery</h2>
          <FiArrowUpRight className="text-2xl" />
        </div>
      </Link>

      {/* Sponsor logos */}
      {sponsors.length > 0 && (
        <section className="bg-sand py-10">
          <ul className="content-width flex flex-wrap items-center justify-between gap-8">
            {sponsors.map((sponsor) => {
              const logo = sponsor.metadata.logo ? (
                <img
                  src={sponsor.metadata.logo.imgix_url}
                  alt={sponsor.title}
                  className="h-10 w-auto object-contain grayscale"
                />
              ) : (
                <span className="font-semibold">{sponsor.title}</span>
              );
              return (
                <li key={sponsor.id}>
                  {sponsor.metadata.website ? (
                    <a href={sponsor.metadata.website} target="_blank" rel="noopener noreferrer">
                      {logo}
                    </a>
                  ) : (
                    logo
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </main>
  );
}
