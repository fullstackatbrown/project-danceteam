# Events pages

`/events` lists Cosmic `posts` objects whose `type` select is "Event" as rows, 10 per page, following the events mockup: a banner, text category filters, and a list where each row shows a date block (day, month · year), category · date, title, a one-line description, and an arrow. Rows link to `/events/[slug]`. Without an illustration the list spans the full content width; with one, laptops (≥1024px) show a flexible list column plus a fixed illustration column on the right (set `DANCERS_IMAGE` in `EventsEmptyState.tsx`; set `BANNER_IMAGE` in `page.tsx` for the banner photo).

Events are sorted newest first by `date_posted` (missing/invalid dates last). Cosmic ignores sorting on metadata fields, so the page loads all matching posts (up to 1000, `MAX_EVENTS`), sorts them in code (`sortNewestFirst`), and slices out the current page. Pagination uses `?page=N` (`paging.ts` helpers, `Pagination.tsx` links): page numbers, "Previous" from page 2, "Next" until the last page, hidden when everything fits on one page. Links keep the active category; changing category returns to page 1. A non-numeric or < 1 `page` means page 1; a page past the end returns 404.

Events and posts are both `posts` objects, split by the `type` select ("Post" or "Event"; helpers in `postType.ts`). `/events` queries only `type = Event`; everything else, including a missing or unexpected type, counts as a Post and appears on `/posts`, so nothing disappears from the site. For events the date is `date_posted` and the description is the post content as one line of plain text (`toPlainText` in `excerpt.ts`), until a dedicated short-description field exists.

Cosmic returns only published posts by default, so drafts stay hidden. `category` is a select (dropdown) field on the `posts` type; a post stores the chosen option's text (e.g. "Halftime Shows"). Helpers live in `categories.ts`.

Filters link to `/events?category=<slug>`, where the slug is made from the option text ("Halftime Shows" → `halftime-shows`). The filter list is read from the select's options on the `posts` type, so editors can add or rename categories in Cosmic without code changes; "Others" is left out of the filters. The page then queries posts whose `metadata.category` equals that option's text. A missing or unknown `category` shows all posts, any page with no posts shows the "No upcoming events — keep checking!" empty state (`EventsEmptyState.tsx`), and if the options can't be loaded the page shows all posts without filters.

The `[slug]` page (shared by `/events` and `/posts`) follows `[slug]/agents/post_design.png`: a burgundy banner with a back link and the title (Events: "All events" → `/events`; Posts: "Latest updates" → `/posts`), an optional framed image overlapping the banner, the post content rendered as markdown (`PostContent.tsx`), a share button (`ShareButton.tsx`: native share sheet, falling back to copying the link), and, on Post pages only, an "Other Posts" row of the 3 newest other Posts by `date_posted` (`OtherPostCard.tsx`; 2 on tablet, 1 on mobile). Event pages hide that row.

The "Latest Updates" masonry feed that used to live here is now `/posts` (see `src/app/posts/README.md`). Shared helpers stay in this directory: `fonts.ts` (placeholder Bebas Neue / Jost), `formatEventDate.ts`, `excerpt.ts`, `categories.ts`, `postType.ts`, `types.ts`. All pages use the Cosmic client in `src/lib/cosmic.ts`. Missing dates, categories, or content are skipped instead of crashing the page. See `testing.md` at the repo root for the manual test checklist.

## App layout

```text
src/app/
├── events/
│   ├── [slug]/
│   │   ├── OtherPostCard.tsx  # Card in the "Other Posts" row
│   │   ├── PostContent.tsx    # Markdown rendering for the post body
│   │   ├── ShareButton.tsx    # Share sheet / copy-link button (client)
│   │   └── page.tsx           # Individual post/event page
│   ├── EventRow.tsx           # One row of the events list
│   ├── EventsEmptyState.tsx   # "No upcoming events" state + dancers image setting
│   ├── Pagination.tsx         # Prev / page numbers / Next links
│   ├── categories.ts          # Category select helpers (label, slug, options)
│   ├── excerpt.ts             # Post content → markdown / plain text
│   ├── fonts.ts               # Display and body fonts
│   ├── formatEventDate.ts     # Date formatting
│   ├── paging.ts              # Page parsing, page-number list, page links, date sort
│   ├── postType.ts            # Post vs Event (`type` select)
│   ├── types.ts               # Cosmic post shape
│   ├── README.md
│   └── page.tsx               # Events list
└── posts/
    ├── MarkdownExcerpt.tsx    # Markdown rendering for cards
    ├── MasonryGrid.tsx        # Masonry card columns (client)
    ├── PostCardText.tsx       # Post card without image
    ├── PostCardWithImage.tsx  # Post card with image
    ├── README.md
    └── page.tsx               # "Latest Updates" feed
```
