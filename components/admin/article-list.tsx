"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { publishArticle, unpublishArticle, deleteArticle } from "@/lib/admin-actions";
import { Pencil, Trash2, Eye, Send, ArchiveRestore } from "lucide-react";
import type { Article, Category } from "@/lib/types";

interface ArticleListProps {
  articles: (Article & { categories: Category[] })[];
  showPublishAction?: boolean;
  showUnpublishAction?: boolean;
}

export function ArticleList({
  articles,
  showPublishAction = false,
  showUnpublishAction = false,
}: ArticleListProps) {
  const router = useRouter();

  async function handlePublish(id: string) {
    if (!confirm("Опубликовать статью?")) return;
    await publishArticle(id);
    router.refresh();
  }

  async function handleUnpublish(id: string) {
    if (!confirm("Снять с публикации?")) return;
    await unpublishArticle(id);
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Удалить статью? Это действие необратимо.")) return;
    await deleteArticle(id);
    router.refresh();
  }

  if (articles.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border py-16 text-center text-muted-foreground">
        Нет статей
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {articles.map((article) => (
        <div
          key={article.id}
          className="flex items-center gap-4 rounded-xl border border-border bg-background p-4 transition-colors hover:bg-muted/50"
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <Badge
                variant={article.status === "published" ? "default" : "secondary"}
              >
                {article.status === "published" ? "Опубликовано" : "Черновик"}
              </Badge>
              {article.categories.map((cat) => (
                <Badge key={cat.id} variant="outline">
                  {cat.name}
                </Badge>
              ))}
            </div>
            <h3 className="mt-1 truncate text-sm font-semibold">{article.title}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Обновлено: {formatDate(article.updated_at)}
              {article.published_at && ` · Опубликовано: ${formatDate(article.published_at)}`}
            </p>
          </div>

          <div className="flex items-center gap-1">
            {article.status === "published" && (
              <Link href={`/blog/${article.slug}`} target="_blank">
                <Button variant="ghost" size="sm" title="Как на сайте">
                  <Eye className="h-4 w-4" />
                </Button>
              </Link>
            )}
            {article.status === "draft" && (
              <Link href={`/admin/preview/${article.id}`} target="_blank">
                <Button variant="ghost" size="sm" title="Превью черновика">
                  <Eye className="h-4 w-4" />
                </Button>
              </Link>
            )}
            <Link href={`/admin/editor/${article.id}`}>
              <Button variant="ghost" size="sm" title="Редактировать">
                <Pencil className="h-4 w-4" />
              </Button>
            </Link>
            {showPublishAction && (
              <Button
                variant="ghost"
                size="sm"
                title="Опубликовать"
                onClick={() => handlePublish(article.id)}
              >
                <Send className="h-4 w-4" />
              </Button>
            )}
            {showUnpublishAction && (
              <Button
                variant="ghost"
                size="sm"
                title="Снять с публикации"
                onClick={() => handleUnpublish(article.id)}
              >
                <ArchiveRestore className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              title="Удалить"
              onClick={() => handleDelete(article.id)}
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
