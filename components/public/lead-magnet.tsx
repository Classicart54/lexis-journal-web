"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { productUrl } from "@/lib/product-links";
import { CheckCircle } from "lucide-react";

interface LeadMagnetProps {
  articleId?: string;
  variant?: "inline" | "block";
}

export function LeadMagnet({ articleId, variant = "block" }: LeadMagnetProps) {
  const [email, setEmail] = useState("");
  const [telegram, setTelegram] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const em = email.trim();
    const tg = telegram.trim();
    if (!em && !tg) return;

    setLoading(true);
    try {
      const supabase = createClient();
      await supabase.from("lead_captures").insert({
        email: em || null,
        telegram: tg || null,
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
      <div
        className={
          variant === "block"
            ? "rounded-xl border border-border bg-muted px-6 py-10 text-center"
            : "flex items-center gap-2 text-sm text-green-600"
        }
      >
        <CheckCircle
          className={variant === "block" ? "mx-auto mb-2 h-8 w-8 text-green-600" : "h-4 w-4"}
        />
        <p className={variant === "block" ? "text-lg font-semibold" : ""}>
          Спасибо! Если указали email — проверьте почту. В Telegram ответим в ближайшее время.
        </p>
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="h-9 w-44"
        />
        <Input
          type="text"
          value={telegram}
          onChange={(e) => setTelegram(e.target.value)}
          placeholder="@telegram"
          className="h-9 w-36"
        />
        <Button type="submit" size="sm" disabled={loading}>
          Отправить
        </Button>
      </form>
    );
  }

  return (
    <section className="rounded-xl border border-border bg-muted px-6 py-10">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold tracking-tight">
          Скачай промпты для ИИ-тренировки менеджеров
        </h2>
        <p className="mt-2 text-muted-foreground">
          Бесплатная подборка промптов для отделов продаж. Оставьте email и/или Telegram — пришлём
          материалы и сможем пригласить на демо продукта.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-6 flex max-w-lg flex-col gap-3 sm:max-w-2xl sm:flex-row sm:flex-wrap sm:justify-center"
      >
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Рабочий email"
          className="sm:min-w-[220px] sm:flex-1"
        />
        <Input
          type="text"
          value={telegram}
          onChange={(e) => setTelegram(e.target.value)}
          placeholder="Telegram (@username)"
          className="sm:min-w-[200px] sm:flex-1"
        />
        <Button type="submit" size="lg" disabled={loading} className="sm:w-auto">
          Получить материалы
        </Button>
      </form>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        Нужен хотя бы email или Telegram. Оставляя контакты, вы принимаете{" "}
        <a href="/privacy" className="underline">
          политику обработки данных
        </a>
        .
      </p>

      <div className="mx-auto mt-8 max-w-xl rounded-lg border border-dashed border-border bg-background/80 px-4 py-5 text-center">
        <p className="text-sm font-medium">Или сразу протестируйте ИИ-бота для менеджеров</p>
        <a
          href={productUrl("/", "lead_magnet")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
        >
          Перейти в Lexis Voice
        </a>
      </div>
    </section>
  );
}
