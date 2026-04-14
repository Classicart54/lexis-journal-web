-- ============================================================
-- Lexis Journal Database Schema
-- Run this in Supabase SQL Editor to set up the database
-- ============================================================

-- Profiles (linked to auth.users)
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', new.email));
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- Categories (rubrics)
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Tags
create table if not exists tags (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  created_at timestamptz not null default now()
);

-- Articles
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  content text not null default '',
  cover_image_url text,
  meta_title text,
  meta_description text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  reading_time_minutes int not null default 1,
  view_count int not null default 0,
  author_id uuid references profiles(id),
  source text not null default 'manual' check (source in ('manual', 'ai_generated')),
  ai_metadata jsonb,
  is_featured boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Junction: article <-> category
create table if not exists article_categories (
  article_id uuid references articles(id) on delete cascade,
  category_id uuid references categories(id) on delete cascade,
  primary key (article_id, category_id)
);

-- Junction: article <-> tag
create table if not exists article_tags (
  article_id uuid references articles(id) on delete cascade,
  tag_id uuid references tags(id) on delete cascade,
  primary key (article_id, tag_id)
);

-- Lead magnet captures
create table if not exists lead_captures (
  id uuid primary key default gen_random_uuid(),
  email text,
  telegram text,
  source_article_id uuid references articles(id),
  magnet_type text,
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_articles_status_published on articles(status, published_at desc);
create index if not exists idx_articles_slug on articles(slug);
create index if not exists idx_articles_featured on articles(is_featured) where is_featured = true;
create index if not exists idx_categories_slug on categories(slug);
create index if not exists idx_categories_sort on categories(sort_order);

-- Updated_at trigger
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create or replace trigger articles_updated_at
  before update on articles
  for each row execute function update_updated_at();

-- ============================================================
-- Row Level Security
-- ============================================================

alter table profiles enable row level security;
alter table categories enable row level security;
alter table tags enable row level security;
alter table articles enable row level security;
alter table article_categories enable row level security;
alter table article_tags enable row level security;
alter table lead_captures enable row level security;

-- Profiles: public read, self update
create policy "Public profiles are viewable by everyone"
  on profiles for select using (true);

create policy "Users can update own profile"
  on profiles for update using (auth.uid() = id);

-- Categories: public read, admin write
create policy "Categories are viewable by everyone"
  on categories for select using (true);

create policy "Admins can manage categories"
  on categories for all to authenticated
  using (exists (select 1 from profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from profiles where id = auth.uid() and is_admin = true));

-- Tags: public read, admin write
create policy "Tags are viewable by everyone"
  on tags for select using (true);

create policy "Admins can manage tags"
  on tags for all to authenticated
  using (exists (select 1 from profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from profiles where id = auth.uid() and is_admin = true));

-- Articles: public read published, admin full access
create policy "Published articles are viewable by everyone"
  on articles for select
  using (
    status = 'published' and published_at is not null and published_at <= now()
    or exists (select 1 from profiles where id = auth.uid() and is_admin = true)
  );

create policy "Admins can manage articles"
  on articles for insert to authenticated
  with check (exists (select 1 from profiles where id = auth.uid() and is_admin = true));

create policy "Admins can update articles"
  on articles for update to authenticated
  using (exists (select 1 from profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from profiles where id = auth.uid() and is_admin = true));

create policy "Admins can delete articles"
  on articles for delete to authenticated
  using (exists (select 1 from profiles where id = auth.uid() and is_admin = true));

-- Article categories: public read, admin write
create policy "Article categories viewable by everyone"
  on article_categories for select using (true);

create policy "Admins can manage article categories"
  on article_categories for all to authenticated
  using (exists (select 1 from profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from profiles where id = auth.uid() and is_admin = true));

-- Article tags: public read, admin write
create policy "Article tags viewable by everyone"
  on article_tags for select using (true);

create policy "Admins can manage article tags"
  on article_tags for all to authenticated
  using (exists (select 1 from profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from profiles where id = auth.uid() and is_admin = true));

-- Lead captures: anyone can insert, admin can read
create policy "Anyone can submit lead capture"
  on lead_captures for insert with check (true);

create policy "Admins can read lead captures"
  on lead_captures for select to authenticated
  using (exists (select 1 from profiles where id = auth.uid() and is_admin = true));

-- ============================================================
-- Storage bucket for article images
-- ============================================================
-- Run in Supabase Dashboard > Storage > Create bucket:
--   Name: article-images
--   Public: true
--
-- Then add storage policy:
-- create policy "Public read article images"
--   on storage.objects for select
--   using (bucket_id = 'article-images');
--
-- create policy "Admins can upload article images"
--   on storage.objects for insert to authenticated
--   with check (
--     bucket_id = 'article-images'
--     and exists (select 1 from profiles where id = auth.uid() and is_admin = true)
--   );
