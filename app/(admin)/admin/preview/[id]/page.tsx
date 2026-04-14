import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getAdminArticleById } from "@/lib/admin-queries";
import type { Category } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Превью статьи",
  robots: { index: false, follow: false },
};

export default async function DraftPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("is_admin")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile?.is_admin) notFound();

  const article = await getAdminArticleById(id);
  if (!article) notFound();

  if (article.status === "published" && article.slug) {
    redirect(`/blog/${article.slug}`);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">Превью (не опубликовано)</Badge>
          {article.categories?.map((c: Category) => (
            <Badge key={c.id} variant="outline">
              {c.name}
            </Badge>
          ))}
        </div>
        <Link
          href={`/admin/editor/${id}`}
          className="inline-flex h-8 items-center gap-2 rounded-lg border border-border bg-background px-3 text-sm font-medium transition-colors hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" />
          В редактор
        </Link>
      </div>

      <article>
        <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          {article.title}
        </h1>
        {article.excerpt && (
          <p className="mt-4 text-lg text-muted-foreground">{article.excerpt}</p>
        )}

        {article.cover_image_url && (
          <div className="my-8 overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.cover_image_url}
              alt=""
              className="w-full object-cover"
            />
          </div>
        )}

        <div
          className="prose prose-lg mt-8 max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary prose-img:rounded-lg"
          dangerouslySetInnerHTML={{ __html: article.content || "<p><em>Пустой контент</em></p>" }}
        />
      </article>
    </div>
  );
}
