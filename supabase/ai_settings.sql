-- Таблица настроек ИИ (системный промпт / tone of voice) для админки Voice of Sales.
-- Выполните в Supabase SQL Editor после schema.sql.

create table if not exists ai_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

alter table ai_settings enable row level security;

create policy "Admins can read ai_settings"
  on ai_settings for select to authenticated
  using (exists (select 1 from profiles where id = auth.uid() and is_admin = true));

create policy "Admins can insert ai_settings"
  on ai_settings for insert to authenticated
  with check (exists (select 1 from profiles where id = auth.uid() and is_admin = true));

create policy "Admins can update ai_settings"
  on ai_settings for update to authenticated
  using (exists (select 1 from profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from profiles where id = auth.uid() and is_admin = true));

insert into ai_settings (key, value) values
  (
    'system_prompt',
    'Ты редактор корпоративного B2B-медиа о продажах (Voice of Sales). Пиши конкретно, без воды, с примерами. Тон: уверенный, дружелюбный, экспертный. Избегай клише и искусственного хайпа.'
  )
on conflict (key) do nothing;
