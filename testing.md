# Testing Plan

No automated test runner is set up yet (jest is the preferred stack per AGENTS.md but has not been approved/added). Until then, checks below are manual.

## Events pages (`/events`, `/events/[slug]`)

The pages read Cosmic `posts` objects: `post_name`, `date_posted`, `category` (a select field storing the option text, e.g. "Competitions"; may be empty), and `poster`, `location`, `content` (optional; `content` holds markdown, possibly wrapped in HTML by a rich-text field).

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
- Masonry layout: 1 column (<640px), 2 (≥640px), 3 (≥1024px, max). Each post goes into the currently shortest column (image card ≈ 3 text cards), so newest posts stay near the top and gaps fill in. All columns start at the same top edge (no stagger); within a column each card sits directly under the previous one.
- Resizing across 640px / 1024px reflows the columns without a reload.
- Category filters are plain text (no boxes): "All Events" plus categories, active one red; stacked on mobile, one row from 640px.
- Filter list comes from the `category` select's options on the `posts` type, minus "Others". Adding/renaming an option in Cosmic changes the filters without code changes.
- `?category=halftime-shows` shows only posts whose select is "Halftime Shows"; a category with no posts shows "No posts in this category yet."; unknown `?category=` shows all posts with "All Events" active.
- If the post type's options can't be loaded, the page still lists all posts (no filters) instead of 404ing.
- Card and post page show the selected option's text as the category; posts with no category selected omit it.
- Excerpts render markdown: `# H1` / `## h2` show as bold heading lines (smaller than the card title), `__bold__` is bold, `- item` is a bulleted list, `___bold italic___` works. No raw `#`, `__`, or `-` markers visible.
- Works whether `content` is plain markdown or markdown wrapped in HTML (`<p># H1</p>`); line breaks are kept so each heading/list item stays on its own line.
- Markdown links show as underlined text (no link nested inside the card link); images in content are not shown on cards.
- Text like `{new}` or `<$10` displays literally and never crashes the page. Excerpt clamps at 5 lines.

### Post page design (`/events/[slug]`)
- Burgundy banner with "All events" link (top left, back to `/events`), the title, and a category · date · location line (missing parts omitted).
- With a poster: image in a red frame straddles the banner's bottom edge. Without: no empty frame, content starts right under the banner.
- Content renders markdown full-size: `#`/`##` as centered red display headings, paragraphs, bold/italic, lists centered as a block, links red and opening in a new tab. Works for plain markdown and HTML-wrapped markdown.
- "Other Posts" shows the most recent posts (by creation date) excluding the current one: 3 cards ≥1024px, 2 ≥640px, 1 on mobile. Posts without a poster show a burgundy block instead of an image.
- If fetching other posts fails, the post still renders and the row is hidden.
- Unknown slug still returns 404.
- Share button (banner, right of title): where the browser supports the share sheet (most phones, Safari), it opens with the post title and URL; closing the sheet does nothing else. Elsewhere it copies the URL and shows "Link copied" for ~2s. If clipboard access fails it shows "Couldn't copy link". Status is announced to screen readers; button is keyboard-reachable with a visible focus ring.

### Manual checks
- Widths 375px, 768px, 1024px, 1440px, 1600px: grid goes 1 → 2 → 3 → 3 → 3 columns, no horizontal scroll.
- Keyboard: Tab reaches every card and the back link, with a visible focus ring.
- `prefers-reduced-motion`: hover image zoom is disabled.
- `npm run lint` and `npm run build` pass.

## Bug log
- **Changed (Cosmic schema):** `category` moved from a linked `categories` object to a select field. Old code read `category.title` and filtered by object ID, so categories vanished from cards and filters. Now labels come from the select value and filters from the select's options. Regression check: set a post's category in Cosmic, confirm it shows on its card/post page and under its filter.
- **Fixed:** on `/events/[slug]` with a poster, the whole gray content panel rose over the banner instead of only the image. Cause: the image's negative top margin collapsed through the `<article>`. Fix: `flow-root` on the article. Regression check: banner red stays visible on both sides of the image; the panel's side borders start at the banner's bottom edge.
- **Fixed:** card excerpts showed raw markdown (`# H1 ## h2 __Bold__ - item`) on one line. Cause: `content` holds markdown (not HTML as assumed) and the excerpt helper collapsed newlines. Now newlines are preserved and excerpts render via `react-markdown`. Regression check: a post with headings, bold, and a list renders formatted on `/events`.
- **Fixed:** `EventsPage(limit: number = 10)` received Next.js's props object, not a number, so `limit` was never `10`. The page now calls `.limit(10)` directly.
- **Fixed:** an unknown slug on `/events/[slug]` errored instead of returning 404. `if (!event) notFound()` never fired on the array result, and Cosmic actually rejects empty finds with `{ status: 404 }`. The page now maps only that 404 to `notFound()`; other errors still throw. Regression check: visit `/events/does-not-exist` and expect the 404 page.
