-- Prayer Card Requests: send a prayer for someone via email, SMS, or mailed letter

create table if not exists prayer_card_requests (
  id                  uuid primary key default gen_random_uuid(),
  -- Sender
  sender_name         text not null,
  sender_email        text not null,
  sender_phone        text,
  -- Recipient
  recipient_name      text not null,
  relationship        text not null,
  -- Delivery
  delivery_method     text not null check (delivery_method in ('email', 'sms', 'mail')),
  recipient_email     text,
  recipient_phone     text,
  recipient_address   text,
  recipient_city      text,
  recipient_state     text,
  recipient_zip       text,
  -- Prayer details
  prayer_focus        text not null,
  personal_message    text,
  -- Status
  status              text not null default 'pending',
  created_at          timestamptz not null default now()
);

alter table prayer_card_requests enable row level security;

create policy "anon insert" on prayer_card_requests
  for insert with check (true);

create policy "service role full access" on prayer_card_requests
  using (auth.role() = 'service_role');
