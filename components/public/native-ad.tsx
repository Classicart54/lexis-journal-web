import { PRODUCT_NAME } from "@/lib/constants";
import { productUrl } from "@/lib/product-links";
import { Button } from "@/components/ui/button";

export function NativeAd() {
  return (
    <aside className="my-8 rounded-xl border-2 border-primary/20 bg-primary/5 p-6">
      <p className="mb-1 text-xs font-medium uppercase tracking-wider text-primary">
        Реклама
      </p>
      <h3 className="text-lg font-bold">
        Тренируйте менеджеров с помощью ИИ
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {PRODUCT_NAME} анализирует звонки ваших менеджеров и даёт персональные рекомендации по улучшению скриптов продаж.
      </p>
      <a href={productUrl("/", "article")} target="_blank" rel="noopener noreferrer">
        <Button className="mt-4" size="sm">
          Попробовать бесплатно
        </Button>
      </a>
    </aside>
  );
}
