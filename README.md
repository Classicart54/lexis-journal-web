# Lexis Sales — Корпоративное медиа о продажах

SEO-оптимизированное медиа на Next.js с админ-панелью и WYSIWYG-редактором.

## Стек

- **Frontend:** Next.js 16 (App Router) + TypeScript + Tailwind CSS 4
- **Backend:** Supabase (PostgreSQL + Auth + Storage)
- **Редактор:** TipTap (WYSIWYG)
- **Деплой:** Docker (VPS)

## Быстрый старт

### 1. Supabase

1. Создайте проект на [supabase.com](https://supabase.com)
2. Откройте SQL Editor и выполните `supabase/schema.sql`
3. Затем выполните `supabase/seed.sql`
4. Создайте Storage bucket `article-images` (public)
5. Создайте пользователя через Authentication, затем в SQL Editor:

```sql
update profiles set is_admin = true where id = '<user-uuid>';
```

### 2. Переменные окружения

```bash
cp .env.local.example .env.local
```

Заполните значения из Supabase Dashboard → Settings → API.

### 3. Запуск

```bash
npm install
npm run dev
```

Сайт: http://localhost:3000  
Админка: http://localhost:3000/admin

### 4. Docker (продакшен)

```bash
docker compose up -d --build
```

## Структура

```
app/
  (public)/          Публичный сайт (SSR/ISR)
  (admin)/admin/     Админ-панель (защищена auth)
  api/               API endpoints
components/
  public/            Компоненты публичного сайта
  admin/             Компоненты админки
  editor/            TipTap WYSIWYG редактор
  ui/                UI-примитивы
lib/
  supabase/          Клиенты Supabase
  queries.ts         Запросы для публичного сайта
  admin-queries.ts   Запросы для админки
  admin-actions.ts   Server Actions (CRUD)
supabase/
  schema.sql         Схема БД + RLS
  seed.sql           Начальные данные
```

## Phase 2 (AI-движок)

Точка интеграции: `POST /api/revalidate` — после генерации статьи AI-движок вставляет запись в Supabase и вызывает этот endpoint для обновления кэша.

```bash
curl -X POST https://your-domain.com/api/revalidate \
  -H "Content-Type: application/json" \
  -H "x-revalidate-secret: YOUR_SECRET" \
  -d '{"slug": "article-slug"}'
```

## GitHub (коллаборация)

Секреты не в репозитории: `.env.local` в `.gitignore`. У каждого разработчика свой `cp .env.local.example .env.local` и свои ключи Supabase.

**Первый пуш** (после создания пустого репозитория на github.com, без README):

```bash
cd web
git remote add origin https://github.com/ВАШ_ЛОГИН/ИМЯ_РЕПО.git
git push -u origin main
```

Дальше друг клонирует: `git clone ...` и настраивает `.env.local`.
