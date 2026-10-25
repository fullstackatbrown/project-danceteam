import Link from "next/link";

const links = [
  // TODO: Update your page's link here accordingly
  { label: "About", href: "/not-found" },
  { label: "Team", href: "/team" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Videos", href: "/videos" },
  { label: "Sponsors", href: "/not-found" },
];

export default function Navbar() {
  return (
    <nav className="border-b border-zinc-200 py-4 dark:border-zinc-800">
      <div className="content-width flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Brown Dance Team
        </Link>
        <ul className="flex items-center gap-6 text-sm text-zinc-600 dark:text-zinc-400">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="hover:text-black dark:hover:text-white"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
