import { createClient } from "@/lib/supabase/server";

const KEY = "system_prompt";

export async function getSystemPrompt(): Promise<string> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("ai_settings").select("value").eq("key", KEY).maybeSingle();
  if (error) throw error;
  return data?.value ?? "";
}
