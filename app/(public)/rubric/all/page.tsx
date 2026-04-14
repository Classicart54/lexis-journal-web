import type { Metadata } from "next";
import Link from "next/link";
import { getCategories } from "@/lib/queries";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { ChevronRight } from "lucide-react";

export const revalidate = 120;

export const metadata: Metadata = {
  title: "Все рубрики",
  description: `Рубрики и темы медиа ${SITE_NAME}: продажи, HR, ИИ и инструменты.`,
  alternates: { canonical: `${SITE_URL}/rubric/all` },
};

export default async function AllRubricsPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <header className="mb-10">
        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">Все рубрики</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Выберите тему — холодные звонки, скрипты, управление ОП, найм, нейросети и возражения.
        </p>
      </header>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <li key={cat.id}>
            <Link
              href={`/rubric/${cat.slug}`}
              className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-4 transition-colors hover:bg-muted/60"
            >
              <span className="font-semibold">{cat.name}</span>
              <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" />
            </Link>
          </li>
        ))}
      </ul>

      {categories.length === 0 && (
        <p className="text-center text-muted-foreground">Рубрики появятся после настройки базы (seed.sql).</p>
      )}
    </div>
  );
}
