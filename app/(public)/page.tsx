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
import { CATEGORIES } from "@/lib/constants";

export const revalidate = 60;

export default async function HomePage() {
  const [featured, { articles: latest }, categoriesWithCounts] = await Promise.all([
    getFeaturedArticle(),
    getPublishedArticles({ limit: 9 }),
    getCategoriesWithCounts(),
  ]);

  const displayCategories = CATEGORIES.slice(0, 3);
  const categoryBlocks = await Promise.all(
    displayCategories.map((c) => getArticlesByCategory(c.slug, 3))
  );

  const feedArticles = featured
    ? latest.filter((a) => a.id !== featured.id).slice(0, 6)
    : latest.slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Hero */}
      {featured && (
        <section className="mb-12">
          <ArticleCard article={featured} variant="hero" />
        </section>
      )}

      {/* Latest articles feed */}
      {feedArticles.length > 0 && (
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Свежее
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

      {/* Category blocks */}
      <div className="mb-16 space-y-16">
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
