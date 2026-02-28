import Link from "next/link";
import { localeLabels, locales, type Locale } from "@/lib/i18n";

export function LanguageSwitcher({ locale, path }: { locale: Locale; path?: string }) {
  const suffix = path ?? "";
  return (
    <div className="grid max-h-44 grid-cols-2 gap-2 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 text-sm shadow-sm md:grid-cols-4">
      {locales.map((item) => (
        <Link
          key={item}
          href={`/${item}${suffix}`}
          className={`rounded-md px-3 py-2 ${item === locale ? "bg-brand-600 text-white" : "hover:bg-slate-100"}`}
        >
          {localeLabels[item]}
        </Link>
      ))}
    </div>
  );
}
