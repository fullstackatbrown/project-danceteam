import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { getAboutPage } from "@/lib/about-page";
import PageBanner from "@/components/PageBanner";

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
    <main className="flex-1 bg-cream text-ink">
      <PageBanner title={content.heading} imageSrc={content.image?.imgix_url} />

      {/* Photo + team introduction */}
      <section className="content-width grid gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        {/* Tall black-and-white photo, centered in its column */}
        <div className="flex justify-center">
          {content.image ? (
            <img
              src={content.image.imgix_url}
              alt="Brown Dance Team performing"
              className="aspect-[2/3] w-full max-w-[260px] object-cover grayscale md:aspect-[3/4] md:max-w-sm"
            />
          ) : (
            <div className="aspect-[2/3] w-full max-w-[260px] bg-zinc-300 md:aspect-[3/4] md:max-w-sm" />
          )}
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-display text-4xl md:text-5xl">Brown Dance Team</h2>
          <Paragraphs text={content.intro} className="text-lg text-ink" />
          <Paragraphs text={content.mission} className="text-sm leading-6 text-ink" />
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
          Laptop (md+): same cream as the page, divider line, button on the right,
          dancers illustration in the bottom-right corner. */}
      <section className="bg-sand py-12 md:bg-transparent md:pt-0 md:pb-16">
        <div className="content-width">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:border-t md:border-divider md:pt-12">
            <div className="flex flex-col gap-3">
              <h2 className="font-display text-4xl md:text-5xl">Support the Team</h2>
              <Paragraphs text={content.join_text} className="max-w-xl text-sm leading-6 text-ink" />
            </div>
            <Link
              href="/sponsors"
              className="inline-flex w-fit shrink-0 items-center justify-center border border-b-0 border-[#b99b7d] bg-[#604331] px-7 py-3.5 text-center font-display text-xl uppercase leading-none text-[#f6e4c9] shadow-[0_7px_0_#2d1c14] hover:opacity-90"
            >
              Fund Our Performances
            </Link>
          </div>
          <div className="mt-8 flex justify-end">
            <img
              src="/about-dancers.png"
              alt=""
              aria-hidden
              className="w-48 md:w-64"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
