import { Bebas_Neue, Jost } from 'next/font/google';

// Placeholder fonts matching the events mockup until the designers confirm the final choices.
// Scoped to the events pages; the site-wide fonts live in src/app/layout.tsx.
export const displayFont = Bebas_Neue({ weight: '400', subsets: ['latin'] });
export const bodyFont = Jost({ subsets: ['latin'] });
