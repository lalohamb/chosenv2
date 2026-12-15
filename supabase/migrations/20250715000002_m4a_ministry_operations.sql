-- M4A Migration: Ministry operations tables

-- ─── prayer_requests ─────────────────────────────────────────────────────────
create table if not exists prayer_requests (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  phone       text,
  request     text not null,
  is_private  boolean not null default true,
  created_at  timestamptz not null default now()
);

alter table prayer_requests enable row level security;

create policy "service role full access" on prayer_requests
  using (auth.role() = 'service_role');

-- ─── speaking_inquiries ───────────────────────────────────────────────────────
create table if not exists speaking_inquiries (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,
  email           text not null,
  phone           text,
  organization    text,
  event_type      text,
  event_date      text,
  location        text,
  audience_size   text,
  message         text not null,
  status          text not null default 'new',
  created_at      timestamptz not null default now()
);

alter table speaking_inquiries enable row level security;

create policy "service role full access" on speaking_inquiries
  using (auth.role() = 'service_role');

-- ─── testimonials ─────────────────────────────────────────────────────────────
create table if not exists testimonials (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  product     text,
  quote       text not null,
  approved    boolean not null default false,
  created_at  timestamptz not null default now()
);

alter table testimonials enable row level security;

-- Anon can submit; only service role can read/approve
create policy "anon insert" on testimonials
  for insert with check (true);

create policy "service role full access" on testimonials
  using (auth.role() = 'service_role');

-- Seed existing static testimonials as approved
insert into testimonials (name, product, quote, approved) values
  ('Sister M.W.', 'Prayer Shawl', 'I received my prayer shawl during one of the hardest seasons of my life. The moment I wrapped it around me I felt the presence of God. I was healed of something I had been carrying for years.', true),
  ('Minister D.J.', 'Prayer Shawl', 'The anointing on this shawl is real. I felt it the second I opened the package. Minister LaTonya prays over everything she makes and you can feel it.', true),
  ('Sister T.R.', 'Lap Star', 'I ordered a lap star for my mother who was in the hospital. The nurses kept asking where it came from because there was such a peace in her room. She recovered fully.', true),
  ('Elder C.B.', 'Prayer Towel', 'I use my prayer towel every Sunday during altar call. People have been delivered under that towel. It is not just fabric — it carries something.', true),
  ('Sister K.A.', 'Greeting Card', 'She sent me a card during COVID when I could not see my family. I read it every day. It was exactly what I needed to hear. I still have it on my refrigerator.', true),
  ('Brother L.T.', 'Chosen T-Shirt', 'Every time I wear my Chosen shirt someone stops me and asks about it. It opens doors for conversation and ministry everywhere I go.', true)
on conflict do nothing;
