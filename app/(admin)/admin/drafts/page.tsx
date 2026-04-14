import { getAdminArticles } from "@/lib/admin-queries";
import { ArticleList } from "@/components/admin/article-list";
import { CreateArticleButton } from "@/components/admin/create-article-button";

export default async function AdminDraftsPage() {
  const articles = await getAdminArticles("draft");

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Черновики</h1>
          <p className="text-sm text-muted-foreground">
            {articles.length} статей ожидают публикации
          </p>
        </div>
        <CreateArticleButton />
      </div>

      <ArticleList articles={articles} showPublishAction />
    </div>
  );
}
