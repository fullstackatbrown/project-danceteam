import Markdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Compact markdown styles for card excerpts. Headings are styled, not real <h1>-<h6>,
// so they stay smaller than the card title and don't add to the page outline.
// Links render as plain text because the whole card is already a link.
const components: Components = {
    h1: ({ children }) => <p className="text-lg font-semibold text-zinc-900">{children}</p>,
    h2: ({ children }) => <p className="text-base font-semibold text-zinc-900">{children}</p>,
    h3: ({ children }) => <p className="font-semibold text-zinc-800">{children}</p>,
    h4: ({ children }) => <p className="font-semibold">{children}</p>,
    h5: ({ children }) => <p className="font-medium">{children}</p>,
    h6: ({ children }) => <p className="font-medium">{children}</p>,
    p: ({ children }) => <p>{children}</p>,
    strong: ({ children }) => <strong className="font-semibold text-zinc-900">{children}</strong>,
    ul: ({ children }) => <ul className="list-disc pl-5">{children}</ul>,
    ol: ({ children }) => <ol className="list-decimal pl-5">{children}</ol>,
    a: ({ children }) => <span className="underline">{children}</span>,
    img: () => null,
};

export default function MarkdownExcerpt({ source }: { source: string }) {
    return (
        <div className="space-y-1">
            <Markdown remarkPlugins={[remarkGfm]} components={components}>
                {source}
            </Markdown>
        </div>
    );
}
