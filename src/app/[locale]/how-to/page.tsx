import { normalizeLocale } from "@/lib/i18n";

const steps = [
  "Copy the Instagram post/reel/story URL.",
  "Paste the link in the input box on homepage.",
  "Press Download and wait for processing.",
  "Choose MP4/JPG quality and save the file."
];

export default function HowToPage({ params }: { params: { locale: string } }) {
  const locale = normalizeLocale(params.locale);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">How to download from Instagram</h1>
      <ol className="space-y-3">
        {steps.map((step, idx) => (
          <li key={step} className="rounded-lg border border-slate-200 bg-white p-4">
            <span className="mr-2 font-bold text-brand-700">{idx + 1}.</span>{step}
          </li>
        ))}
      </ol>
      <p className="text-sm text-slate-500">Current locale: {locale}</p>
    </div>
  );
}
