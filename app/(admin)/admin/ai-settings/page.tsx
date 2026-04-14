import { getSystemPrompt } from "@/lib/admin-ai-settings";
import { saveSystemPrompt } from "@/lib/admin-actions";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Настройки ИИ",
  robots: { index: false, follow: false },
};

export default async function AiSettingsPage() {
  let prompt = "";
  let loadError: string | null = null;
  try {
    prompt = await getSystemPrompt();
  } catch {
    loadError =
      "Не удалось загрузить настройки. Выполните SQL из supabase/ai_settings.sql в Supabase.";
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold">Настройки ИИ</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Системный промпт и tone of voice для AI-конвейера (генерация статей). Меняется без деплоя —
        после подключения бэкенда скрипт будет читать это значение из базы.
      </p>

      {loadError && (
        <p className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm">
          {loadError}
        </p>
      )}

      <form action={saveSystemPrompt} className="mt-8 space-y-4">
        <div>
          <label htmlFor="system_prompt" className="mb-2 block text-sm font-medium">
            Системный промпт
          </label>
          <textarea
            id="system_prompt"
            name="value"
            rows={14}
            defaultValue={prompt}
            disabled={!!loadError}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Опишите роль редактора, тон, ограничения..."
          />
        </div>
        <Button type="submit" disabled={!!loadError}>
          Сохранить
        </Button>
      </form>
    </div>
  );
}
