import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Article, Category, Tag } from "@/lib/types";

export async function getPublishedArticles(options?: {
  limit?: number;
  offset?: number;
  categorySlug?: string;
}) {
  if (!isSupabaseConfigured()) return { articles: [], total: 0 };
  try {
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
  } catch {
    return { articles: [], total: 0 };
  }
}

export async function getFeaturedArticle() {
  if (!isSupabaseConfigured()) return null;
  try {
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
  } catch {
    return null;
  }
}

export async function getArticleBySlug(slug: string) {
  if (!isSupabaseConfigured()) return null;
  try {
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
  } catch {
    return null;
  }
}

export async function getArticlesByCategory(categorySlug: string, limit = 6) {
  if (!isSupabaseConfigured()) return { category: null, articles: [] };
  try {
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
  } catch {
    return { category: null, articles: [] };
  }
}

export async function getCategories() {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) throw error;
    return (data || []) as Category[];
  } catch {
    return [];
  }
}

export async function getCategoriesWithCounts() {
  if (!isSupabaseConfigured()) return [];
  try {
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
  } catch {
    return [];
  }
}

export async function getRelatedArticles(articleId: string, categoryIds: string[], limit = 3) {
  if (!isSupabaseConfigured() || categoryIds.length === 0) return [];
  try {
    const supabase = await createClient();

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
  } catch {
    return [];
  }
}

export async function searchArticles(query: string, limit = 20) {
  if (!isSupabaseConfigured()) return [];
  try {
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
  } catch {
    return [];
  }
}

export async function getAllArticleSlugs() {
  if (!isSupabaseConfigured()) return [];
  try {
    const { createStaticClient } = await import("@/lib/supabase/static");
    const supabase = createStaticClient();

    const { data } = await supabase
      .from("articles")
      .select("slug, updated_at")
      .eq("status", "published")
      .not("published_at", "is", null);

    return data || [];
  } catch {
    return [];
  }
}

export async function getAllCategorySlugs() {
  if (!isSupabaseConfigured()) return [];
  try {
    const { createStaticClient } = await import("@/lib/supabase/static");
    const supabase = createStaticClient();

    const { data } = await supabase.from("categories").select("slug");
    return data || [];
  } catch {
    return [];
  }
}

export async function incrementViewCount(articleId: string) {
  if (!isSupabaseConfigured()) return;
  const supabase = await createClient();
  try {
    await supabase.rpc("increment_view_count", { article_id: articleId });
  } catch {
    /* ignore */
  }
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
