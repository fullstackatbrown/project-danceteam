// Turns a Cosmic post's content into markdown source for card excerpts.
// Content may be plain markdown, or markdown wrapped in HTML by a rich-text field
// (e.g. "<p># Title</p>"). Line breaks are preserved because markdown needs them
// to end headings and list items.

const ENTITIES: Record<string, string> = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
    '&nbsp;': ' ',
};

export function toMarkdown(content: unknown): string {
    if (typeof content !== 'string') return '';
    return content
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(p|div|li|h[1-6]|blockquote)>/gi, '\n\n') // block ends become paragraph breaks
        .replace(/<[^>]+>/g, '') // drop remaining tags
        .replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (m) => ENTITIES[m])
        .replace(/[ \t]+/g, ' ') // collapse spaces, keep newlines
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}
