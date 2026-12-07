# Events pages

`/events` loads up to 50 objects of type `posts` from Cosmic. Each post is shown as a card with its category label, post name, date posted, optional poster and location, and a markdown-rendered excerpt of its content. The card links to `/events/[slug]`, which renders the full content as markdown.

Cosmic returns only published posts by default, so drafts stay hidden. `category` is a select (dropdown) field on the `posts` type; a post stores the chosen option's text (e.g. "Halftime Shows"). Helpers live in `categories.ts`.

Filters above the grid link to `/events?category=<slug>`, where the slug is made from the option text ("Halftime Shows" → `halftime-shows`). The filter list is read from the select's options on the `posts` type, so editors can add or rename categories in Cosmic without code changes; "Others" is left out of the filters. The page then queries posts whose `metadata.category` equals that option's text. A missing or unknown `category` shows all posts, an empty category shows a "No posts in this category yet" message, and if the options can't be loaded the page shows all posts without filters.

The `[slug]` page follows `[slug]/agents/post_design.png`: a burgundy banner with an "All events" link and the title, an optional framed image overlapping the banner, the post content rendered as markdown (`PostContent.tsx`), a share button (`ShareButton.tsx`: native share sheet, falling back to copying the link), and an "Other Posts" row of the 3 most recent posts (`OtherPostCard.tsx`; 2 on tablet, 1 on mobile). Both pages use the shared Cosmic client in `src/lib/cosmic.ts`, configured with environment variables.

The listing follows the "Latest Updates" mockup (`agents/events_design.png`): a banner (set `BANNER_IMAGE` in `page.tsx` to add the photo), text category filters, and a masonry layout (1–3 columns, variable-height cards packed under each other) from `MasonryGrid.tsx`. Card excerpts render the post's markdown (`excerpt.ts` → `MarkdownExcerpt.tsx`, using `react-markdown` + `remark-gfm`). Posts with a poster use `EventCardWithImage.tsx`, others use `EventCardText.tsx`. Fonts (Bebas Neue, Jost) are placeholders in `fonts.ts` until the designers confirm them. Dates are formatted by `formatEventDate.ts`. Missing posters, locations, categories, or content are skipped instead of crashing the page. See `testing.md` at the repo root for the manual test checklist.

## App layout

```text
src/
├── app/
│   ├── events/
│   │   ├── [slug]/
│   │   │   ├── OtherPostCard.tsx  # Card in the "Other Posts" row
│   │   │   ├── PostContent.tsx    # Markdown rendering for the post body
│   │   │   ├── ShareButton.tsx    # Share sheet / copy-link button (client)
│   │   │   └── page.tsx   # Individual event page
│   │   ├── EventCardText.tsx       # Post card without image
│   │   ├── EventCardWithImage.tsx  # Post card with image
│   │   ├── MasonryGrid.tsx         # Staggered card columns (client)
│   │   ├── categories.ts  # Category select helpers (label, slug, options)
│   │   ├── excerpt.ts     # Post content → markdown source
│   │   ├── MarkdownExcerpt.tsx     # Markdown rendering for cards
│   │   ├── fonts.ts       # Events page fonts
│   │   ├── README.md      # Events page notes
│   │   └── page.tsx       # Events listing
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx         # Shared app layout
│   └── page.tsx           # Home page
└── lib/
    └── cosmic.ts          # Cosmic client setup
```
