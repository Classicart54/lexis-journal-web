export interface Profile {
  id: string;
  display_name: string;
  is_admin: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  created_at: string;
  article_count?: number;
}

export interface Tag {
  id: string;
  slug: string;
  name: string;
  created_at: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  meta_title: string | null;
  meta_description: string | null;
  status: "draft" | "published" | "archived";
  reading_time_minutes: number;
  view_count: number;
  author_id: string | null;
  source: "manual" | "ai_generated";
  ai_metadata: Record<string, unknown> | null;
  is_featured: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  categories?: Category[];
  tags?: Tag[];
  author?: Profile | null;
}

export interface LeadCapture {
  id: string;
  email: string | null;
  telegram: string | null;
  source_article_id: string | null;
  magnet_type: string | null;
  created_at: string;
}
