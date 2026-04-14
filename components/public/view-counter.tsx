"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export function ViewCounter({ articleId }: { articleId: string }) {
  useEffect(() => {
    const supabase = createClient();
    Promise.resolve(supabase.rpc("increment_view_count", { article_id: articleId })).catch(() => {});
  }, [articleId]);

  return null;
}
