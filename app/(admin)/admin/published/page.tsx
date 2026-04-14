import { getAdminArticles } from "@/lib/admin-queries";
import { ArticleList } from "@/components/admin/article-list";
import { AdminArticlesFilters } from "@/components/admin/admin-articles-filters";

export default async function AdminPublishedPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const sp = await searchParams;
  const articles = await getAdminArticles("published", {
    q: sp.q,
    categoryId: sp.category,
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Опубликовано</h1>
        <p className="text-sm text-muted-foreground">
          {articles.length} опубликованных статей
        </p>
      </div>

      <AdminArticlesFilters searchParams={sp} resetHref="/admin/published" />

      <ArticleList articles={articles} showUnpublishAction />
    </div>
  );
}
