import Link from "next/link";
import { SITE_NAME, PRODUCT_URL, PRODUCT_NAME, CATEGORIES } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="text-xl font-black">
              {SITE_NAME}
            </Link>
            <p className="mt-2 text-sm text-background/60">
              Медиа о продажах, управлении отделом продаж и AI-инструментах для бизнеса.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider">Рубрики</h3>
            <nav className="flex flex-col gap-2">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/rubric/${cat.slug}`}
                  className="text-sm text-background/60 transition-colors hover:text-background"
                >
                  {cat.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider">Продукт</h3>
            <nav className="flex flex-col gap-2">
              <a
                href={PRODUCT_URL}
                className="text-sm text-background/60 transition-colors hover:text-background"
              >
                {PRODUCT_NAME}
              </a>
              <a
                href={`${PRODUCT_URL}/demo`}
                className="text-sm text-background/60 transition-colors hover:text-background"
              >
                Запросить демо
              </a>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider">Информация</h3>
            <nav className="flex flex-col gap-2">
              <Link
                href="/about"
                className="text-sm text-background/60 transition-colors hover:text-background"
              >
                О медиа
              </Link>
              <Link
                href="/privacy"
                className="text-sm text-background/60 transition-colors hover:text-background"
              >
                Политика конфиденциальности
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-8 border-t border-background/10 pt-8 text-center text-sm text-background/40">
          &copy; {new Date().getFullYear()} {SITE_NAME}. Проект{" "}
          <a href={PRODUCT_URL} className="underline hover:text-background/60">
            {PRODUCT_NAME}
          </a>
        </div>
      </div>
    </footer>
  );
}
