# Posts page

`/posts` is the "Latest Updates" feed (mockup: `src/app/events/agents/events_design.png`). It shows every Cosmic `posts` object that isn't explicitly an Event (`type` select ≠ "Event"; a missing type counts as a Post) as cards in a masonry layout (1–3 columns, `MasonryGrid.tsx`). Posts with a poster use `PostCardWithImage.tsx`, others `PostCardText.tsx`; both show category · date, title, and a markdown-rendered excerpt (`MarkdownExcerpt.tsx`). There is no category filtering here. The Event filter runs in code because Cosmic can't match "not Event or missing" in one query.

Cards open the shared post page at `/events/[slug]`. Fonts, date formatting, content conversion, categories and the post type come from `src/app/events/`. Set `BANNER_IMAGE` in `page.tsx` for the banner photo. The page renders on every request so new posts appear without a redeploy.

Not yet linked from the navbar (managed by the PM).
