import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { normalizeLocale } from "@/lib/i18n";

export default function LocaleLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  const locale = normalizeLocale(params.locale);
  return (
    <>
      <Navbar locale={locale} />
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      <Footer locale={locale} />
    </>
  );
}
