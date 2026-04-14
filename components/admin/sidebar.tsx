"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { SITE_NAME } from "@/lib/constants";
import {
  FileText,
  CheckCircle,
  LogOut,
  LayoutDashboard,
  BarChart3,
  Sparkles,
} from "lucide-react";

const navItems = [
  { href: "/admin/drafts", label: "Черновики", icon: FileText },
  { href: "/admin/published", label: "Опубликовано", icon: CheckCircle },
  { href: "/admin/analytics", label: "Аналитика", icon: BarChart3 },
  { href: "/admin/ai-settings", label: "Настройки ИИ", icon: Sparkles },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex h-screen w-60 flex-col border-r border-border bg-background">
      <div className="flex h-14 items-center gap-2 border-b border-border px-4">
        <LayoutDashboard className="h-5 w-5 text-primary" />
        <Link href="/admin/drafts" className="text-lg font-black tracking-tight">
          {SITE_NAME}
        </Link>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <LogOut className="h-4 w-4" />
          Выйти
        </button>
      </div>
    </aside>
  );
}
