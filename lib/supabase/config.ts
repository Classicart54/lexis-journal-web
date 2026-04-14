/**
 * True when env has real Supabase credentials (not .env.local.example placeholders).
 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";
  if (!url || !anon) return false;
  if (url.includes("your-project") || url.includes("placeholder")) return false;
  if (anon === "your-anon-key" || anon === "placeholder") return false;
  return true;
}
