import { getSponsors } from '@/lib/sponsor';
import { getSponsorsPage } from '@/lib/sponsors-page';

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
                <h1 className="content-width relative font-display text-5xl uppercase leading-none text-white md:text-7xl">
                    Our Partners
                </h1>
            </section>

            {/* Sponsor logo grid */}
            <section className="bg-b-paper py-10 md:py-16">
                <div className="content-width">
                    {sponsors.length === 0 ? (
                        <p className="text-center text-b-muted">Sponsors coming soon.</p>
                    ) : (
                        <ul className="grid grid-cols-2 border-l border-t border-b-line">
                            {sponsors.map((sponsor) => (
                                <li key={sponsor.id} className="border-b border-r border-b-line bg-white">
                                    <a
                                        href={sponsor.metadata.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-24 items-center justify-center p-6 md:h-44 md:p-12"
                                    >
                                        {sponsor.metadata.logo && (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                src={sponsor.metadata.logo.imgix_url}
                                                alt={`${sponsor.title} logo`}
                                                className="h-full max-h-12 w-auto max-w-[50%] object-contain mix-blend-multiply md:max-h-16"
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
            <section className="bg-b-stone py-10 md:py-16">
                <div className="content-width grid gap-8 md:grid-cols-2 md:items-center">
                    <div className="flex flex-col items-start gap-4">
                        <h2 className="font-display text-4xl uppercase leading-none text-b-ink md:text-5xl">
                            Support the Team
                        </h2>
                        {description && <p className="max-w-md text-sm text-b-muted">{description}</p>}
                        {deckUrl && (
                            <a
                                href={deckUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex w-full items-center justify-between gap-6 bg-b-red px-5 py-3 text-sm font-semibold uppercase text-white transition hover:bg-brand-red-dark sm:w-fit"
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
                            className="flex flex-col gap-6 bg-b-brown p-8 text-white transition hover:opacity-90 md:py-12"
                        >
                            <span className="font-display text-4xl uppercase leading-none md:text-5xl">
                                Partner with us!
                            </span>
                            <span className="text-sm text-muted-text">View document ↗</span>
                        </a>
                    )}
                </div>
            </section>
        </main>
    );
}