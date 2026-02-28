const faq = [
  { q: "Is this tool free?", a: "Yes, it is free for basic usage." },
  { q: "Can I download private videos?", a: "No, only publicly accessible URLs are supported." },
  { q: "Do you store downloaded files?", a: "No, processing is temporary and only metadata is returned." },
  { q: "Is login required?", a: "No account is required." }
];

export default function FaqPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">FAQ</h1>
      {faq.map((item) => (
        <details key={item.q} className="rounded-xl border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer font-semibold">{item.q}</summary>
          <p className="mt-2 text-slate-700">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
