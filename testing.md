# Testing Plan

No automated test runner is set up yet (jest is the preferred stack per AGENTS.md but has not been approved/added). Until then, checks below are manual.

## Events pages (`/events`, `/events/[slug]`)

The pages read Cosmic `posts` objects: `post_name`, `date_posted`, `category` (required), and `poster`, `location`, `content` (optional; `content` is rich-text HTML).

### Key behaviors / invariants
- `/events` lists published posts as cards linking to `/events/<slug>`. Draft posts never appear.
- Each card shows the category label, post name, date posted, and optionally the poster, location, and a plain-text content excerpt with no HTML tags visible.
- `/events/[slug]` shows the same fields, renders `content` as formatted HTML (links, lists, headings), and has a back link to `/events`.
- Dates stored as `YYYY-MM-DD` render as a readable date (e.g. "Mar 14, 2026") with no timezone off-by-one.

### Edge cases / failure modes
- Event with no poster: card renders a placeholder block, no crash.
- Missing or unparseable `event_date`: shows the raw value, or nothing if empty.
- Missing location, content, or category: that element is omitted.
- Zero events: listing shows an empty-state message.
- Long titles/descriptions: card text clamps; detail page wraps without horizontal scroll.

### Manual checks
- Widths 375px, 768px, 1024px, 1440px: grid goes 1 → 2 → 3 columns, no horizontal scroll.
- Keyboard: Tab reaches every card and the back link, with a visible focus ring.
- `prefers-reduced-motion`: hover image zoom is disabled.
- `npm run lint` and `npm run build` pass.

## Bug log
- **Fixed:** `EventsPage(limit: number = 10)` received Next.js's props object, not a number, so `limit` was never `10`. The page now calls `.limit(10)` directly.
- **Fixed:** an unknown slug on `/events/[slug]` errored instead of returning 404. `if (!event) notFound()` never fired on the array result, and Cosmic actually rejects empty finds with `{ status: 404 }`. The page now maps only that 404 to `notFound()`; other errors still throw. Regression check: visit `/events/does-not-exist` and expect the 404 page.
