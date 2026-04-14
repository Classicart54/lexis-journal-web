export const SITE_NAME = "Lexis Sales";
export const SITE_DESCRIPTION = "Медиа о продажах, управлении отделом продаж и AI-инструментах для бизнеса";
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

export const NAV_CATEGORIES = CATEGORIES.slice(0, 6);
