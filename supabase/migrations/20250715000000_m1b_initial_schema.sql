-- M1B Migration: Initial schema for Definitely-Chosen Ministries
-- Apply via: Supabase Dashboard > SQL Editor, or supabase db push

-- ─── contact_messages ────────────────────────────────────────────────────────
create table if not exists contact_messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  phone       text,
  subject     text not null,
  message     text not null,
  created_at  timestamptz not null default now()
);

alter table contact_messages enable row level security;

-- Operator reads via service role only; no anon select
create policy "service role full access" on contact_messages
  using (auth.role() = 'service_role');

-- ─── event_registrations ─────────────────────────────────────────────────────
create table if not exists event_registrations (
  id              uuid primary key default gen_random_uuid(),
  event_id        text not null,
  event_title     text not null,
  first_name      text not null,
  last_name       text not null,
  email           text not null,
  phone           text,
  attendees       integer not null default 1,
  dietary_needs   text,
  prayer_request  text,
  created_at      timestamptz not null default now()
);

alter table event_registrations enable row level security;

create policy "service role full access" on event_registrations
  using (auth.role() = 'service_role');

-- ─── card_orders ─────────────────────────────────────────────────────────────
create table if not exists card_orders (
  id                    uuid primary key default gen_random_uuid(),
  your_name             text not null,
  your_email            text not null,
  recipient_name        text not null,
  occasion              text not null,
  relationship          text not null,
  what_they_mean        text not null,
  message_theme         text,
  special_instructions  text,
  status                text not null default 'pending',
  created_at            timestamptz not null default now()
);

alter table card_orders enable row level security;

create policy "service role full access" on card_orders
  using (auth.role() = 'service_role');

-- ─── newsletter_subscribers ──────────────────────────────────────────────────
create table if not exists newsletter_subscribers (
  id          uuid primary key default gen_random_uuid(),
  email       text not null unique,
  source      text not null default 'website',
  created_at  timestamptz not null default now()
);

alter table newsletter_subscribers enable row level security;

-- Anon insert allowed (subscribe); no anon select
create policy "anon insert" on newsletter_subscribers
  for insert with check (true);

create policy "service role full access" on newsletter_subscribers
  using (auth.role() = 'service_role');

-- ─── orders ──────────────────────────────────────────────────────────────────
create table if not exists orders (
  id                  uuid primary key default gen_random_uuid(),
  stripe_session_id   text not null unique,
  customer_email      text,
  amount_total        integer not null,  -- cents
  currency            text not null default 'usd',
  status              text not null default 'pending',
  created_at          timestamptz not null default now()
);

alter table orders enable row level security;

create policy "service role full access" on orders
  using (auth.role() = 'service_role');

-- ─── order_items ─────────────────────────────────────────────────────────────
create table if not exists order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders(id) on delete cascade,
  product_id  text not null,
  product_name text not null,
  quantity    integer not null,
  unit_price  integer not null,  -- cents
  category    text not null
);

alter table order_items enable row level security;

create policy "service role full access" on order_items
  using (auth.role() = 'service_role');
