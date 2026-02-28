import Link from "next/link";
import { type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-4 p-6 text-sm text-slate-600 md:grid-cols-2">
        <p>© {new Date().getFullYear()} InstaDL. Built for educational and lawful personal use.</p>
        <div className="flex gap-4 md:justify-end">
          <Link href={`/${locale}/privacy`} className="hover:text-brand-700">Privacy</Link>
          <Link href={`/${locale}/terms`} className="hover:text-brand-700">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
