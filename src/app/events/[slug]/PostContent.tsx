import Markdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { displayFont } from '../fonts';
import { toMarkdown } from '../excerpt';

// Full-size markdown styles for a post's body, following the post page mockup:
// centered red display headings, readable body text, lists centered as a block.
const heading = `${displayFont.className} text-center leading-tight text-[#a51c24]`;
const components: Components = {
    h1: ({ children }) => <h2 className={`${heading} text-4xl sm:text-5xl`}>{children}</h2>,
    h2: ({ children }) => <h2 className={`${heading} text-3xl sm:text-4xl`}>{children}</h2>,
    h3: ({ children }) => <h3 className={`${heading} text-2xl sm:text-3xl`}>{children}</h3>,
    h4: ({ children }) => <h4 className={`${heading} text-xl sm:text-2xl`}>{children}</h4>,
    h5: ({ children }) => <h5 className={`${heading} text-lg`}>{children}</h5>,
    h6: ({ children }) => <h6 className={`${heading} text-base`}>{children}</h6>,
    p: ({ children }) => <p className="leading-loose">{children}</p>,
    strong: ({ children }) => <strong className="font-semibold text-zinc-900">{children}</strong>,
    ul: ({ children }) => <ul className="mx-auto w-fit list-disc space-y-1 pl-5 text-left">{children}</ul>,
    ol: ({ children }) => <ol className="mx-auto w-fit list-decimal space-y-1 pl-5 text-left">{children}</ol>,
    a: ({ href, children }) => (
        <a href={href} className="text-[#a51c24] underline underline-offset-2 hover:text-[#7a1712]" target="_blank" rel="noopener noreferrer">
            {children}
        </a>
    ),
    img: ({ src, alt }) => (typeof src === 'string' ? <img src={src} alt={alt ?? ''} className="mx-auto h-auto max-w-full" loading="lazy" /> : null),
    hr: () => <hr className="border-zinc-300" />,
    blockquote: ({ children }) => <blockquote className="border-l-4 border-[#a51c24] pl-4 italic">{children}</blockquote>,
};

export default function PostContent({ content }: { content: unknown }) {
    const source = toMarkdown(content);
    if (!source) return null;
    return (
        <div className="space-y-6 text-sm text-zinc-800 sm:text-base">
            <Markdown remarkPlugins={[remarkGfm]} components={components}>
                {source}
            </Markdown>
        </div>
    );
}
