"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { CheckCircle } from "lucide-react";

interface LeadMagnetProps {
  articleId?: string;
  variant?: "inline" | "block";
}

export function LeadMagnet({ articleId, variant = "block" }: LeadMagnetProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    try {
      const supabase = createClient();
      await supabase.from("lead_captures").insert({
        email: email.trim(),
        source_article_id: articleId || null,
        magnet_type: "ai_prompts",
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className={variant === "block" ? "rounded-xl border border-border bg-muted px-6 py-10 text-center" : "flex items-center gap-2 text-sm text-green-600"}>
        <CheckCircle className={variant === "block" ? "mx-auto mb-2 h-8 w-8 text-green-600" : "h-4 w-4"} />
        <p className={variant === "block" ? "text-lg font-semibold" : ""}>Спасибо! Проверьте почту.</p>
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Ваш email"
          required
          className="h-9 w-48"
        />
        <Button type="submit" size="sm" disabled={loading}>
          Получить
        </Button>
      </form>
    );
  }

  return (
    <section className="rounded-xl border border-border bg-muted px-6 py-10 text-center">
      <h2 className="text-2xl font-bold tracking-tight">
        Скачай промпты для ИИ-тренировки менеджеров
      </h2>
      <p className="mx-auto mt-2 max-w-md text-muted-foreground">
        Бесплатная подборка промптов, которые помогут вашим менеджерам продавать лучше с помощью ИИ
      </p>
      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-6 flex max-w-md flex-col items-center gap-3 sm:flex-row"
      >
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Ваш email"
          required
          className="w-full"
        />
        <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto">
          Получить
        </Button>
      </form>
      <p className="mt-3 text-xs text-muted-foreground">
        Оставляя email, вы принимаете{" "}
        <a href="/privacy" className="underline">
          Политику обработки персональных данных
        </a>
      </p>
    </section>
  );
}
