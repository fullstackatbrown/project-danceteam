import { getSponsors } from '@/lib/sponsor';
import { getSponsorsPage } from '@/lib/sponsors-page';

// colors from the Figma design
const RED = 'bg-[#B5121B]';
const BROWN_BG = 'bg-[#4A3428]';
const BROWN_TEXT = 'text-[#4A3428]';
const CREAM = 'bg-[#F3EEE7]';
const BEIGE = 'bg-[#E8DDD1]';

export default async function SponsorsPage() {
    const sponsors = await getSponsors();
    const pageInfo = await getSponsorsPage();
    const deckUrl = pageInfo?.metadata.deck_url;
    const heroImage = pageInfo?.metadata.hero_image?.imgix_url;
    const description = pageInfo?.metadata.description;

    return (
        <main className="flex flex-col">
            {/* Hero */}
            <section
                className="relative flex h-40 items-center bg-black bg-cover bg-center md:h-56"
                style={heroImage ? { backgroundImage: `url(${heroImage})` } : undefined}
            >
                <div className="absolute inset-0 bg-black/50" />
                <h1 className="content-width relative text-4xl font-bold uppercase tracking-tight text-white md:text-6xl">
                    Our Partners
                </h1>
            </section>

            {/* Sponsor logo grid */}
            <section className={`${CREAM} py-10 md:py-16`}>
                <div className="content-width">
                    {sponsors.length === 0 ? (
                        <p className={`${BROWN_TEXT} text-center`}>Sponsors coming soon.</p>
                    ) : (
                        <ul className="grid grid-cols-2 border-l border-t border-zinc-300">
                            {sponsors.map((sponsor) => (
                                <li key={sponsor.id} className="border-b border-r border-zinc-300 bg-white">
                                    <a
                                        href={sponsor.metadata.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-20 items-center justify-center p-4 md:h-28"
                                    >
                                        {sponsor.metadata.logo && (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                src={sponsor.metadata.logo.imgix_url}
                                                alt={`${sponsor.title} logo`}
                                                className="h-full w-full object-contain mix-blend-multiply"
                                            />
                                        )}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </section>

            {/* Support the team */}
            <section className={`${BEIGE} py-10 md:py-16`}>
                <div className="content-width grid gap-8 md:grid-cols-2 md:items-center">
                    <div className="flex flex-col items-start gap-4">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#B5121B]">
                            Partnerships
                        </span>
                        <h2 className={`${BROWN_TEXT} text-3xl font-bold uppercase tracking-tight md:text-4xl`}>
                            Support the Team
                        </h2>
                        {description && <p className="max-w-md text-zinc-600">{description}</p>}
                        {deckUrl && (
                            <a
                                href={deckUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${RED} flex w-full items-center justify-between gap-6 px-5 py-3 text-sm font-semibold uppercase text-white sm:w-fit`}
                            >
                                View Proposal <span aria-hidden="true">↗</span>
                            </a>
                        )}
                    </div>

                    {deckUrl && (
                        <a
                            href={deckUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${BROWN_BG} flex flex-col gap-3 p-8 text-white transition hover:opacity-90`}
                        >
                            <span className="text-xs uppercase tracking-wider text-zinc-300">
                                Brown Dance Team
                            </span>
                            <span className="text-3xl font-bold uppercase leading-tight tracking-tight">
                                Partnership<br />Proposal
                            </span>
                            <span className="mt-4 text-sm text-zinc-300">View document ↗</span>
                        </a>
                    )}
                </div>
            </section>
        </main>
    );
}