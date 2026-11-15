import { getSponsors } from '@/lib/sponsor';
import { getSponsorsPage } from '@/lib/sponsors-page';

export default async function SponsorsPage() {
    const sponsors = await getSponsors();
    const pageInfo = await getSponsorsPage();
    const deckUrl = pageInfo?.metadata.deck_url;

    return (
        <main className="content-width flex flex-col gap-16 py-16">
            {/* Header */}
            <section className="flex flex-col gap-4">
                <h1 className="text-5xl font-semibold tracking-tight">Our Sponsors</h1>
                <p className="max-w-xl text-lg text-zinc-400">
                    Thank you to the organizations that support our team.
                </p>
            </section>

            {/* Logo grid near the top, per client feedback */}
            <section>
                {sponsors.length === 0 ? (
                    <p className="text-zinc-400">Sponsors coming soon.</p>
                ) : (
                    <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
                        {sponsors.map((sponsor) => (
                            <li key={sponsor.id}>
                                <a
                                    href={sponsor.metadata.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex flex-col items-center gap-3 rounded-md border border-zinc-800 bg-zinc-900 p-4 transition hover:border-zinc-600"
                                >
                                    {sponsor.metadata.logo && (
                                        // white tile so dark logos stay visible
                                        <div className="flex h-24 w-full items-center justify-center rounded bg-white p-3">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={sponsor.metadata.logo.imgix_url}
                                                alt={`${sponsor.title} logo`}
                                                className="h-full w-full object-contain"
                                            />
                                        </div>
                                    )}
                                    <span className="text-sm font-semibold">{sponsor.title}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {/* Call to action for new sponsors */}
            <section className="flex flex-col items-start gap-4 rounded-md border border-zinc-800 bg-zinc-900 p-10">
                <h2 className="text-2xl font-semibold">Become a Sponsor</h2>
                <p className="max-w-xl text-zinc-400">
                    Interested in supporting us? We&apos;d love to hear from you.
                </p>
                <div className="flex flex-wrap gap-4">
                    <a
                        href="mailto:TODO@brown.edu"
                        className="w-fit rounded-full bg-white px-6 py-3 text-black"
                    >
                        Contact Us
                    </a>
                    {/* deck link comes from the Sponsors Page object in Cosmic */}
                    {deckUrl && (
                        <a
                            href={deckUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-fit rounded-full border border-zinc-600 px-6 py-3 text-white hover:border-zinc-400"
                        >
                            View Sponsorship Deck
                        </a>
                    )}
                </div>
            </section>
        </main>
    );
}