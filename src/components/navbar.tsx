import Link from "next/link";
import { type Locale } from "@/lib/i18n";

const links = [
  { href: "", label: "Home" },
  { href: "/how-to", label: "How to Download" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export function Navbar({ locale }: { locale: Locale }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link className="text-xl font-bold text-brand-700" href={`/${locale}`}>
          InstaDL
        </Link>
        <div className="flex gap-4 text-sm font-medium">
          {links.map((link) => (
            <Link key={link.href} href={`/${locale}${link.href}`} className="hover:text-brand-600">
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
