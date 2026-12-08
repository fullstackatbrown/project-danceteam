# Events & Latest Updates

The website has two pages fed by the same Cosmic content:

- **Events** (`/events`) lists upcoming and past events, newest first, 10 per page. Visitors can filter by category.
- **Latest Updates** (`/posts`) shows news and announcements as cards.

Clicking any event or update opens its own page with the full content and a share button.

## Adding a new event or update

1. In the Cosmic dashboard, open **Posts** and click to add a new post.
2. Fill in the fields:
   - **Post Name**: the title shown on the site.
   - **Date Posted**: the event date (Events are sorted by this date).
   - **Type**: **Event** or **Post** (see below).
   - **Category**: pick one from the dropdown (see below).
   - **Content**: the full text. You can use simple formatting: `# Heading`, `__bold__`, `- list item`, and links. On the Events list, the beginning of the content is shown as a one-line description, so start with a short summary sentence.
   - **Location** (optional): shown under the title.
   - **Poster** (optional): an image shown on the post's page and on the Latest Updates cards. Events in the list don't show images.
3. Click **Publish**. Drafts are not shown on the site. Changes appear when the page is refreshed, with no need to redeploy the site.

## Event or Post?

The **Type** field decides where the post appears:

- **Event**: listed on the Events page. Its page links back to "All events".
- **Post**: listed on Latest Updates. Its page links back to "Latest updates" and suggests 3 other recent posts.

If the type is ever left empty, the post goes to Latest Updates, so nothing disappears.

## Categories

Choose a category from the **Category** dropdown on each post. The filter buttons on the Events page are built from this dropdown's options automatically.

- To add or rename a category, edit the **Category** field's options on the Posts object type in Cosmic. The filters update on their own. After renaming, re-select the new name on existing posts, otherwise they won't show under the renamed filter.
- **Others** has no filter button of its own, but those events still appear under "All Events".
- If a category has no events, its filter shows "No upcoming events — keep checking!"

---

Developers: see [DESIGN.md](./DESIGN.md) for implementation details.
