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
- Zero posts (all events or any category): large muted "No upcoming events — keep checking!" centered in display font; filters stay visible above it. With `EMPTY_STATE_IMAGE` set, the dancers illustration sits faded in the bottom-right corner behind the text, is ignored by screen readers, and doesn't cause horizontal scroll at 375px.
- Long titles/descriptions: card text clamps; detail page wraps without horizontal scroll.

### Post vs Event split (`type` select: "Post" / "Event")
- `/events` (all categories and pages) lists only posts with type "Event"; category filters and page counts only count Events.
- `/posts` lists every post that isn't type "Event": type "Post", missing, or any unexpected value. A post never disappears from both pages.
- Event detail page: back link "All events" → `/events`; no "Other Posts" row.
- Post detail page: back link "Latest updates" → `/posts`; "Other Posts" shows only other Posts (never Events, never the current post), newest `date_posted` first.
- Changing a post's type in Cosmic moves it between the two pages on refresh.
- Verified 2026-12-08 against live data: `/events` shows the 4 Events, `/posts` the 2 Posts; `nald` links back to `/events` with no Other Posts; `demo-post` and `dance-team-stories` link back to `/posts` and list each other. `isEvent` checked for "Event", `{value: "Event"}`, "Post", null, undefined, "", "event", {}, 42 (only the first two are Events).

### Events list (`/events`, row design)
- Banner "Events" (left-aligned); category filters below (stacked on mobile, one row from 640px).
- Each post is a row: red date block (day, then MMM · YYYY), small category · date line, title, one-line description, ↗ arrow; the whole row links to `/events/<slug>`. Rows separated by thin lines.
- Description is plain text: no `#`, `__`, `-`, link/image syntax or HTML tags; long text truncates with an ellipsis on one line.
- Missing date: date block empty but row alignment kept. Missing category/description: omitted.
- With `DANCERS_IMAGE` set: illustration beside the list on ≥1024px only, decorative (hidden from screen readers), never covers row text.
- No horizontal scroll at 375px; title wraps, arrow stays on the right.
- Width: without `DANCERS_IMAGE` the list spans the full content width at every breakpoint; with it, ≥1024px shows list + illustration column, below that the list is full width and the image hidden.
- Order: newest `date_posted` first across all pages (e.g. Feb 2027 before Dec 2026 before Oct 2026), also within a category. Posts with no or invalid date come last.
- Pagination (10 per page, `?page=N`): page numbers zero-padded (01, 02…), current one red/underlined; "Previous" only from page 2; "Next" only before the last page; whole bar hidden when ≤10 events. More than 7 pages: first, last, current ±1 with "…" gaps.
- Pagination keeps the category (`?category=competitions&page=2`); clicking a category goes back to page 1.
- `?page=abc`, `?page=0`, `?page=-1` → page 1. `?page=` past the last page (also within a category) → 404.
- Verified 2026-12-07 with page size temporarily set to 2: 3 pages over 5 posts, Prev/Next correct, `?page=4` 404, filtered `&page=2` 404.

### Posts feed (`/posts`, formerly the events listing)
- Same "Latest Updates" design as below, but with no category filters. Cards link to `/events/<slug>`.
- Renders per request: a new Cosmic post appears on refresh, no redeploy.
- No posts: muted "No posts yet — check back soon!".

### Listing design (Latest Updates) — now `/posts`
- Banner shows "Latest Updates" with double rules; with `BANNER_IMAGE` unset it is plain black, with it set the photo shows behind the title.
- A post with a poster renders `EventCardWithImage`; a post without one renders `EventCardText` (no empty image block).
- Both cards show category · date, title, and a 3-line clamped excerpt; any missing piece is omitted.
- The whole card is a link to `/events/<slug>`.
- Masonry layout: 1 column (<640px), 2 (≥640px), 3 (≥1024px, max). Each post goes into the currently shortest column (image card ≈ 3 text cards), so newest posts stay near the top and gaps fill in. All columns start at the same top edge (no stagger); within a column each card sits directly under the previous one.
- Resizing across 640px / 1024px reflows the columns without a reload.
- Category filters are plain text (no boxes): "All Events" plus categories, active one red; stacked on mobile, one row from 640px.
- Filter list comes from the `category` select's options on the `posts` type, minus "Others". Adding/renaming an option in Cosmic changes the filters without code changes.
- `?category=halftime-shows` shows only posts whose select is "Halftime Shows"; a category with no posts shows the empty state; unknown `?category=` shows all posts with "All Events" active.
- If the post type's options can't be loaded, the page still lists all posts (no filters) instead of 404ing.
- Card and post page show the selected option's text as the category; posts with no category selected omit it.
- Excerpts render markdown: `# H1` / `## h2` show as bold heading lines (smaller than the card title), `__bold__` is bold, `- item` is a bulleted list, `___bold italic___` works. No raw `#`, `__`, or `-` markers visible.
- Works whether `content` is plain markdown or markdown wrapped in HTML (`<p># H1</p>`); line breaks are kept so each heading/list item stays on its own line.
- Markdown links show as underlined text (no link nested inside the card link); images in content are not shown on cards.
- Text like `{new}` or `<$10` displays literally and never crashes the page. Excerpt clamps at 5 lines.

