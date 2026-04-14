import type { Metadata } from "next";
import { ArticleCard } from "@/components/public/article-card";
import { searchArticles } from "@/lib/queries";
import { Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Поиск",
  robots: { index: false },
};

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = q?.trim() || "";
  const articles = query ? await searchArticles(query) : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-black uppercase tracking-tight">Поиск</h1>
        {query && (
          <p className="mt-2 text-muted-foreground">
            Результаты по запросу «{query}»: {articles.length}
          </p>
        )}
      </header>

      {/* Search form */}
      <form action="/search" className="mb-8">
        <div className="relative max-w-xl">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            name="q"
            defaultValue={query}
            placeholder="Что ищете?"
            className="h-12 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-base focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </form>

      {query && articles.length === 0 && (
        <p className="py-12 text-center text-muted-foreground">
          По запросу «{query}» ничего не найдено
        </p>
      )}

      {articles.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
