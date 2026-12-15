# DATABASE ASSESSMENT
Status: DRAFT — proposed schema, not authorized for implementation
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Date: 2025-07-15

All schema changes must be implemented through version-controlled migrations (Supabase CLI). The schema below is PROPOSED — not authorized until owner approves each phase.

---

## Current Database State

No database exists. No database client in package.json. All application data is in static TypeScript files:

| File | Entity | Records | Admin-Manageable |
|---|---|---|---|
| data/products.ts | Product | 14 | No |
| data/events.ts | MinistryEvent | 2 | No |
| data/testimonials.ts | Testimonial | 6 | No |
| data/navigation.ts | NavItem | 7 | No |

No migrations, no schema versioning, no backup procedures exist. — ❌ GAP-023

---

## Proposed Schema (Supabase PostgreSQL)

### Identity & Access (M1)

```sql
-- Extends Supabase auth.users (managed by Supabase Auth)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE roles (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL
  -- 'super_admin','business_admin','store_manager',
  -- 'event_coordinator','ministry_admin','content_manager','customer'
);

CREATE TABLE user_roles (
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role_id INTEGER REFERENCES roles(id),
  PRIMARY KEY (user_id, role_id)
);
```

### Commerce (M2)

```sql
CREATE TABLE product_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  category_id UUID REFERENCES product_categories(id),
  line TEXT,
  base_price NUMERIC(10,2) NOT NULL,
  customizable BOOLEAN DEFAULT FALSE,
  digital BOOLEAN DEFAULT FALSE,
  active BOOLEAN DEFAULT TRUE,
  featured BOOLEAN DEFAULT FALSE,
  external_purchase_url TEXT,
  stripe_price_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  value TEXT NOT NULL,
  price_adjustment NUMERIC(10,2) DEFAULT 0,
  inventory_count INTEGER,
  active BOOLEAN DEFAULT TRUE
);

CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  alt_text TEXT,
  sort_order INTEGER DEFAULT 0,
  is_primary BOOLEAN DEFAULT FALSE
);

CREATE TABLE digital_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size_bytes BIGINT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stripe_session_id TEXT UNIQUE NOT NULL,
  stripe_payment_intent_id TEXT,
  customer_email TEXT NOT NULL,
  customer_name TEXT,
  shipping_address JSONB,
  billing_address JSONB,
  status TEXT NOT NULL DEFAULT 'pending',
  total_amount NUMERIC(10,2) NOT NULL,
  currency TEXT DEFAULT 'usd',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  product_name TEXT NOT NULL,
  variant_description TEXT,
  unit_price NUMERIC(10,2) NOT NULL,
  quantity INTEGER NOT NULL,
  customization_note TEXT,
  download_token TEXT,
  download_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE promo_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  discount_type TEXT NOT NULL,
  discount_value NUMERIC(10,2) NOT NULL,
  max_uses INTEGER,
  uses_count INTEGER DEFAULT 0,
  expires_at TIMESTAMPTZ,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Greeting Cards (M5)

```sql
CREATE TABLE card_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE card_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES card_categories(id),
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2),
  image_path TEXT,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE questionnaire_fields (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label TEXT NOT NULL,
  field_type TEXT NOT NULL,
  options JSONB,
  required BOOLEAN DEFAULT FALSE,
  active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE card_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id UUID REFERENCES card_templates(id),
  customer_email TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  stripe_session_id TEXT,
  status TEXT DEFAULT 'submitted',
  delivery_type TEXT,
  requested_delivery_date DATE,
  admin_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE card_order_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  card_order_id UUID REFERENCES card_orders(id) ON DELETE CASCADE,
  field_id UUID REFERENCES questionnaire_fields(id),
  response TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Events (M3)

```sql
CREATE TABLE event_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  active BOOLEAN DEFAULT TRUE
);

CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  subtitle TEXT,
  description TEXT,
  category_id UUID REFERENCES event_categories(id),
  image_path TEXT,
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ,
  timezone TEXT DEFAULT 'America/Chicago',
  location_name TEXT,
  location_address TEXT,
  location_virtual_url TEXT,
  is_virtual BOOLEAN DEFAULT FALSE,
  speaker_info TEXT,
  capacity INTEGER,
  is_free BOOLEAN DEFAULT TRUE,
  price NUMERIC(10,2),
  registration_deadline TIMESTAMPTZ,
  registration_required BOOLEAN DEFAULT TRUE,
  published BOOLEAN DEFAULT FALSE,
  featured BOOLEAN DEFAULT FALSE,
  cancelled BOOLEAN DEFAULT FALSE,
  google_calendar_event_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE event_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  attendee_count INTEGER DEFAULT 1,
  dietary_needs TEXT,
  prayer_request TEXT,
  stripe_session_id TEXT,
  payment_status TEXT DEFAULT 'not_required',
  status TEXT DEFAULT 'registered',
  confirmation_sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE calendar_sync_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id),
  google_event_id TEXT,
  sync_direction TEXT,
  status TEXT,
  error_message TEXT,
  synced_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Ministry (M4)

```sql
CREATE TABLE prayer_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  email TEXT,
  category TEXT,
  request TEXT NOT NULL,
  confidential BOOLEAN DEFAULT TRUE,
  permission_to_contact BOOLEAN DEFAULT FALSE,
  permission_to_publish BOOLEAN DEFAULT FALSE,
  status TEXT DEFAULT 'received',
  assigned_to UUID REFERENCES auth.users(id),
  admin_notes TEXT,
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE speaking_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  event_name TEXT,
  event_date DATE,
  event_location TEXT,
  event_type TEXT,
  expected_attendance INTEGER,
  requested_topic TEXT,
  proposed_honorarium TEXT,
  additional_requirements TEXT,
  status TEXT DEFAULT 'received',
  admin_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submitter_name TEXT,
  display_name TEXT,
  email TEXT,
  testimonial_type TEXT,
  product_id UUID REFERENCES products(id),
  event_id UUID REFERENCES events(id),
  quote TEXT NOT NULL,
  consent_given BOOLEAN DEFAULT FALSE,
  approved BOOLEAN DEFAULT FALSE,
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Content & System (M1/M2)

```sql
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'unread',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  storage_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_type TEXT,
  alt_text TEXT,
  caption TEXT,
  category TEXT,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE books (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id),
  title TEXT NOT NULL,
  author TEXT DEFAULT 'Minister LaTonya Taylor',
  description TEXT,
  cover_image_path TEXT,
  publication_date DATE,
  isbn TEXT,
  amazon_url TEXT,
  featured BOOLEAN DEFAULT FALSE,
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  logo_path TEXT,
  website_url TEXT,
  partnership_type TEXT,
  active BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE site_settings (
  key TEXT PRIMARY KEY,
  value TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id TEXT,
  old_value JSONB,
  new_value JSONB,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Data Migration Plan

Existing static data must be seeded into the database before static files are retired:
1. data/products.ts → products + product_categories (14 records)
2. data/events.ts → events + event_categories (2 records)
3. data/testimonials.ts → testimonials (6 records, mark approved/published)
4. data/navigation.ts → site_settings (nav configuration)

All migrations version-controlled. No destructive migrations without owner approval and backup confirmation.

---

## Row Level Security Requirements

| Table | Read | Write |
|---|---|---|
| prayer_requests | ministry_admin, super_admin only | ministry_admin, super_admin |
| orders, order_items | store_manager, business_admin, super_admin | webhook (service role) |
| audit_logs | super_admin only | service role only |
| products, events | public (published=true) | store_manager+ |
| testimonials | public (published=true) | content_manager+ |
| site_settings | all admins | super_admin only |
| contact_messages | business_admin, super_admin | public (insert only) |
