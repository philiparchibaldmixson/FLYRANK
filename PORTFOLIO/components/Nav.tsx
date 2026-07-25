import Link from "next/link";
import CTAButton from "./CTAButton";

const links = [
  { href: "/work", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="border-b border-slate/20">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="font-heading font-bold uppercase tracking-wordmark text-ink"
        >
          Filipe Reis
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-sm text-slate hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <CTAButton size="sm" />
      </div>
    </header>
  );
}
