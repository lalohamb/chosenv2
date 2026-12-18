-- Devotionals: published weekly devotionals + subscriber list

create table if not exists devotionals (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  scripture   text not null,
  body        text not null,
  published_at timestamptz not null default now(),
  created_at  timestamptz not null default now()
);

alter table devotionals enable row level security;

-- Public can read published devotionals
create policy "public read" on devotionals
  for select using (true);

create policy "service role full access" on devotionals
  using (auth.role() = 'service_role');

-- Seed a few sample devotionals
insert into devotionals (title, scripture, body, published_at) values
(
  'You Were Chosen Before You Were Formed',
  'Jeremiah 1:5 — "Before I formed you in the womb I knew you, before you were born I set you apart."',
  'There is no accident in your existence. Before your name was spoken by anyone on earth, God had already called you by name. The enemy wants you to believe your life is a mistake — that you are too broken, too late, too far gone. But God''s word says otherwise. He formed you with intention. He set you apart before you took your first breath. Today, stand on this truth: you are not an afterthought. You are a deliberate act of God. Walk like it.',
  now() - interval '14 days'
),
(
  'The Peace That Passes Understanding',
  'Philippians 4:7 — "And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus."',
  'You don''t have to understand everything to have peace. That is the miracle of God''s peace — it operates beyond the limits of your mind. When the situation makes no sense, when the report is bad, when the door closed and you don''t know why — His peace can still show up and stand guard over your heart. Stop trying to figure it out and start trusting the One who already has. Pray. Give it to Him. Let His peace do what your mind cannot.',
  now() - interval '7 days'
),
(
  'This Is Not Your Final Chapter',
  'Joel 2:25 — "I will restore to you the years that the swarming locust has eaten."',
  'Whatever has been taken from you — time, relationships, health, opportunity — God is a God of restoration. He does not just give you something new; He restores what was lost. The years the enemy stole are not gone forever. God can compress time and bring back what you thought was gone. Do not write yourself off. Do not let the enemy convince you that your best days are behind you. Your story is still being written, and God is not finished with you yet.',
  now()
);

-- Devotional subscribers (separate from newsletter — includes first name)
create table if not exists devotional_subscribers (
  id          uuid primary key default gen_random_uuid(),
  first_name  text not null,
  email       text not null unique,
  created_at  timestamptz not null default now()
);

alter table devotional_subscribers enable row level security;

create policy "anon insert" on devotional_subscribers
  for insert with check (true);

create policy "service role full access" on devotional_subscribers
  using (auth.role() = 'service_role');
