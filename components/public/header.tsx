"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import {
  SITE_NAME,
  MEDIA_SERIES_NAME,
  PRODUCT_NAME,
  NAV_CATEGORIES,
} from "@/lib/constants";
import { productUrl } from "@/lib/product-links";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto max-w-7xl px-4">
        {/* Top bar */}
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href={productUrl("/", "header")}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {PRODUCT_NAME}
            </a>
            <span className="text-border">|</span>
            <div className="flex flex-col">
              <Link href="/" className="text-xl font-black leading-tight tracking-tight">
                {SITE_NAME}
              </Link>
              <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:block">
                {MEDIA_SERIES_NAME}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {searchOpen ? (
              <form
                action="/search"
                className="flex items-center gap-2"
                onSubmit={() => setSearchOpen(false)}
              >
                <input
                  type="text"
                  name="q"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск..."
                  autoFocus
                  className="h-8 w-48 rounded-md border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring sm:w-64"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                  }}
                  className="p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-1 rounded-md p-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <Search className="h-4 w-4" />
                <span className="hidden sm:inline">Поиск</span>
              </button>
            )}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-md p-2 hover:bg-muted lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Category nav */}
        <nav className="hidden h-10 items-center gap-6 overflow-x-auto lg:flex">
          {NAV_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/rubric/${cat.slug}`}
              className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {cat.name}
            </Link>
          ))}
          <Link
            href="/rubric/all"
            className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Все рубрики
          </Link>
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/rubric/${cat.slug}`}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {cat.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
