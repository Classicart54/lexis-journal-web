-- ============================================================
-- Seed data for Lexis Journal
-- Run after schema.sql in Supabase SQL Editor
-- ============================================================

-- RPC function for view count increment (called from client)
create or replace function increment_view_count(article_id uuid)
returns void as $$
begin
  update articles set view_count = view_count + 1 where id = article_id;
end;
$$ language plpgsql security definer;

-- Categories
insert into categories (slug, name, description, sort_order) values
  ('kholodnye-zvonki', 'Холодные звонки', 'Техники, скрипты и лайфхаки для холодных звонков', 1),
  ('skripty', 'Скрипты', 'Готовые скрипты продаж и шаблоны разговоров', 2),
  ('upravlenie-op', 'Управление ОП', 'Управление отделом продаж: KPI, мотивация, процессы', 3),
  ('naym-i-hr', 'Найм и HR', 'Как нанимать, обучать и удерживать менеджеров по продажам', 4),
  ('neyroseti-v-biznese', 'Нейросети в бизнесе', 'Подборки инструментов, разборы и гайды по ИИ в маркетинге и бизнесе', 5),
  ('vozrazheniya', 'Возражения', 'Как отрабатывать возражения клиентов', 6),
  ('kejsy', 'Кейсы', 'Реальные истории и разборы из практики продаж', 7),
  ('instrumenty', 'Инструменты', 'Обзоры CRM, сервисов и инструментов для продаж', 8)
on conflict (slug) do nothing;

