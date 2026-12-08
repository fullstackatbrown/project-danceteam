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

// One-line plain text of a post's content for list rows: markdown syntax removed,
// e.g. "# Auditions\n__Open__ to all" -> "Auditions Open to all".
export function toPlainText(content: unknown): string {
    return toMarkdown(content)
        .split('\n')
        .map((line) => line.replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/, ''))
        .join(' ')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // images
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links -> their text
        .replace(/(\*{1,3}|_{1,3}|~~|`)(\S(?:.*?\S)?)\1/g, '$2') // emphasis, strike, code
        .replace(/\s+/g, ' ')
        .trim();
}
