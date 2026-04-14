import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Category } from "@/lib/types";

interface CategoryCountersProps {
  categories: Category[];
}

export function CategoryCounters({ categories }: CategoryCountersProps) {
  return (
    <section className="flex flex-wrap gap-4">
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/rubric/${cat.slug}`}
          className="group flex items-center gap-1 text-xl font-black uppercase tracking-tight transition-colors hover:text-primary sm:text-2xl"
        >
          {cat.name}
          {cat.article_count !== undefined && (
            <span className="text-muted-foreground"> {cat.article_count}</span>
          )}
          <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      ))}
    </section>
  );
}