### Post page design (`/events/[slug]`)
- Burgundy banner with a back link (top left: "All events" → `/events` on Events, "Latest updates" → `/posts` on Posts), the title, and a category · date · location line (missing parts omitted).
- With a poster: image in a red frame straddles the banner's bottom edge. Without: no empty frame, content starts right under the banner.
- Content renders markdown full-size: `#`/`##` as centered red display headings, paragraphs, bold/italic, lists centered as a block, links red and opening in a new tab. Works for plain markdown and HTML-wrapped markdown.
- "Other Posts" (Post pages only) shows the newest other Posts by `date_posted`: 3 cards ≥1024px, 2 ≥640px, 1 on mobile. Posts without a poster show a burgundy block instead of an image.
- If fetching other posts fails, the post still renders and the row is hidden.
- Unknown slug still returns 404.
- Share button (banner, right of title): where the browser supports the share sheet (most phones, Safari), it opens with the post title and URL; closing the sheet does nothing else. Elsewhere it copies the URL and shows "Link copied" for ~2s. If clipboard access fails it shows "Couldn't copy link". Status is announced to screen readers; button is keyboard-reachable with a visible focus ring.

### Manual checks
- Widths 375px, 768px, 1024px, 1440px, 1600px: grid goes 1 → 2 → 3 → 3 → 3 columns, no horizontal scroll.
- Keyboard: Tab reaches every card and the back link, with a visible focus ring.
- `prefers-reduced-motion`: hover image zoom is disabled.
- `npm run lint` and `npm run build` pass.

## Bug log
- **Fixed:** events listed in Cosmic's default order (Oct 2026 before Feb 2027 at random). `.sort('-metadata.date_posted')` is silently ignored by Cosmic (ascending and descending returned the same order), so sorting is done in code after loading all matching posts. Regression check: `/events` dates strictly decrease top to bottom and across pages.
- **Changed (Cosmic schema):** `category` moved from a linked `categories` object to a select field. Old code read `category.title` and filtered by object ID, so categories vanished from cards and filters. Now labels come from the select value and filters from the select's options. Regression check: set a post's category in Cosmic, confirm it shows on its card/post page and under its filter.
- **Fixed:** on `/events/[slug]` with a poster, the whole gray content panel rose over the banner instead of only the image. Cause: the image's negative top margin collapsed through the `<article>`. Fix: `flow-root` on the article. Regression check: banner red stays visible on both sides of the image; the panel's side borders start at the banner's bottom edge.
- **Fixed:** card excerpts showed raw markdown (`# H1 ## h2 __Bold__ - item`) on one line. Cause: `content` holds markdown (not HTML as assumed) and the excerpt helper collapsed newlines. Now newlines are preserved and excerpts render via `react-markdown`. Regression check: a post with headings, bold, and a list renders formatted on `/events`.
- **Fixed:** `EventsPage(limit: number = 10)` received Next.js's props object, not a number, so `limit` was never `10`. The page now calls `.limit(10)` directly.
- **Fixed:** an unknown slug on `/events/[slug]` errored instead of returning 404. `if (!event) notFound()` never fired on the array result, and Cosmic actually rejects empty finds with `{ status: 404 }`. The page now maps only that 404 to `notFound()`; other errors still throw. Regression check: visit `/events/does-not-exist` and expect the 404 page.
