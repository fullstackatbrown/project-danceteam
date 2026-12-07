import { Bebas_Neue, Be_Vietnam_Pro, Space_Grotesk } from "next/font/google";

// Titles
export const titleFont = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
});

// Blog post titles
export const blogTitleFont = Be_Vietnam_Pro({
  weight: "900",
  subsets: ["latin"],
  variable: "--font-be-vietnam-pro",
});

// Small text
export const smallTextFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

// TODO: old names, kept so existing pages keep working until switched over
//       new code should use titleFont / smallTextFont
export const displayFont = titleFont;
export const bodyFont = smallTextFont;
