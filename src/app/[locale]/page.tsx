import { DownloaderForm } from "@/components/downloader-form";
import { LanguageSwitcher } from "@/components/language-switcher";
import { copyByLocale, normalizeLocale } from "@/lib/i18n";

const features = [
  "Download HD Instagram Reels",
  "Save photo and carousel posts",
  "Support story and IGTV links",
  "No watermark processing"
];

export default function LocalizedHome({ params }: { params: { locale: string } }) {
  const locale = normalizeLocale(params.locale);
  const copy = copyByLocale[locale];

  return (
    <div className="space-y-8">
      <section className="space-y-4 rounded-3xl bg-gradient-to-r from-brand-700 to-brand-500 p-8 text-white">
        <h1 className="text-3xl font-bold md:text-5xl">{copy.title}</h1>
        <p className="max-w-3xl text-base md:text-lg">{copy.subtitle}</p>
      </section>

      <LanguageSwitcher locale={locale} />
      <DownloaderForm ctaText={copy.cta} />

      <section className="grid gap-4 md:grid-cols-2">
        {features.map((feature) => (
          <article key={feature} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold">{feature}</h2>
          </article>
        ))}
      </section>
    </div>
  );
}
