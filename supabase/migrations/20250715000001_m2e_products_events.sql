-- M2E Migration: products and events tables for admin management

-- ─── products ────────────────────────────────────────────────────────────────
create table if not exists products (
  id            text primary key,
  name          text not null,
  line          text not null,
  price         numeric(10,2) not null,
  description   text not null,
  category      text not null check (category in ('apparel','spiritual','book','digital')),
  customizable  boolean not null default false,
  stripe_price_id text,
  active        boolean not null default true,
  updated_at    timestamptz not null default now()
);

alter table products enable row level security;

create policy "service role full access" on products
  using (auth.role() = 'service_role');

-- anon can read active products
create policy "anon read active" on products
  for select using (active = true);

-- ─── events ──────────────────────────────────────────────────────────────────
create table if not exists events (
  id            text primary key,
  title         text not null,
  subtitle      text,
  date          text not null,
  time          text not null,
  location      text not null,
  address       text not null,
  description   text not null,
  is_free       boolean not null default true,
  price         numeric(10,2),
  capacity      integer not null,
  stripe_price_id text,
  active        boolean not null default true,
  updated_at    timestamptz not null default now()
);

alter table events enable row level security;

create policy "service role full access" on events
  using (auth.role() = 'service_role');

create policy "anon read active" on events
  for select using (active = true);

-- ─── Seed products ────────────────────────────────────────────────────────────
insert into products (id, name, line, price, description, category, customizable, stripe_price_id) values
  ('chosen-tshirt',           'Chosen T-Shirt',                  'Chosen',           35, 'Custom-designed, prayer-covered Chosen tee. Specify your size and any personalization.',                                    'apparel',  true,  'price_chosen_tshirt'),
  ('chosen-sweatshirt',       'Chosen Sweatshirt',               'Chosen',           55, 'Premium sweatshirt, anointed and customized to your order.',                                                                 'apparel',  true,  'price_chosen_sweatshirt'),
  ('chosen-jogging-suit',     'Chosen Jogging Suit',             'Chosen',           85, 'Full jogging suit set, custom-made and prayed over.',                                                                        'apparel',  true,  'price_chosen_jogging'),
  ('chosen-woman-tshirt',     'Chosen Woman T-Shirt',            'Chosen Woman',     35, 'Celebrating the chosen woman of God. Custom sizing available.',                                                              'apparel',  true,  'price_chosen_woman_tshirt'),
  ('chosen-disciples-tshirt', 'Chosen Disciples T-Shirt',        'Chosen Disciples', 35, 'For the disciples walking in purpose. Custom sizing available.',                                                             'apparel',  true,  'price_chosen_disciples_tshirt'),
  ('prayer-shawl',            'Prayer Shawl',                    'Chosen',           65, 'Handcrafted, anointed prayer shawl. Each one is prayed over and customized to your spiritual need.',                        'spiritual',true,  'price_prayer_shawl'),
  ('lap-star',                'Lap Star',                        'Chosen',           45, 'Anointed lap covering, prayed over and made with intention.',                                                                'spiritual',true,  'price_lap_star'),
  ('prayer-towel',            'Prayer Towel',                    'Chosen',           30, 'Custom prayer towel with prophetic design. Perfect for pastors and ministry leaders.',                                       'spiritual',true,  'price_prayer_towel'),
  ('anointed-oil',            'Anointed Oil',                    'Chosen',           20, 'Specially prepared anointed oil for prayer and ministry use.',                                                               'spiritual',false, 'price_anointed_oil'),
  ('prayer-cards',            'Prayer Cards',                    'Chosen',           15, 'Set of custom prayer cards, designed and prayed over for your specific need.',                                               'spiritual',true,  'price_prayer_cards'),
  ('book-vol1',               'Definitely Chosen — Volume 1',    'Books',            20, 'Minister LaTonya Taylor''s debut book on identity, purpose, and walking in your calling.',                                   'book',     false, 'price_book_vol1'),
  ('prayer-cd-health',        'Prayer CD — Health & Healing',    'Prayer CD Series', 10, 'Downloadable prayer audio covering health and healing. Play it, listen, and receive.',                                       'digital',  false, 'price_prayer_cd_health'),
  ('prayer-cd-finances',      'Prayer CD — Finances & Provision','Prayer CD Series', 10, 'Downloadable prayer audio covering finances and God''s provision over your life.',                                           'digital',  false, 'price_prayer_cd_finances'),
  ('prayer-cd-identity',      'Prayer CD — Identity & Purpose',  'Prayer CD Series', 10, 'Downloadable prayer audio to activate your God-given identity and purpose.',                                                 'digital',  false, 'price_prayer_cd_identity')
on conflict (id) do nothing;

-- ─── Seed events ─────────────────────────────────────────────────────────────
insert into events (id, title, subtitle, date, time, location, address, description, is_free, price, capacity, stripe_price_id) values
  (
    'moving-from-hard-place-2025',
    'Moving From a Hard Place',
    'A Two-Day Gathering',
    '2025-11-20',
    '6:00 PM – 9:00 PM (Day 1) · 10:00 AM – 2:00 PM (Day 2)',
    'Hammond, IN',
    'Location provided upon registration',
    'A two-day intimate gathering where Minister LaTonya Taylor pours into you, hears where you are stuck, and helps you move out of that hard place into your God-given purpose. Day 1 is a worship and word evening. Day 2 includes a full meal and altar ministry.',
    true, null, 50, null
  ),
  (
    'quarterly-gathering-q1-2026',
    'Moving From a Hard Place — Q1',
    'Quarterly Gathering',
    '2026-03-01',
    '11:00 AM – 3:00 PM',
    'Joliet / Orland Park Area, IL',
    'Hotel conference room — address provided upon registration',
    'The first quarterly gathering of 2026. An intimate setting of no more than 25 people. Come ready to be poured into, to share, and to leave activated in your purpose.',
    false, 0, 25, 'price_event_q1_2026'
  )
on conflict (id) do nothing;
