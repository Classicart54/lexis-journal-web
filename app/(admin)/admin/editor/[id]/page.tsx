import { notFound } from "next/navigation";
import { getAdminArticleById } from "@/lib/admin-queries";
import { getCategories } from "@/lib/queries";
import { ArticleEditor } from "@/components/editor/article-editor";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditorPage({ params }: PageProps) {
  const { id } = await params;

  const [article, categories] = await Promise.all([
    getAdminArticleById(id),
    getCategories(),
  ]);

  if (!article) notFound();

  return (
    <ArticleEditor
      article={article}
      allCategories={categories}
    />
  );
}
