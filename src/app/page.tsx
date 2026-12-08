import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { getHomepage } from "@/lib/homepage";
import { getAllPosts } from "@/lib/post";
import { getSponsors } from "@/lib/sponsor";
import { eventDateParts } from "@/app/events/formatEventDate";
import { categoryLabel, categorySlug } from "@/app/events/categories";
import PhotoCarousel from "@/components/PhotoCarousel";

// Shown until the `homepage` object exists in Cosmic.
const fallback = {
  hero_title: "Brown Dance Team",
  hero_tagline: "Placeholder tagline.",
  intro_text: "Placeholder: one or two sentences about the team.",
};

// The three category cards. `slug` matches the categories in Cosmic,
// so each card opens the Events page filtered to that category.
// The middle card is a tall (portrait) photo, like in the Figma.
// `photo` is a temporary file in /public; without one, a post poster is used.
const categoryCards = [
  { slug: "halftime-shows", label: "Halftime Shows", portrait: false, photo: "/home/halftime-shows.png" },
  { slug: "competitions", label: "Competitions", portrait: true, photo: "/home/competitions.png" },
  { slug: "community-performances", label: "Community Performances", portrait: false, photo: "/home/halftime-shows.png" },
];

export default async function Home() {
  const [homepage, posts, sponsors] = await Promise.all([
    getHomepage(),
    getAllPosts(),
    getSponsors(),
  ]);
  const content = { ...fallback, ...homepage?.metadata };
  const slides = (content.hero_slides ?? []).filter((s) => s.image);
  // First word on its own line ("BROWN" / "DANCE TEAM"), like in the Figma.
  const [titleFirst, ...titleRest] = content.hero_title.split(" ");

  // Events dated today or later, soonest first.
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = posts
    .filter((p) => p.metadata.date_posted >= today)
    .sort((a, b) => a.metadata.date_posted.localeCompare(b.metadata.date_posted))
    .slice(0, 3);

  // Cards without a `photo` show the poster from that category's newest post.
  // `category` is a Cosmic dropdown that stores text like "Halftime Shows",
  // so turn it into a slug before comparing.
  const categoryImage = (slug: string) =>
    posts.find((p) => {
      const label = categoryLabel(p.metadata.category);
      return label && categorySlug(label) === slug && p.metadata.poster;
    })?.metadata.poster?.imgix_url;

  return (
    <main className="flex flex-col bg-white text-ink">
      {/* Hero
          Black block with the red pixel-glow artwork (public/hero-bg.png) across the top.
          Phone: title, then tagline + button side by side, photo slideshow underneath.
          Laptop (md+): title on the left, framed slideshow on the right. */}
      <section className="relative overflow-hidden bg-black bg-[url('/hero-bg.png')] bg-[length:100%_auto] bg-top bg-no-repeat text-white">
        <div className="content-width relative grid gap-8 py-12 md:grid-cols-[1fr_2fr] md:items-center md:gap-10 md:py-16">
          <div className="flex flex-col gap-5">
            <h1 className="font-display text-6xl leading-[0.85] md:text-7xl lg:text-9xl">
              {titleFirst}
              <br />
              {titleRest.join(" ")}
            </h1>
            <div className="flex items-center justify-between gap-4 md:flex-col md:items-start md:gap-5">
              <p className="text-xs uppercase tracking-wide text-white/70 md:text-sm">
                {content.hero_tagline}
              </p>
              <Link
                href="/events"
                className="w-fit shrink-0 bg-brand-brown px-4 py-2 font-display text-base tracking-wide transition-colors hover:bg-brand-red md:px-5 md:py-3 md:text-lg"
              >
                Upcoming Events
              </Link>
            </div>
          </div>
          {slides.length > 0 && (
            <div className="aspect-[4/3] md:aspect-[16/10]">
              <PhotoCarousel slides={slides} />
            </div>
          )}
        </div>
      </section>

      {/* Upcoming events */}
      <section className="content-width grid gap-10 py-16 md:grid-cols-[1fr_2fr] md:py-24">
        {/* Phone: dancers sit to the right of the heading. Laptop: under "View All Events". */}
        <div className="grid grid-cols-[1fr_auto] items-start gap-4 md:flex md:flex-col">
          <h2 className="font-display text-5xl leading-[0.9] md:max-w-[12rem] md:text-6xl">
            Upcoming Events
          </h2>
          <Link
            href="/events"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold uppercase tracking-wide text-brand-red hover:underline"
          >
            View All Events <FiArrowUpRight />
          </Link>
          <Image
            src="/dancers.png"
            alt=""
            width={357}
            height={272}
            className="col-start-2 row-span-2 row-start-1 w-28 md:mt-4 md:w-52"
          />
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
                      <div className="flex w-16 shrink-0 flex-col items-center text-brand-red">
                        <span className="font-display text-4xl leading-none">{date.day}</span>
                        <span className="text-[10px] uppercase">
                          {date.month} {date.year}
                        </span>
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
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Category cards: wide photo, tall photo, wide photo.
          The 16:9:16 columns make the 4:3 and 3:4 photos the same height. */}
      <section className="bg-cream py-16">
        <ul className="content-width grid gap-8 sm:grid-cols-[16fr_9fr_16fr] sm:items-start">
          {categoryCards.map(({ slug, label, portrait, photo }) => {
            const image = photo ?? categoryImage(slug);
            return (
              <li key={slug} className={portrait ? "w-2/3 sm:w-full" : undefined}>
                <Link href={`/events?category=${slug}`} className="group flex flex-col gap-3">
                  <div
                    className={`overflow-hidden bg-zinc-300 ${portrait ? "aspect-[3/4]" : "aspect-[4/3]"}`}
                  >
                    {image && (
                      <img
                        src={image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                      />
                    )}
                  </div>
                  <span className="font-display text-2xl group-hover:text-brand-red">
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Photo gallery banner: red pixel-glow artwork (public/gallery-bg.png), title in the bottom-left */}
      <Link
        href="/gallery"
        className="group relative flex min-h-[50vh] items-end overflow-hidden bg-black bg-[url('/gallery-bg.png')] bg-[length:100%_auto] bg-top bg-no-repeat"
      >
        <div className="content-width relative flex items-center gap-3 py-12 text-white">
          <h2 className="font-display text-5xl md:text-6xl">Photo Gallery</h2>
          <FiArrowUpRight className="text-2xl" />
        </div>
      </Link>

      {/* Sponsor logos */}
      {sponsors.length > 0 && (
        <section className="bg-sand py-10">
          <div className="content-width flex flex-col gap-6 md:flex-row md:items-center md:gap-12">
            <h2 className="shrink-0 text-xs font-semibold uppercase tracking-wide">
              Our Sponsors
            </h2>
            <ul className="grid flex-1 grid-cols-4 items-center gap-4 md:flex md:flex-wrap md:justify-between md:gap-8">
              {sponsors.map((sponsor) => {
                const logo = sponsor.metadata.logo ? (
                  <img
                    src={sponsor.metadata.logo.imgix_url}
                    alt={sponsor.title}
                    className="h-7 w-auto max-w-full object-contain grayscale md:h-10"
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
          </div>
        </section>
      )}
    </main>
  );
}
