# TECHNICAL ARCHITECTURE
Status: UPDATED — 2025-07-15
Current SHA: 0dbcf1a
Branch: main

---

## Current Stack (Implemented)

| Component | Technology | Status |
|---|---|---|
| Framework | Next.js 16 App Router | ✅ |
| Language | TypeScript (strict) | ✅ |
| Frontend | React 19 | ✅ |
| Styling | Tailwind CSS v4 | ✅ |
| Icons | Lucide React | ✅ |
| Payments | Stripe server SDK (2026-10-28.endive) | ✅ |
| Database | Supabase PostgreSQL | ✅ |
| Auth | Supabase Auth (admin panel) | ✅ |
| File Storage | Supabase Storage (digital downloads) | ✅ |
| Email (transactional) | Resend | ✅ |
| Email (marketing) | MailerLite | ✅ (newsletter only) |
| Validation | Zod | ✅ |
| Hosting | Coolify (self-hosted) | ✅ |

---

## Application Structure (Current)

```
app/
  (public pages)
    page.tsx                        # Homepage
    about/page.tsx                  # About Minister Taylor + profile photo
    ministry/page.tsx               # Ministry services (embellished cards)
    teaching/page.tsx               # Placeholder — GAP-021
    events/page.tsx + EventsClient  # Events + registration modal
    resources/page.tsx              # Books + Prayer CDs
    contact/page.tsx + ContactClient
    shop/page.tsx + ShopClient
    shop/success/page.tsx
    devotionals/page.tsx            # NEW M6 — weekly devotionals + subscribe
    prayer-card/page.tsx            # NEW M6 — prayer card request (email/SMS/mail)
    donate/page.tsx                 # NEW M6 — donations via Stripe

  (admin)/admin/
    layout.tsx                      # Auth guard
    page.tsx                        # Dashboard with counts
    cards/page.tsx
    events/page.tsx
    orders/page.tsx
    prayer/page.tsx
    products/page.tsx
    registrations/page.tsx
    speaking/page.tsx
    subscribers/page.tsx
    testimonials/page.tsx
    ⚠️ MISSING: devotionals, devotional-subscribers, prayer-cards, donations (GAP-031)

  admin/login/
    page.tsx + AdminLoginClient.tsx

  api/
    checkout/route.ts
    webhook/route.ts
    contact/route.ts
    prayer/route.ts
    prayer-card/route.ts            # NEW M6
    speaking/route.ts
    events/register/route.ts
    cards/request/route.ts
    newsletter/route.ts
    devotionals/subscribe/route.ts  # NEW M6
    donate/route.ts                 # NEW M6
    testimonials/route.ts
    auth/callback/route.ts
    admin/cards/route.ts
    admin/events/route.ts
    admin/products/route.ts
    admin/speaking/route.ts
    admin/testimonials/route.ts
    ⚠️ MISSING: admin/devotionals, admin/prayer-cards, admin/donations (GAP-031)

components/
  layout/
    SiteHeader.tsx                  # REDESIGNED M6 — split nav, centered logo
    MobileNavigation.tsx            # REDESIGNED M6 — full-screen overlay
  ui/
    BrandLogo.tsx
    SiteFooter.tsx                  # REDESIGNED M6 — 4-column, 4 social icons
    NewsletterSignup.tsx
    PageShell.tsx
    SectionHeading.tsx
  home/
    HeroSection.tsx
    TestimonialsSection.tsx         # Includes public submission form
    MinistryPillars.tsx
  shop/
    ShopClient.tsx

lib/
  supabase/client.ts, server.ts, admin.ts
  email/resend.ts
  cart/useCart.ts

data/
  products.ts, events.ts, navigation.ts, testimonials.ts

supabase/migrations/
  20250715000000_m1b_initial_schema.sql
  20250715000001_m2e_products_events.sql
  20250715000002_m4a_ministry_operations.sql
  20250715000003_devotionals.sql          # NEW M6
  20250715000004_prayer_card_requests.sql # NEW M6
```

---

## Database Tables (Current)

| Table | Purpose | RLS |
|---|---|---|
| contact_messages | General contact form submissions | service role only |
| event_registrations | Event registrations | service role only |
| card_orders | Physical greeting card orders | service role only |
| newsletter_subscribers | Newsletter email list | anon insert |
| orders | Stripe order records | service role only |
| order_items | Line items per order | service role only |
| products | Product catalog | anon read (active) |
| events | Event catalog | anon read (active) |
| prayer_requests | Personal prayer requests (confidential) | service role only |
| speaking_inquiries | Speaking engagement inquiries | service role only |
| testimonials | Public testimonials (moderated) | anon insert, service role approve |
| devotionals | Weekly devotionals | public read |
| devotional_subscribers | Devotional email subscribers | anon insert |
| prayer_card_requests | Prayer card requests (email/SMS/mail) | anon insert |

---

## Security Architecture

- Supabase Auth for admin authentication (JWT)
- RLS on all tables
- Next.js middleware for admin route protection
- Zod validation on all API inputs
- Server-side price lookup (never trust client prices)
- Supabase Storage signed URLs for digital downloads
- Stripe webhook HMAC signature verification
- Service role key server-only (never NEXT_PUBLIC_)

---

## Deployment

- Coolify (self-hosted) for Next.js hosting
- Supabase (managed) for DB, auth, storage
- Stripe for payments
- Resend for transactional email
- MailerLite for marketing email
- GitHub (main branch) → Coolify auto-deploy on push

---

