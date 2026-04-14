import Link from "next/link";
import { getCategories } from "@/lib/queries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type SearchParams = { q?: string; category?: string };

export async function AdminArticlesFilters({
  searchParams,
  resetHref,
}: {
  searchParams: SearchParams;
  resetHref: string;
}) {
  const categories = await getCategories();
  const q = searchParams.q ?? "";
  const category = searchParams.category ?? "";

  return (
    <form method="get" className="mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
      <div className="min-w-[200px] flex-1">
        <label htmlFor="admin-q" className="mb-1 block text-xs font-medium text-muted-foreground">
          Поиск по заголовку
        </label>
        <Input id="admin-q" name="q" type="search" placeholder="Например, B2B…" defaultValue={q} />
      </div>
      <div className="min-w-[200px]">
        <label htmlFor="admin-cat" className="mb-1 block text-xs font-medium text-muted-foreground">
          Рубрика
        </label>
        <select
          id="admin-cat"
          name="category"
          defaultValue={category}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">Все рубрики</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <Button type="submit" variant="secondary">
        Применить
      </Button>
      {(q || category) && (
        <Link
          href={resetHref}
          className={cn(
            "inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors hover:bg-muted"
          )}
        >
          Сбросить
        </Link>
      )}
    </form>
  );
}
