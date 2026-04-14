import { BarChart3 } from "lucide-react";

export const metadata = {
  title: "Аналитика",
  robots: { index: false, follow: false },
};

export default function AdminAnalyticsPage() {
  return (
    <div className="max-w-2xl">
      <div className="mb-6 flex items-center gap-3">
        <BarChart3 className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Дашборд аналитики</h1>
          <p className="text-sm text-muted-foreground">Фаза 2 по продуктовой карте (Q2)</p>
        </div>
      </div>

      <div className="rounded-xl border border-dashed border-border bg-muted/40 p-6 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">Запланировано:</p>
        <ul className="mt-3 list-inside list-disc space-y-2">
          <li>Интеграция API Яндекс.Метрики — графики просмотров по статьям</li>
          <li>Top-10 статей месяца</li>
          <li>Трекер конверсий: клики по нативным ссылкам на Lexis Voice (UTM уже в ссылках с сайта)</li>
        </ul>
        <p className="mt-4 text-xs">
          Пока используйте отчёты в интерфейсе Метрики по UTM-кампании{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-foreground">voice_of_sales</code>.
        </p>
      </div>
    </div>
  );
}
