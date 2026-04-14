"use client";

import { useState, useCallback, useTransition } from "react";
import { useRouter } from "next/navigation";
import { TiptapEditor } from "./tiptap-editor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  updateArticle,
  publishArticle,
  uploadImage,
  setArticleCategories,
} from "@/lib/admin-actions";
import { generateSlug } from "@/lib/utils";
import { Save, Send, ArrowLeft, ImageIcon, Star } from "lucide-react";
import type { Article, Category, Tag } from "@/lib/types";

interface ArticleEditorProps {
  article: Article & { categories: Category[]; tags: Tag[] };
  allCategories: Category[];
}

export function ArticleEditor({ article, allCategories }: ArticleEditorProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [title, setTitle] = useState(article.title);
  const [slug, setSlug] = useState(article.slug);
  const [excerpt, setExcerpt] = useState(article.excerpt || "");
  const [content, setContent] = useState(article.content);
  const [metaTitle, setMetaTitle] = useState(article.meta_title || "");
  const [metaDescription, setMetaDescription] = useState(article.meta_description || "");
  const [coverUrl, setCoverUrl] = useState(article.cover_image_url || "");
  const [isFeatured, setIsFeatured] = useState(article.is_featured);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>(
    article.categories.map((c) => c.id)
  );
  const [saving, setSaving] = useState(false);

  const handleSave = useCallback(async () => {
    setSaving(true);
    try {
      await updateArticle(article.id, {
        title,
        slug,
        excerpt: excerpt || null,
        content,
        meta_title: metaTitle || null,
        meta_description: metaDescription || null,
        cover_image_url: coverUrl || null,
        is_featured: isFeatured,
      });
      await setArticleCategories(article.id, selectedCategoryIds);
    } finally {
      setSaving(false);
    }
  }, [article.id, title, slug, excerpt, content, metaTitle, metaDescription, coverUrl, isFeatured, selectedCategoryIds]);

  const handlePublish = useCallback(async () => {
    await handleSave();
    startTransition(async () => {
      await publishArticle(article.id);
      router.push("/admin/published");
      router.refresh();
    });
  }, [handleSave, article.id, router]);

  const handleImageUpload = useCallback(async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    return await uploadImage(formData);
  }, []);

  const handleCoverUpload = useCallback(async () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      const formData = new FormData();
      formData.append("file", file);
      const url = await uploadImage(formData);
      setCoverUrl(url);
    };
    input.click();
  }, []);

  const toggleCategory = (catId: string) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  return (
    <div className="flex h-full gap-6">
      {/* Main editor area */}
      <div className="flex-1 space-y-4 overflow-y-auto">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Badge variant={article.status === "published" ? "default" : "secondary"}>
            {article.status === "published" ? "Опубликовано" : "Черновик"}
          </Badge>
        </div>

        {/* Title */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Заголовок статьи"
          className="w-full border-none bg-transparent text-3xl font-bold tracking-tight outline-none placeholder:text-muted-foreground"
        />

        {/* Cover image */}
        {coverUrl ? (
          <div className="relative">
            <img src={coverUrl} alt="Обложка" className="w-full rounded-xl object-cover" />
            <Button
              variant="destructive"
              size="sm"
              className="absolute right-2 top-2"
              onClick={() => setCoverUrl("")}
            >
              Удалить обложку
            </Button>
          </div>
        ) : (
          <button
            onClick={handleCoverUpload}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-12 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <ImageIcon className="h-5 w-5" />
            Загрузить обложку
          </button>
        )}

        {/* Editor */}
        <TiptapEditor
          content={content}
          onChange={setContent}
          onImageUpload={handleImageUpload}
        />
      </div>

      {/* Sidebar */}
      <div className="w-80 shrink-0 space-y-6 overflow-y-auto rounded-xl border border-border bg-background p-4">
        {/* Actions */}
        <div className="flex gap-2">
          <Button onClick={handleSave} disabled={saving || isPending} className="flex-1">
            <Save className="h-4 w-4" />
            {saving ? "Сохранение..." : "Сохранить"}
          </Button>
          {article.status !== "published" && (
            <Button onClick={handlePublish} disabled={saving || isPending} variant="secondary">
              <Send className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Slug */}
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">URL (slug)</label>
          <div className="flex gap-1">
            <Input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="text-xs"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSlug(generateSlug(title))}
              title="Сгенерировать из заголовка"
            >
              Auto
            </Button>
          </div>
        </div>

        {/* Excerpt */}
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Описание</label>
          <Textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Краткое описание статьи..."
            rows={3}
            className="text-xs"
          />
        </div>

        {/* Categories */}
        <div>
          <label className="mb-2 block text-xs font-medium text-muted-foreground">Рубрики</label>
          <div className="flex flex-wrap gap-1.5">
            {allCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => toggleCategory(cat.id)}
                className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                  selectedCategoryIds.includes(cat.id)
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Featured */}
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="rounded"
          />
          <Star className="h-4 w-4 text-yellow-500" />
          Показать в блоке «Актуальное»
        </label>

        {/* SEO */}
        <div className="space-y-3 border-t border-border pt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">SEO</p>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Meta Title
            </label>
            <Input
              value={metaTitle}
              onChange={(e) => setMetaTitle(e.target.value)}
              placeholder={title}
              className="text-xs"
            />
            <p className="mt-0.5 text-xs text-muted-foreground">
              {(metaTitle || title).length}/60
            </p>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Meta Description
            </label>
            <Textarea
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              placeholder="Описание для поисковиков..."
              rows={3}
              className="text-xs"
            />
            <p className="mt-0.5 text-xs text-muted-foreground">
              {metaDescription.length}/160
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
