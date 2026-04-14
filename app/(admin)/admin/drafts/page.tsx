import { getAdminArticles } from "@/lib/admin-queries";
import { ArticleList } from "@/components/admin/article-list";
import { CreateArticleButton } from "@/components/admin/create-article-button";
import { AdminArticlesFilters } from "@/components/admin/admin-articles-filters";

export default async function AdminDraftsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const sp = await searchParams;
  const articles = await getAdminArticles("draft", {
    q: sp.q,
    categoryId: sp.category,
  });

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Черновики</h1>
          <p className="text-sm text-muted-foreground">
            {articles.length} статей ожидают публикации
          </p>
        </div>
        <CreateArticleButton />
      </div>

      <AdminArticlesFilters searchParams={sp} resetHref="/admin/drafts" />

      <ArticleList articles={articles} showPublishAction />
    </div>
  );
}
