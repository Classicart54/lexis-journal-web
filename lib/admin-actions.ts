"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { calculateReadingTime, generateSlug } from "@/lib/utils";

export async function createArticle() {
  const supabase = await createClient();

  const slug = generateSlug(`новая-статья-${Date.now()}`);

  const { data, error } = await supabase
    .from("articles")
    .insert({
      title: "Новая статья",
      slug,
      content: "",
      status: "draft",
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateArticle(
  id: string,
  fields: {
    title?: string;
    slug?: string;
    excerpt?: string | null;
    content?: string;
    cover_image_url?: string | null;
    meta_title?: string | null;
    meta_description?: string | null;
    is_featured?: boolean;
  }
) {
  const supabase = await createClient();

  const updates: Record<string, unknown> = { ...fields };
  if (fields.content !== undefined) {
    updates.reading_time_minutes = calculateReadingTime(fields.content);
  }

  const { error } = await supabase.from("articles").update(updates).eq("id", id);
  if (error) throw error;

  revalidatePath("/admin/drafts");
  revalidatePath("/admin/published");
}

export async function publishArticle(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("articles")
    .update({ status: "published", published_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw error;

  revalidatePath("/admin/drafts");
  revalidatePath("/admin/published");
  revalidatePath("/");
}

export async function unpublishArticle(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("articles")
    .update({ status: "draft", published_at: null })
    .eq("id", id);

  if (error) throw error;

  revalidatePath("/admin/drafts");
  revalidatePath("/admin/published");
  revalidatePath("/");
}

export async function deleteArticle(id: string) {
  const supabase = await createClient();

  await supabase.from("article_categories").delete().eq("article_id", id);
  await supabase.from("article_tags").delete().eq("article_id", id);

  const { error } = await supabase.from("articles").delete().eq("id", id);
  if (error) throw error;

  revalidatePath("/admin/drafts");
  revalidatePath("/admin/published");
  revalidatePath("/");
}

export async function setArticleCategories(articleId: string, categoryIds: string[]) {
  const supabase = await createClient();

  await supabase.from("article_categories").delete().eq("article_id", articleId);

  if (categoryIds.length > 0) {
    const rows = categoryIds.map((cid) => ({ article_id: articleId, category_id: cid }));
    await supabase.from("article_categories").insert(rows);
  }

  revalidatePath("/admin/editor");
}

export async function setArticleTags(articleId: string, tagIds: string[]) {
  const supabase = await createClient();

  await supabase.from("article_tags").delete().eq("article_id", articleId);

  if (tagIds.length > 0) {
    const rows = tagIds.map((tid) => ({ article_id: articleId, tag_id: tid }));
    await supabase.from("article_tags").insert(rows);
  }

  revalidatePath("/admin/editor");
}

export async function uploadImage(formData: FormData) {
  const supabase = await createClient();
  const file = formData.get("file") as File;
  if (!file) throw new Error("No file provided");

  const ext = file.name.split(".").pop();
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await supabase.storage.from("article-images").upload(path, file);
  if (error) throw error;

  const { data } = supabase.storage.from("article-images").getPublicUrl(path);
  return data.publicUrl;
}

export async function saveSystemPrompt(formData: FormData) {
  const value = String(formData.get("value") ?? "");
  const supabase = await createClient();

  const { error } = await supabase.from("ai_settings").upsert(
    {
      key: "system_prompt",
      value,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "key" }
  );

  if (error) throw error;
  revalidatePath("/admin/ai-settings");
}
