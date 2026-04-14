import { ArticleCard } from "@/components/public/article-card";
import { CategoryBlock } from "@/components/public/category-block";
import { CategoryCounters } from "@/components/public/category-counters";
import { LeadMagnet } from "@/components/public/lead-magnet";
import {
  getFeaturedArticle,
  getPublishedArticles,
  getCategoriesWithCounts,
  getArticlesByCategory,
} from "@/lib/queries";
import { HOME_INDUSTRY_BLOCK_SLUGS } from "@/lib/constants";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const revalidate = 60;

export default async function HomePage() {
  const [featured, { articles: latest }, categoriesWithCounts] = await Promise.all([
    getFeaturedArticle(),
    getPublishedArticles({ limit: 9 }),
    getCategoriesWithCounts(),
  ]);

  const categoryBlocks = await Promise.all(
    HOME_INDUSTRY_BLOCK_SLUGS.map((slug) => getArticlesByCategory(slug, 3))
  );

  const feedArticles = featured
    ? latest.filter((a) => a.id !== featured.id).slice(0, 6)
    : latest.slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {!isSupabaseConfigured() && (
        <div
          className="mb-8 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-foreground"
          role="status"
        >
          <strong className="font-semibold">База не подключена.</strong> Укажите в{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">.env.local</code> ключи Supabase
          (см. README) — тогда появятся статьи и поиск.
        </div>
      )}

      {/* Hero */}
      {featured && (
        <section className="mb-12">
          <ArticleCard article={featured} variant="hero" />
        </section>
      )}

      {/* Лента «конвейера» — свежие материалы */}
      {feedArticles.length > 0 && (
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Конвейер: свежее
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {feedArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* Lead magnet */}
      <section className="mb-16">
        <LeadMagnet />
      </section>

      {/* Индустриальные блоки по болям (как в карте продукта) */}
      <div className="mb-16 space-y-16">
        <header>
          <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Разборы по болям
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Возражения клиентов, найм в ОП и нейросети — отдельные потоки материалов, как у лучших
            медиа по нишам.
          </p>
        </header>
        {categoryBlocks.map(({ category, articles }) =>
          category ? (
            <CategoryBlock key={category.id} category={category} articles={articles} />
          ) : null
        )}
      </div>

      {/* Category counters */}
      {categoriesWithCounts.length > 0 && (
        <section className="mb-16 rounded-xl border border-border p-6 sm:p-8">
          <CategoryCounters categories={categoriesWithCounts} />
        </section>
      )}
    </div>
  );
}