-- Sample articles
insert into articles (slug, title, excerpt, content, status, reading_time_minutes, view_count, is_featured, published_at) values
(
  'trendy-b2b-prodazh-2026',
  'Тренды B2B продаж 2026: как ИИ меняет правила игры',
  'Разбираем главные тренды B2B продаж в 2026 году — от ИИ-ассистентов до автоматизации холодных звонков.',
  '<h2>Введение</h2><p>2026 год стал переломным для B2B продаж. Искусственный интеллект перестал быть экспериментом и стал стандартным инструментом в арсенале каждого отдела продаж.</p><h2>Тренд 1: ИИ-ассистенты для менеджеров</h2><p>Компании массово внедряют ИИ-ассистентов, которые анализируют звонки в реальном времени и подсказывают менеджерам лучшие ответы на возражения клиентов.</p><h2>Тренд 2: Автоматизация первичного контакта</h2><p>Холодные звонки больше не начинаются с нуля. ИИ предварительно анализирует компанию, находит болевые точки и формирует персонализированный питч.</p><h2>Тренд 3: Предиктивная аналитика</h2><p>Системы на базе ML предсказывают вероятность закрытия сделки с точностью до 85%, позволяя РОПам фокусировать ресурсы на самых перспективных лидах.</p><h2>Что делать уже сейчас</h2><p>Начните с малого: внедрите анализ звонков, автоматизируйте рутинные задачи и обучите команду работать с ИИ-инструментами.</p>',
  'published', 5, 1250, true, now() - interval '1 day'
),
(
  'kak-otrabotat-dorogo-v-2026',
  'Как отработать «Дорого» в 2026 году: 7 техник',
  'Классическое возражение «Дорого» никуда не делось. Разбираем 7 современных техник его отработки.',
  '<h2>Почему клиенты говорят «Дорого»</h2><p>В 90% случаев «Дорого» — это не про цену. Это про ценность. Клиент не понимает, за что платит, или сравнивает вас с более дешёвым конкурентом.</p><h2>Техника 1: Вопрос-уточнение</h2><p>«Дорого по сравнению с чем?» — простой вопрос, который заставляет клиента конкретизировать возражение.</p><h2>Техника 2: Разбивка на составляющие</h2><p>Покажите, что входит в стоимость. Когда клиент видит 15 пунктов вместо одной цифры, восприятие меняется.</p><h2>Техника 3: ROI-калькулятор</h2><p>Посчитайте вместе с клиентом, сколько он заработает или сэкономит. Цена перестаёт быть «дорогой», когда окупаемость очевидна.</p>',
  'published', 4, 890, false, now() - interval '2 days'
),
(
  'kak-proverit-sejlza-na-sobesedovanii',
  'Как проверить сейлза на собеседовании: чек-лист для РОПа',
  'Практический чек-лист из 12 пунктов для оценки кандидатов в отдел продаж.',
  '<h2>Проблема</h2><p>80% РОПов жалуются, что новые менеджеры не оправдывают ожиданий. Причина — плохой отбор на этапе собеседования.</p><h2>Этап 1: Телефонный скрининг</h2><p>Первый звонок — это уже тест. Обратите внимание на скорость ответа, энергию в голосе и умение вести диалог.</p><h2>Этап 2: Ролевая игра</h2><p>Дайте кандидату 5 минут на подготовку и попросите «продать» вам ваш же продукт. Оценивайте не знание продукта, а навык продажи.</p><h2>Этап 3: Кейс-задание</h2><p>Предложите реальный кейс из вашей практики. Хороший сейлз задаст уточняющие вопросы, а не бросится сразу решать.</p>',
  'published', 6, 450, false, now() - interval '3 days'
),
(
  'n8n-dlya-otdela-prodazh',
  'n8n для отдела продаж: автоматизируем рутину за 30 минут',
  'Пошаговый гайд по настройке n8n для автоматизации задач отдела продаж.',
  '<h2>Что такое n8n</h2><p>n8n — это open-source платформа для автоматизации рабочих процессов. Думайте о нём как о Zapier, но бесплатном и с возможностью самостоятельного хостинга.</p><h2>Сценарий 1: Автоматическое создание задач в CRM</h2><p>Когда приходит новый лид из формы на сайте, n8n автоматически создаёт карточку в CRM, назначает ответственного и отправляет уведомление в Telegram.</p><h2>Сценарий 2: Напоминания о follow-up</h2><p>Настройте автоматические напоминания менеджерам о необходимости перезвонить клиенту через 3 дня после первого контакта.</p>',
  'published', 3, 219, false, now() - interval '5 days'
),
(
  'skript-kholodnogo-zvonka-2026',
  'Скрипт холодного звонка 2026: шаблон + разбор',
  'Готовый скрипт холодного звонка с разбором каждого блока и вариациями для разных ниш.',
  '<h2>Структура скрипта</h2><p>Любой эффективный скрипт холодного звонка состоит из 5 блоков: приветствие, хук, квалификация, презентация ценности, закрытие на следующий шаг.</p><h2>Блок 1: Приветствие</h2><p>«Добрый день, [Имя]! Меня зовут [Ваше имя], компания [Название]. Удобно говорить?» — классика, которая работает.</p><h2>Блок 2: Хук</h2><p>У вас есть 10 секунд, чтобы зацепить внимание. Используйте конкретику: «Мы помогли [похожая компания] увеличить конверсию звонков на 40% за 2 месяца».</p>',
  'draft', 7, 0, false, null
);

-- Link articles to categories
do $$
declare
  art_id uuid;
  cat_id uuid;
begin
  select id into art_id from articles where slug = 'trendy-b2b-prodazh-2026';
  select id into cat_id from categories where slug = 'neyroseti-v-biznese';
  insert into article_categories (article_id, category_id) values (art_id, cat_id) on conflict do nothing;

  select id into art_id from articles where slug = 'kak-otrabotat-dorogo-v-2026';
  select id into cat_id from categories where slug = 'vozrazheniya';
  insert into article_categories (article_id, category_id) values (art_id, cat_id) on conflict do nothing;

  select id into art_id from articles where slug = 'kak-proverit-sejlza-na-sobesedovanii';
  select id into cat_id from categories where slug = 'naym-i-hr';
  insert into article_categories (article_id, category_id) values (art_id, cat_id) on conflict do nothing;

  select id into art_id from articles where slug = 'n8n-dlya-otdela-prodazh';
  select id into cat_id from categories where slug = 'instrumenty';
  insert into article_categories (article_id, category_id) values (art_id, cat_id) on conflict do nothing;

  select id into art_id from articles where slug = 'skript-kholodnogo-zvonka-2026';
  select id into cat_id from categories where slug = 'skripty';
  insert into article_categories (article_id, category_id) values (art_id, cat_id) on conflict do nothing;
end $$;
