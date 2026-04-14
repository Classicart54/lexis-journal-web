import { getAdminArticles } from "@/lib/admin-queries";
import { ArticleList } from "@/components/admin/article-list";

export default async function AdminPublishedPage() {
  const articles = await getAdminArticles("published");

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Опубликовано</h1>
        <p className="text-sm text-muted-foreground">
          {articles.length} опубликованных статей
        </p>
      </div>

      <ArticleList articles={articles} showUnpublishAction />
    </div>
  );
}
