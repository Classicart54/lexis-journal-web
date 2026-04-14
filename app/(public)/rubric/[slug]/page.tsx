import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticleCard } from "@/components/public/article-card";
import { LeadMagnet } from "@/components/public/lead-magnet";
import { getPublishedArticles, getCategories, getAllCategorySlugs } from "@/lib/queries";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import Link from "next/link";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllCategorySlugs();
  return slugs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);

  if (!category) return { title: "Рубрика не найдена" };

  return {
    title: `${category.name} — статьи и разборы`,
    description: category.description || `Все статьи в рубрике «${category.name}» на ${SITE_NAME}`,
    alternates: { canonical: `${SITE_URL}/rubric/${slug}` },
  };
}

const PAGE_SIZE = 12;

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;

  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const page = Math.max(1, parseInt(pageParam || "1", 10));
  const offset = (page - 1) * PAGE_SIZE;

  const { articles, total } = await getPublishedArticles({
    limit: PAGE_SIZE,
    offset,
    categorySlug: slug,
  });

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
          {category.name}
        </h1>
        {category.description && (
          <p className="mt-2 text-lg text-muted-foreground">{category.description}</p>
        )}
      </header>

      {articles.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          В этой рубрике пока нет статей
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="mt-12 flex items-center justify-center gap-2">
          {page > 1 && (
            <Link
              href={`/rubric/${slug}?page=${page - 1}`}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              Назад
            </Link>
          )}
          <span className="px-4 py-2 text-sm text-muted-foreground">
            {page} из {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/rubric/${slug}?page=${page + 1}`}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              Далее
            </Link>
          )}
        </nav>
      )}

      <div className="mt-16">
        <LeadMagnet />
      </div>
    </div>
  );
}
