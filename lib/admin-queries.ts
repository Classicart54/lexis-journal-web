import { createClient } from "@/lib/supabase/server";
import type { Article, Category, Tag } from "@/lib/types";

export type AdminArticleFilters = {
  q?: string;
  categoryId?: string;
};

export async function getAdminArticles(status?: string, filters?: AdminArticleFilters) {
  const supabase = await createClient();

  let articleIds: string[] | undefined;
  if (filters?.categoryId) {
    const { data: links } = await supabase
      .from("article_categories")
      .select("article_id")
      .eq("category_id", filters.categoryId);
    articleIds = (links || []).map((l) => l.article_id);
    if (articleIds.length === 0) return [];
  }

  let query = supabase
    .from("articles")
    .select("*, article_categories(category_id, categories(*))")
    .order("updated_at", { ascending: false });

  if (status) {
    query = query.eq("status", status);
  }
  if (articleIds) {
    query = query.in("id", articleIds);
  }
  if (filters?.q?.trim()) {
    query = query.ilike("title", `%${filters.q.trim()}%`);
  }

  const { data, error } = await query;
  if (error) throw error;

  return (data || []).map((row) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const categories = (row.article_categories || []).map((ac: any) => ac.categories).filter(Boolean);
    const { article_categories: _ac, ...rest } = row;
    void _ac;
    return { ...rest, categories } as Article & { categories: Category[] };
  });
}

export async function getAdminArticleById(id: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("articles")
    .select("*, article_categories(category_id, categories(*)), article_tags(tag_id, tags(*))")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return {
    ...data,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    categories: (data.article_categories || []).map((ac: any) => ac.categories).filter(Boolean) as Category[],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    tags: (data.article_tags || []).map((at: any) => at.tags).filter(Boolean) as Tag[],
  };
}

export async function getAllTags() {
  const supabase = await createClient();
  const { data } = await supabase.from("tags").select("*").order("name");
  return (data || []) as Tag[];
}
