import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticleBySlug, getRelatedArticles, getAllArticleSlugs } from "@/lib/queries";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { formatDate, formatViewCount } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ArticleCard } from "@/components/public/article-card";
import { LeadMagnet } from "@/components/public/lead-magnet";
import { NativeAd } from "@/components/public/native-ad";
import { ViewCounter } from "@/components/public/view-counter";
import { Clock, Eye, Calendar } from "lucide-react";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs();
  return slugs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Статья не найдена" };

  const title = article.meta_title || article.title;
  const description = article.meta_description || article.excerpt || "";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: article.published_at || undefined,
      modifiedTime: article.updated_at,
      images: article.cover_image_url ? [{ url: article.cover_image_url }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: article.cover_image_url ? [article.cover_image_url] : [],
    },
    alternates: {
      canonical: `${SITE_URL}/blog/${slug}`,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article || (article.status !== "published" && !article.published_at)) {
    notFound();
  }

  const categoryIds = article.categories?.map((c) => c.id) || [];
  const related = await getRelatedArticles(article.id, categoryIds, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt || article.meta_description || "",
    image: article.cover_image_url || undefined,
    datePublished: article.published_at,
    dateModified: article.updated_at,
    author: article.author
      ? { "@type": "Person", name: article.author.display_name }
      : undefined,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
    },
  };

  return (
    <>
      <ViewCounter articleId={article.id} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-3xl px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {article.categories?.map((cat) => (
              <Badge key={cat.id}>{cat.name}</Badge>
            ))}
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="mt-4 text-lg text-muted-foreground">{article.excerpt}</p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {article.author && <span>{article.author.display_name}</span>}
            {article.published_at && (
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(article.published_at)}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.reading_time_minutes} мин чтения
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {formatViewCount(article.view_count)}
            </span>
          </div>
        </header>

        {/* Cover image */}
        {article.cover_image_url && (
          <div className="mb-8 overflow-hidden rounded-xl">
            <img
              src={article.cover_image_url}
              alt={article.title}
              className="w-full object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div
          className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary prose-img:rounded-lg"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Native ad */}
        <NativeAd />

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
            {article.tags.map((tag) => (
              <Badge key={tag.id} variant="outline">
                {tag.name}
              </Badge>
            ))}
          </div>
        )}

        {/* Lead magnet */}
        <div className="mt-12">
          <LeadMagnet articleId={article.id} />
        </div>

        {/* Related articles */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 text-2xl font-black uppercase tracking-tight">
              Читайте также
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
