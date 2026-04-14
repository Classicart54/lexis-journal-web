import { PRODUCT_URL } from "@/lib/constants";

export type ProductUtmSource = "footer" | "header" | "lead_magnet" | "article" | "hero";

/**
 * Ссылки на Lexis Voice с UTM для трекинга конверсий из медиа (см. MVP-карту).
 */
export function productUrl(
  path = "/",
  campaign: ProductUtmSource = "footer"
): string {
  const base = PRODUCT_URL.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const params = new URLSearchParams({
    utm_source: "voice_of_sales",
    utm_medium: "referral",
    utm_campaign: campaign,
  });
  return `${base}${normalized}?${params.toString()}`;
}
