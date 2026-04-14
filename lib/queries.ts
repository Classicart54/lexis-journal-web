import { createClient } from "@/lib/supabase/server";
import type { Article, Category, Tag } from "@/lib/types";

export async function getPublishedArticles(options?: {
  limit?: number;
  offset?: number;
  categorySlug?: string;
}) {
  const supabase = await createClient();
  const { limit = 20, offset = 0, categorySlug } = options || {};

  let query = supabase
    .from("articles")
    .select(
      "*, article_categories!inner(category_id, categories(*))",
      { count: "exact" }
    )
    .eq("status", "published")
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (categorySlug) {
    query = query.eq("article_categories.categories.slug", categorySlug);
  }

  const { data, count, error } = await query;
  if (error) throw error;

  const articles = (data || []).map(mapArticleWithCategories);
  return { articles, total: count || 0 };
}

export async function getFeaturedArticle() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("articles")
    .select("*, article_categories(category_id, categories(*))")
    .eq("status", "published")
    .eq("is_featured", true)
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;
  return mapArticleWithCategories(data);
}

export async function getArticleBySlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("articles")
    .select(
      "*, article_categories(category_id, categories(*)), article_tags(tag_id, tags(*)), profiles(*)"
    )
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return {
    ...data,
    categories: (data.article_categories || []).map(
      (ac: { categories: Category }) => ac.categories
    ),
    tags: (data.article_tags || []).map((at: { tags: Tag }) => at.tags),
    author: data.profiles || null,
  } as Article & { categories: Category[]; tags: Tag[] };
}

export async function getArticlesByCategory(categorySlug: string, limit = 6) {
  const supabase = await createClient();

  const { data: category } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", categorySlug)
    .maybeSingle();

  if (!category) return { category: null, articles: [] };

  const { data } = await supabase
    .from("articles")
    .select("*, article_categories!inner(category_id, categories(*))")
    .eq("status", "published")
    .eq("article_categories.category_id", category.id)
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .limit(limit);

  const articles = (data || []).map(mapArticleWithCategories);
  return { category: category as Category, articles };
}

export async function getCategories() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return (data || []) as Category[];
}

export async function getCategoriesWithCounts() {
  const supabase = await createClient();

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });

  if (!categories) return [];

  const result: Category[] = [];
  for (const cat of categories) {
    const { count } = await supabase
      .from("article_categories")
      .select("*", { count: "exact", head: true })
      .eq("category_id", cat.id);

    result.push({ ...cat, article_count: count || 0 });
  }

  return result;
}

export async function getRelatedArticles(articleId: string, categoryIds: string[], limit = 3) {
  const supabase = await createClient();

  if (categoryIds.length === 0) return [];

  const { data } = await supabase
    .from("articles")
    .select("*, article_categories!inner(category_id, categories(*))")
    .eq("status", "published")
    .in("article_categories.category_id", categoryIds)
    .neq("id", articleId)
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .limit(limit);

  return (data || []).map(mapArticleWithCategories);
}

export async function searchArticles(query: string, limit = 20) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("articles")
    .select("*, article_categories(category_id, categories(*))")
    .eq("status", "published")
    .not("published_at", "is", null)
    .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%,content.ilike.%${query}%`)
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data || []).map(mapArticleWithCategories);
}

export async function getAllArticleSlugs() {
  const { createStaticClient } = await import("@/lib/supabase/static");
  const supabase = createStaticClient();

  const { data } = await supabase
    .from("articles")
    .select("slug, updated_at")
    .eq("status", "published")
    .not("published_at", "is", null);

  return data || [];
}

export async function getAllCategorySlugs() {
  const { createStaticClient } = await import("@/lib/supabase/static");
  const supabase = createStaticClient();

  const { data } = await supabase.from("categories").select("slug");
  return data || [];
}

export async function incrementViewCount(articleId: string) {
  const supabase = await createClient();
  try { await supabase.rpc("increment_view_count", { article_id: articleId }); } catch { /* ignore */ }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapArticleWithCategories(row: any): Article & { categories: Category[] } {
  const categories = (row.article_categories || [])
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .map((ac: any) => ac.categories)
    .filter(Boolean);

  const { article_categories: _ac, ...rest } = row;
  void _ac;
  return { ...rest, categories };
}
