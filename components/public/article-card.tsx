import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { formatDate, formatViewCount } from "@/lib/utils";
import { Eye, Clock } from "lucide-react";
import type { Article, Category } from "@/lib/types";

interface ArticleCardProps {
  article: Article & { categories?: Category[] };
  variant?: "default" | "compact" | "hero";
}

export function ArticleCard({ article, variant = "default" }: ArticleCardProps) {
  const category = article.categories?.[0];

  if (variant === "hero") {
    return (
      <Link href={`/blog/${article.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-xl bg-muted">
          {article.cover_image_url ? (
            <Image
              src={article.cover_image_url}
              alt={article.title}
              width={1200}
              height={600}
              className="aspect-[2/1] w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="aspect-[2/1] w-full bg-gradient-to-br from-primary/20 to-primary/5" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
            {category && (
              <Badge className="mb-3 bg-primary text-primary-foreground">{category.name}</Badge>
            )}
            <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              {article.title}
            </h2>
            {article.excerpt && (
              <p className="mt-2 max-w-2xl text-sm text-white/80 sm:text-base">{article.excerpt}</p>
            )}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {article.reading_time_minutes} мин
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" />
                  {formatViewCount(article.view_count)}
                </span>
                {article.published_at && <span>{formatDate(article.published_at)}</span>}
              </div>
              <span className="inline-flex w-full shrink-0 items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 shadow-md transition group-hover:bg-white/95 sm:w-auto">
                Читать
              </span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link href={`/blog/${article.slug}`} className="group flex gap-4">
        <div className="flex-1">
          {category && (
            <span className="text-xs font-medium text-primary">{category.name}</span>
          )}
          <h3 className="mt-0.5 text-sm font-bold leading-snug tracking-tight transition-colors group-hover:text-primary">
            {article.title}
          </h3>
          <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
            {article.published_at && <span>{formatDate(article.published_at)}</span>}
            <span className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              {formatViewCount(article.view_count)}
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${article.slug}`} className="group block">
      {article.cover_image_url && (
        <div className="mb-3 overflow-hidden rounded-lg">
          <Image
            src={article.cover_image_url}
            alt={article.title}
            width={600}
            height={340}
            className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <div>
        {category && (
          <span className="text-xs font-medium text-primary">{category.name}</span>
        )}
        <h3 className="mt-1 text-base font-bold leading-snug tracking-tight transition-colors group-hover:text-primary sm:text-lg">
          {article.title}
        </h3>
        <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
          {article.published_at && <span>{formatDate(article.published_at)}</span>}
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {article.reading_time_minutes} мин
          </span>
          <span className="flex items-center gap-1">
            <Eye className="h-3 w-3" />
            {formatViewCount(article.view_count)}
          </span>
        </div>
      </div>
    </Link>
  );
}
