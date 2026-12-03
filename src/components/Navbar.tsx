import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Events", href: "/events" },
  { label: "Videos", href: "/videos" },
  { label: "Gallery", href: "/gallery" },
];

export default function Navbar() {
  return (
    <nav className="flex h-16 items-stretch overflow-hidden whitespace-nowrap bg-brand-red font-display uppercase text-white md:h-20 xl:h-26">
      {/* white logo block */}
      <div className="flex w-11.25 shrink-0 items-center justify-center bg-white md:w-30 lg:w-36 xl:w-42.5">
        <Image
          src="/logo.png"
          draggable={false}
          alt="Brown Dance"
          width={417}
          height={634}
          priority
          className="pointer-events-none h-11.5 w-auto select-none md:h-14 xl:h-19"
        />
      </div>

      <ul className="flex flex-1 items-center gap-3 pl-4.5 text-[13px] md:gap-5 md:pl-8 md:text-lg lg:gap-7 lg:pl-12 lg:text-[22px] xl:gap-9 xl:pl-17.5 xl:text-[28px]">
        {links.map(({ href, label }) => (
          <li key={label}>
            <Link href={href} className="underline-offset-4 hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>

      {/* call-to-action: shorter label on mobile */}
      <Link
        href="/sponsors"
        className="flex items-center underline-offset-4 hover:underline pr-5 text-[13px] text-white/80 [text-shadow:0_2px_4px_rgb(0_0_0/0.35)] md:pr-8 md:text-lg lg:text-[22px] xl:pr-16.75 xl:text-[28px]"
      >
        <span className="lg:hidden">Sponsors</span>
        <span className="hidden lg:inline">Support the Team</span>
      </Link>
    </nav>
  );
}
