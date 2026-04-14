/** Основной бренд медиа (MVP Voice of Sales / Lexis Journal) */
export const SITE_NAME = "Voice of Sales";
export const MEDIA_SERIES_NAME = "Lexis Journal";
export const SITE_DESCRIPTION =
  "Корпоративное медиа о продажах: холодные звонки, скрипты, ОП, найм, ИИ и возражения. SEO-контент для РОПов и собственников.";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const PRODUCT_URL = "https://lexisvoice.ru";
export const PRODUCT_NAME = "Lexis Voice";

export const CATEGORIES = [
  { slug: "kholodnye-zvonki", name: "Холодные звонки" },
  { slug: "skripty", name: "Скрипты" },
  { slug: "upravlenie-op", name: "Управление ОП" },
  { slug: "naym-i-hr", name: "Найм и HR" },
  { slug: "neyroseti-v-biznese", name: "Нейросети в бизнесе" },
  { slug: "vozrazheniya", name: "Возражения" },
  { slug: "kejsy", name: "Кейсы" },
  { slug: "instrumenty", name: "Инструменты" },
] as const;

/** Навигация в шапке (как в продуктовой карте) */
export const NAV_CATEGORIES = CATEGORIES.slice(0, 6);

/**
 * Индустриальные блоки на главной по «болям» (Возражения, HR, ИИ) — порядок из MVP-карты.
 * Слаг должен совпадать с рубрикой в БД после seed.
 */
export const HOME_INDUSTRY_BLOCK_SLUGS = [
  "vozrazheniya",
  "naym-i-hr",
  "neyroseti-v-biznese",
] as const;
