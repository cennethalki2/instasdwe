import Link from "next/link";
import { posts } from "@/lib/posts";
import { normalizeLocale } from "@/lib/i18n";

const PAGE_SIZE = 6;

export default function BlogPage({
  params,
  searchParams
}: {
  params: { locale: string };
  searchParams: { page?: string };
}) {
  const locale = normalizeLocale(params.locale);
  const currentPage = Math.max(Number(searchParams.page ?? "1") || 1, 1);
  const totalPages = Math.ceil(posts.length / PAGE_SIZE);
  const page = Math.min(currentPage, totalPages);
  const start = (page - 1) * PAGE_SIZE;
  const visible = posts.slice(start, start + PAGE_SIZE);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Blog</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((post) => (
          <article key={post.slug} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p className="mt-2 text-slate-600">{post.excerpt}</p>
          </article>
        ))}
      </div>
      <div className="flex items-center justify-center gap-2">
        <Link
          href={`/${locale}/blog?page=${Math.max(page - 1, 1)}`}
          className="rounded-md border border-slate-300 px-3 py-2 hover:bg-slate-100"
        >
          Prev
        </Link>
        <span className="rounded-md bg-brand-600 px-4 py-2 text-white">
          {page} / {totalPages}
        </span>
        <Link
          href={`/${locale}/blog?page=${Math.min(page + 1, totalPages)}`}
          className="rounded-md border border-slate-300 px-3 py-2 hover:bg-slate-100"
        >
          Next
        </Link>
      </div>
    </div>
  );
}
