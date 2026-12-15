# TECHNICAL ARCHITECTURE
Status: DRAFT — proposed architecture, not authorized for implementation
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Date: 2025-07-15

This document describes the PROPOSED target architecture. It does not authorize implementation. Owner approval required before any phase begins. Observed current state is distinguished from proposed additions.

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
