# Events pages

`/events` loads up to 50 objects of type `posts` from Cosmic. Each post is shown as a card with its category label, post name, date posted, optional poster and location, and a markdown-rendered excerpt of its content. The card links to `/events/[slug]`, which renders the full content as markdown.

Cosmic returns only published posts by default, so drafts stay hidden. Categories (Halftime Shows, Competitions, Community Performances, Others) are `categories` objects linked through the `category` field and expanded with `depth(1)`.

Filter chips above the grid link to `/events?category=<slug>`. The page loads the category list from Cosmic, then queries posts by that category's ID. A missing or unknown `category` shows all posts, and an empty category shows a "No posts in this category yet" message.

The `[slug]` page follows `[slug]/agents/post_design.png`: a burgundy banner with an "All events" link and the title, an optional framed image overlapping the banner, the post content rendered as markdown (`PostContent.tsx`), a share button (`ShareButton.tsx`: native share sheet, falling back to copying the link), and an "Other Posts" row of the 3 most recent posts (`OtherPostCard.tsx`; 2 on tablet, 1 on mobile). Both pages use the shared Cosmic client in `src/lib/cosmic.ts`, configured with environment variables.

The listing follows the "Latest Updates" mockup (`agents/events_design.png`): a banner (set `BANNER_IMAGE` in `page.tsx` to add the photo), text category filters, and a staggered masonry layout (1–3 columns) from `MasonryGrid.tsx`. Card excerpts render the post's markdown (`excerpt.ts` → `MarkdownExcerpt.tsx`, using `react-markdown` + `remark-gfm`). Posts with a poster use `EventCardWithImage.tsx`, others use `EventCardText.tsx`. Fonts (Bebas Neue, Jost) are placeholders in `fonts.ts` until the designers confirm them. Dates are formatted by `formatEventDate.ts`. Missing posters, locations, categories, or content are skipped instead of crashing the page. See `testing.md` at the repo root for the manual test checklist.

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
