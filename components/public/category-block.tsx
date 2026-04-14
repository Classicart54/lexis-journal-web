import Link from "next/link";
import { ArticleCard } from "./article-card";
import { ChevronRight } from "lucide-react";
import type { Article, Category } from "@/lib/types";

interface CategoryBlockProps {
  category: Category;
  articles: (Article & { categories?: Category[] })[];
}

export function CategoryBlock({ category, articles }: CategoryBlockProps) {
  if (articles.length === 0) return null;

  return (
    <section>
      <div className="mb-6 flex items-center gap-2">
        <Link
          href={`/rubric/${category.slug}`}
          className="group flex items-center gap-1"
        >
          <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
            {category.name}
          </h2>
          <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      {category.description && (
        <p className="mb-4 text-sm text-muted-foreground">{category.description}</p>
      )}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, 3).map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}
