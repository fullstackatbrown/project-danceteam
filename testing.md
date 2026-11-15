# Testing Plan

No automated test runner is set up yet (jest is the preferred stack per AGENTS.md but has not been approved/added). Until then, checks below are manual.

## Events pages (`/events`, `/events/[slug]`)

The pages read Cosmic `posts` objects: `post_name`, `date_posted`, `category` (required), and `poster`, `location`, `content` (optional; `content` holds markdown, possibly wrapped in HTML by a rich-text field).

### Key behaviors / invariants
- `/events` lists published posts as cards linking to `/events/<slug>`. Draft posts never appear.
- Each card shows the category label, post name, date posted, and optionally the poster, location, and a plain-text content excerpt with no HTML tags visible.
- `/events/[slug]` shows the same fields, renders `content` as formatted HTML (links, lists, headings), and has a back link to `/events`.
- Dates stored as `YYYY-MM-DD` render as a readable date (e.g. "Mar 14, 2026") with no timezone off-by-one.

### Edge cases / failure modes
- Event with no poster: renders the text-only card, no crash.
- Known: before hydration the listing paints as one column for a moment (server can't know screen width).
- Missing or unparseable `event_date`: shows the raw value, or nothing if empty.
- Missing location, content, or category: that element is omitted.
- Zero events: listing shows an empty-state message.
- Long titles/descriptions: card text clamps; detail page wraps without horizontal scroll.

### Listing design (Latest Updates)
- Banner shows "Latest Updates" with double rules; with `BANNER_IMAGE` unset it is plain black, with it set the photo shows behind the title.
- A post with a poster renders `EventCardWithImage`; a post without one renders `EventCardText` (no empty image block).
- Both cards show category · date, title, and a 3-line clamped excerpt; any missing piece is omitted.
- The whole card is a link to `/events/<slug>`.
- Masonry layout: 1 column (<640px), 2 (≥640px), 3 (≥1024px, max). Each post goes into the currently shortest column (image card ≈ 3 text cards), so newest posts stay near the top and gaps fill in; the 2nd column is offset down.
- Resizing across 640px / 1024px reflows the columns without a reload.
- Category filters are plain text (no boxes): "All Events" plus categories, active one red; stacked on mobile, one row from 640px.
- Excerpts render markdown: `# H1` / `## h2` show as bold heading lines (smaller than the card title), `__bold__` is bold, `- item` is a bulleted list, `___bold italic___` works. No raw `#`, `__`, or `-` markers visible.
- Works whether `content` is plain markdown or markdown wrapped in HTML (`<p># H1</p>`); line breaks are kept so each heading/list item stays on its own line.
- Markdown links show as underlined text (no link nested inside the card link); images in content are not shown on cards.
- Text like `{new}` or `<$10` displays literally and never crashes the page. Excerpt clamps at 5 lines.

### Manual checks
- Widths 375px, 768px, 1024px, 1440px, 1600px: grid goes 1 → 2 → 3 → 3 → 3 columns, no horizontal scroll.
- Keyboard: Tab reaches every card and the back link, with a visible focus ring.
- `prefers-reduced-motion`: hover image zoom is disabled.
- `npm run lint` and `npm run build` pass.

## Bug log
- **Fixed:** card excerpts showed raw markdown (`# H1 ## h2 __Bold__ - item`) on one line. Cause: `content` holds markdown (not HTML as assumed) and the excerpt helper collapsed newlines. Now newlines are preserved and excerpts render via `react-markdown`. Regression check: a post with headings, bold, and a list renders formatted on `/events`.
- **Fixed:** `EventsPage(limit: number = 10)` received Next.js's props object, not a number, so `limit` was never `10`. The page now calls `.limit(10)` directly.
- **Fixed:** an unknown slug on `/events/[slug]` errored instead of returning 404. `if (!event) notFound()` never fired on the array result, and Cosmic actually rejects empty finds with `{ status: 404 }`. The page now maps only that 404 to `notFound()`; other errors still throw. Regression check: visit `/events/does-not-exist` and expect the 404 page.
