# Events pages

`/events` loads up to 10 objects of type `events` from Cosmic. Each event is shown as a card with its title, poster, description, date, and location. The card links to `/events/[slug]`.

The `[slug]` page reads the slug from the URL, queries Cosmic for that event (limited to one result), and shows the same event details with a link back to `/events`. Both pages use the shared Cosmic client in `src/lib/cosmic.ts`, configured with environment variables.

The current styling is a minimal placeholder until the designers deliver the final page design. Dates are formatted by `formatEventDate.ts`. Missing posters, dates, locations, or descriptions are skipped instead of crashing the page. See `testing.md` at the repo root for the manual test checklist.

## App layout

```text
src/
├── app/
│   ├── events/
│   │   ├── [slug]/
│   │   │   └── page.tsx   # Individual event page
│   │   ├── README.md      # Events page notes
│   │   └── page.tsx       # Events listing
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx         # Shared app layout
│   └── page.tsx           # Home page
└── lib/
    └── cosmic.ts          # Cosmic client setup
```
