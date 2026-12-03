import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaYoutube } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";

const EMAIL = "athleticsdanceteam@brown.edu";

const links = [
  { label: "About the team", href: "/about", arrow: true },
  { label: "Photo gallery", href: "/gallery", arrow: true },
  { label: "Support the team", href: "/sponsors", arrow: true },
];

const socials = [
  { label: "Instagram", href: "/not-found", Icon: FaInstagram },
  { label: "YouTube", href: "/not-found", Icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="bg-brand-brown text-white">
      <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-10 md:px-20 md:pb-16 md:pt-[72px]">
        {/* top row: logo + heading/email, and links */}
        <div className="flex flex-col gap-6 md:flex-row md:justify-between md:gap-10">
          <div className="flex items-start gap-5 md:gap-7">
            {/* white backing for now, until a transparent logo is available */}
            <div className="shrink-0 bg-white p-1">
              <Image
                src="/logo.png"
                draggable={false}
                alt="Brown Dance"
                width={417}
                height={634}
                className="pointer-events-none h-[52px] w-auto select-none md:h-[58px]"
              />
            </div>
            <div>
              <h2 className="font-display text-[40px] leading-none md:text-5xl">
                Stay in touch
              </h2>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-3 block text-[10px] underline underline-offset-2 md:text-xs"
              >
                {EMAIL}
              </a>
            </div>
          </div>

          <ul className="flex flex-col gap-3 md:mr-[200px] md:gap-[14px] md:pt-1">
            {links.map(({ label, href, arrow }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="inline-flex items-center gap-1 underline-offset-4 hover:underline font-display text-xs uppercase tracking-wide text-white/80 md:font-sans md:text-sm md:normal-case md:tracking-normal md:text-white"
                >
                  {label}
                  {arrow && <FiArrowUpRight aria-hidden className="h-3 w-3" />}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <hr className="mb-8 mt-10 border-white/60 md:mb-[60px] md:mt-[60px]" />

        {/* bottom row: location + socials */}
        <div className="flex items-center justify-between">
          <span className="font-display text-xs uppercase tracking-wide text-white/80 md:font-sans md:text-xs md:normal-case md:tracking-normal md:text-white">
            Providence, Rhode Island
          </span>
          <ul className="flex items-center gap-6 md:gap-8">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon className="h-7 w-7 md:h-6 md:w-6" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
