"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createArticle } from "@/lib/admin-actions";
import { Plus } from "lucide-react";

export function CreateArticleButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleCreate() {
    setLoading(true);
    try {
      const article = await createArticle();
      router.push(`/admin/editor/${article.id}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button onClick={handleCreate} disabled={loading}>
      <Plus className="h-4 w-4" />
      {loading ? "Создание..." : "Новая статья"}
    </Button>
  );
}
