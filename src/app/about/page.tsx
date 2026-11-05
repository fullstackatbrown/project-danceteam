import { getAboutPage } from "@/lib/about-page";

// Shown until the `about-page` object exists in Cosmic.
const fallback = {
  heading: "About Us",
  intro: "Placeholder: who the Brown Dance Team is and what we do.",
  mission: "Placeholder: our mission.",
  history: "Placeholder: how the team started.",
  join_text: "Placeholder: how to join or audition.",
};

// Turns textarea text into paragraphs, splitting on blank lines.
function Paragraphs({ text }: { text: string }) {
  return text
    .split(/\n\s*\n/)
    .map((p, i) => (
      <p key={i} className="max-w-2xl text-lg leading-8 text-zinc-600">
        {p}
      </p>
    ));
}

export default async function About() {
  const about = await getAboutPage();
  const content = { ...fallback, ...about?.metadata };

  return (
    <main className="content-width flex flex-col gap-12 py-16">
      <section className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">{content.heading}</h1>
        <Paragraphs text={content.intro} />
      </section>

      {content.image && (
        <img
          src={content.image.imgix_url}
          alt={content.heading}
          className="w-full max-w-3xl rounded-md"
        />
      )}

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Our Mission</h2>
        <Paragraphs text={content.mission} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Our History</h2>
        <Paragraphs text={content.history} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Join Us</h2>
        <Paragraphs text={content.join_text} />
        <div className="flex flex-wrap gap-4">
          {content.instagram_url && (
            <a href={content.instagram_url} target="_blank" rel="noopener noreferrer" className="underline">
              Instagram
            </a>
          )}
          {content.contact_email && (
            <a href={`mailto:${content.contact_email}`} className="underline">
              {content.contact_email}
            </a>
          )}
        </div>
      </section>
    </main>
  );
}