## Pending / Proposed Additions (M7+)

| Component | Purpose | Phase |
|---|---|---|
| Rate limiting (upstash/ratelimit) | API protection | M8 |
| Analytics (Plausible or GA4) | Traffic tracking | M8 |
| /speaking dedicated page | Speaking inquiry UX | M7 |
| Teaching content | GAP-021 | M8+ |
| Google Calendar API | Event sync | M8+ |

---

## Existing Stack (Preserve)

| Component | Current | Keep |
|---|---|---|
| Framework | Next.js 16 App Router | Yes |
| Language | TypeScript (strict:true) | Yes |
| Frontend | React 19 | Yes |
| Styling | Tailwind CSS v4 | Yes |
| Animation | Framer Motion | Yes |
| Icons | Lucide React | Yes |
| Payments | Stripe server SDK | Yes |

---

## Proposed Additions

| Component | Proposed Technology | Justification | Phase |
|---|---|---|---|
| Database | Supabase PostgreSQL | Preferred stack; integrated auth and storage | M1/M2 |
| Authentication | Supabase Auth | Integrated with DB; JWT-based | M1 |
| File Storage | Supabase Storage | Digital downloads, media, product images | M1/M2 |
| Email (transactional) | Resend | Key already present in .env.local | M1 |
| Email (marketing) | MailerLite | Key already present in .env.local | M1 |
| Validation | Zod | Server-side and client-side schema validation | M1 |
| Forms | React Hook Form | Replaces raw useState for complex forms | M1 |
| UI Components | shadcn/ui | Admin dashboard components — ⚠️ verify Tailwind v4 compatibility | M1 |
| Calendar | FullCalendar | Admin calendar — ⚠️ verify license | M3 |
| Calendar Integration | Google Calendar API | OAuth sync — pending BD-010 | M3 |
| Automation | n8n | Where justified (event reminders, etc.) | M3+ |
| QR Code | qrcode or similar | Digital business card | M6 |

---

## Proposed Application Structure

```
app/
  (public)/
    page.tsx                   # Homepage — enhance with dynamic content
    about/page.tsx             # Existing — add photos
    ministry/page.tsx          # Existing — wire form backend
    teaching/page.tsx          # Existing — add content when ready
    events/
      page.tsx                 # Existing — wire to DB
      [id]/page.tsx            # NEW — event detail pages
    resources/page.tsx         # Existing — enhance
    contact/page.tsx           # Existing — wire form backend
    shop/
      page.tsx                 # Existing — wire to DB products
      success/page.tsx         # Existing
    prayer/page.tsx            # NEW — dedicated prayer ministry
    speaking/page.tsx          # NEW — speaking engagement page
    card/page.tsx              # NEW — digital business card
    books/page.tsx             # NEW — books and publications
    gallery/page.tsx           # NEW — media gallery
    partners/page.tsx          # NEW — partnerships

  (admin)/                     # Protected — requires auth
    layout.tsx                 # Auth guard (middleware)
    dashboard/page.tsx
    products/
    orders/
    events/
    registrations/
    cards/
    prayer/
    speaking/
    testimonials/
    media/
    books/
    partners/
    settings/
    users/

  (auth)/
    login/page.tsx
    reset-password/page.tsx

  api/
    checkout/route.ts          # Existing — add server-side price validation
    webhook/route.ts           # Existing — add fulfillment actions
    contact/route.ts           # NEW
    events/register/route.ts   # NEW
    cards/request/route.ts     # NEW
    newsletter/route.ts        # NEW
    downloads/[token]/route.ts # NEW — signed download delivery

lib/
  supabase/
    client.ts                  # Browser client
    server.ts                  # Server client
    admin.ts                   # Service role client (server-only)
  stripe.ts                    # Existing getStripe() — enhance
  email/
    resend.ts
    templates/
  validations/                 # Zod schemas

components/
  (existing — preserve all)
  admin/                       # NEW — admin UI (shadcn/ui)
```

---

## Security Architecture

- Supabase Auth for all authentication (JWT-based)
- Row Level Security (RLS) on all Supabase tables
- Next.js middleware for admin route protection
- Zod validation on all API route inputs
- Server-side price lookup (never trust client prices)
- Resend for transactional email (server-side only)
- Supabase Storage with signed URLs for digital downloads
- Rate limiting via Vercel Edge middleware or upstash/ratelimit
- STRIPE_WEBHOOK_SECRET explicit null guard (fix GAP-003)

---

## Deployment Architecture (Proposed)

⚠️ UNVERIFIED — deployment environment not confirmed. Assuming Vercel. See BD-020.

- Vercel for Next.js hosting
- Supabase for database, auth, storage (managed)
- Stripe for payments (existing)
- Resend for transactional email
- MailerLite for marketing email
- Google Calendar API for calendar sync (M3)
- n8n for automation workflows where justified (M3+)

Additional environment variables required:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY (server-only — never NEXT_PUBLIC_)
- GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_CALENDAR_ID (M3)

---

## Constraints and Risks

1. Next.js 16 / React 19 — cutting edge; verify shadcn/ui and FullCalendar compatibility before committing.
2. Tailwind CSS v4 — significant API changes from v3; shadcn/ui components may require adaptation.
3. No existing database — full schema design and migration required before any M1 work.
4. Static data migration — existing products, events, testimonials must be seeded into the database.
5. Stripe dynamic pricing — existing checkout uses price_data (dynamic). Migration to Stripe Price objects is optional but would improve Stripe dashboard visibility.
