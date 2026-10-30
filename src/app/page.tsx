import Link from "next/link";
import { cosmic } from "@/lib/cosmic";

type Event = {
  slug: string;
  title: string;
  metadata: {
    event_date: string;
    location: string;
    poster?: { imgix_url: string };
  };
};

async function getUpcomingEvents(): Promise<Event[]> {
  try {
    const data = await cosmic.objects
      .find({ type: "events" })
      .props("title,slug,metadata")
      .limit(20);
    const today = new Date().toISOString().slice(0, 10);
    return (data.objects as Event[])
      .filter((e) => e.metadata.event_date >= today)
      .sort((a, b) => a.metadata.event_date.localeCompare(b.metadata.event_date))
      .slice(0, 3);
  } catch {
    return [];
  }
}

export default async function Home() {
  const events = await getUpcomingEvents();

  return (
    <main className="flex flex-col bg-white text-zinc-900">
      {/* Hero */}
      <section className="bg-zinc-100 py-24">
        <div className="content-width flex flex-col gap-6">
          <h1 className="text-5xl font-semibold tracking-tight">Brown Dance Team</h1>
          <p className="max-w-xl text-lg text-zinc-600">Placeholder tagline.</p>
          <Link href="/events" className="w-fit rounded-full bg-black px-6 py-3 text-white">
            See upcoming events
          </Link>
        </div>
      </section>

      {/* Intro */}
      <section className="content-width py-16">
        <p className="max-w-2xl text-lg leading-8 text-zinc-600">
          Placeholder: one or two sentences about the team.{" "}
          <Link href="/about" className="underline">Learn more about us</Link>
        </p>
      </section>

      {/* Upcoming events */}
      <section className="content-width flex flex-col gap-6 pb-16">
        <h2 className="text-2xl font-semibold">Upcoming Events</h2>
        {events.length === 0 ? (
          <p className="text-zinc-600">No upcoming events. Check back soon!</p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-3">
            {events.map((event) => (
              <li key={event.slug}>
                <Link href={`/events/${event.slug}`} className="flex flex-col gap-2">
                  {event.metadata.poster && (
                    <img
                      src={event.metadata.poster.imgix_url}
                      alt={event.title}
                      className="aspect-[4/5] w-full rounded-md object-cover"
                    />
                  )}
                  <span className="font-semibold">{event.title}</span>
                  <span className="text-sm text-zinc-600">
                    {event.metadata.event_date} · {event.metadata.location}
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