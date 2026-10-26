import { FaInstagram, FaYoutube } from "react-icons/fa6";

const socials = [
  {
    label: "Instagram",
    href: "/not-found",
    Icon: FaInstagram,
  },
  {
    label: "YouTube",
    href: "/not-found",
    Icon: FaYoutube,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-6 text-sm text-zinc-500 dark:border-zinc-800">
      <div className="content-width flex items-center justify-between">
        <span>© Brown Dance Team</span>
        <ul className="flex items-center gap-4">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                className="hover:text-black dark:hover:text-white"
              >
                <Icon className="h-5 w-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
