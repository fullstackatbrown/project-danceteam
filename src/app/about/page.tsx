import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { getAboutPage } from "@/lib/about-page";

// Shown until the `about-page` object exists in Cosmic.
const fallback = {
  heading: "About the Team",
  intro: "Team introduction",
  mission: "About description",
  history: "",
  join_text: "Fundraising description",
};

// Turns textarea text into paragraphs, splitting on blank lines.
function Paragraphs({ text, className }: { text: string; className: string }) {
  return text
    .split(/\n\s*\n/)
    .filter((p) => p.trim())
    .map((p, i) => (
      <p key={i} className={className}>
        {p}
      </p>
    ));
}

export default async function About() {
  const about = await getAboutPage();
  const content = { ...fallback, ...about?.metadata };

  return (
    <main className="flex-1 bg-cream text-zinc-900">
      {/* Hero: dark banner with the page title */}
      <section className="relative overflow-hidden bg-zinc-950">
        {content.image && (
          <img
            src={content.image.imgix_url}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
        )}
        <div className="content-width relative py-16 md:py-20">
          <h1 className="font-display text-5xl text-white md:text-7xl">
            {content.heading}
          </h1>
        </div>
      </section>

      {/* Photo + team introduction */}
      <section className="content-width grid gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        {content.image ? (
          <img
            src={content.image.imgix_url}
            alt="Brown Dance Team performing"
            className="aspect-square w-full object-cover"
          />
        ) : (
          <div className="aspect-square w-full bg-zinc-300" />
        )}

        <div className="flex flex-col gap-4">
          <h2 className="font-display text-4xl md:text-5xl">Brown Dance Team</h2>
          <Paragraphs text={content.intro} className="text-lg text-zinc-800" />
          <Paragraphs text={content.mission} className="text-sm leading-6 text-zinc-600" />
          <Link
            href="/team"
            className="mt-2 inline-flex w-fit items-center gap-2 text-sm font-semibold uppercase tracking-wide text-brand-red hover:underline"
          >
            Meet the Team <FiArrowUpRight />
          </Link>
        </div>
      </section>

      {/* Support the team
          Phone: full-width sand-colored block, button under the text.
          Laptop (md+): same cream as the page, divider line, button on the right. */}
      <section className="bg-sand py-12 md:bg-transparent md:pt-0 md:pb-24">
        <div className="content-width">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:border-t md:border-zinc-300 md:pt-12">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wide text-brand-red">
                Support
              </span>
              <h2 className="font-display text-4xl md:text-5xl">Support the Team</h2>
              <Paragraphs text={content.join_text} className="max-w-xl text-sm leading-6 text-zinc-600" />
            </div>
            <Link
              href="/events"
              className="inline-flex w-fit shrink-0 items-center gap-3 bg-brand-red px-6 py-4 text-sm font-semibold uppercase tracking-wide text-white hover:opacity-90 md:px-5 md:py-3"
            >
              Find Our Performances <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
