"use client";

import { useState } from "react";

type DownloadResult = {
  success: boolean;
  source?: string;
  title?: string;
  thumbnail?: string;
  media?: { quality: string; type: string; url: string }[];
  message?: string;
};

export function DownloaderForm({ ctaText }: { ctaText: string }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DownloadResult | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      });
      const data = (await response.json()) as DownloadResult;
      setResult(data);
    } catch {
      setResult({ success: false, message: "Request failed. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
      <form className="space-y-4" onSubmit={onSubmit}>
        <label className="text-sm font-medium" htmlFor="instagram-url">
          Instagram URL
        </label>
        <div className="flex flex-col gap-3 md:flex-row">
          <input
            id="instagram-url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            placeholder="https://www.instagram.com/reel/..."
            className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-brand-500 focus:outline-none"
          />
          <button disabled={loading} className="rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700 disabled:opacity-60">
            {loading ? "Loading..." : ctaText}
          </button>
        </div>
      </form>

      {result && (
        <div className="rounded-xl bg-slate-50 p-4">
          {result.success ? (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">{result.title ?? "Results"}</h3>
              {result.thumbnail && <img src={result.thumbnail} alt={result.title ?? "Preview"} className="max-h-56 rounded-lg" />}
              <div className="grid gap-2">
                {result.media?.map((item) => (
                  <a
                    key={`${item.url}-${item.quality}`}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md bg-brand-600 px-4 py-2 text-center text-white hover:bg-brand-700"
                  >
                    {item.type.toUpperCase()} · {item.quality}
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-red-600">{result.message ?? "Unable to process this link."}</p>
          )}
        </div>
      )}
    </section>
  );
}
