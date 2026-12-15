# INTEGRATION REGISTER
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Date: 2025-07-15
Evidence paths: package.json, .env.local, app/api/checkout/route.ts, app/api/webhook/route.ts

---

## Current Integrations (Existing)

### Stripe
- Purpose: Payment processing, checkout session creation, webhook delivery
- SDK: stripe ^23.1.0 (server), @stripe/stripe-js ^10.2.1 (client — installed but unused ❌ GAP-017)
- Credentials: STRIPE_SECRET_KEY (test placeholder), STRIPE_WEBHOOK_SECRET (test placeholder), NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY (test placeholder), STRIPE_API_KEY (duplicate placeholder)
- Status: PARTIALLY WORKING — checkout session creation works with test keys; webhook verifies signature but takes no action
- Account ownership: ⚠️ UNVERIFIED — owner must confirm Stripe account ownership
- Live verification: ⚠️ UNVERIFIED — only test keys present
- Gaps: GAP-006 (no fulfillment action), GAP-009 (no customer email), GAP-010 (no price validation)

### Google Fonts
- Purpose: Typography (Montserrat, Cormorant Garamond, Great Vibes)
- Integration: next/font/google (no API key required)
- Status: WORKING

---

## Credentials Present but Not Wired

### Resend
- Purpose: Transactional email (intended)
- Credential: RESEND_API_KEY in .env.local (appears live)
- SDK: Not installed
- Status: KEY PRESENT, NOT IMPLEMENTED
- Risk: Live key in .env.local with no usage — ❌ GAP-007
- Required for: Order confirmation emails, form submission notifications, event registration confirmations, digital download delivery
- Phase: M1

### MailerLite
- Purpose: Email marketing / newsletter (intended)
- Credential: MAILER_API_KEY in .env.local (appears to be live JWT)
- SDK: Not installed
- Status: KEY PRESENT, NOT IMPLEMENTED
- Risk: Live key in .env.local with no usage — ❌ GAP-007
- Required for: Newsletter subscription
- Phase: M1

### Google API
- Purpose: ⚠️ UNVERIFIED — placeholder key "YOUR_GOOGLE_API_KEY_HERE"
- Status: PLACEHOLDER ONLY
- Required for: Google Calendar integration — pending BD-010
- Phase: M3

---

## Proposed Integrations (Not Yet Implemented)

### Supabase
- Purpose: PostgreSQL database, authentication, file storage
- Components: @supabase/ssr, @supabase/supabase-js
- Credentials needed: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY (server-only)
- Account ownership: Owner must create Supabase account
- Phase: M1/M2

### Google Calendar API
- Purpose: Calendar sync
- Auth: OAuth 2.0
- Credentials needed: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_CALENDAR_ID
- Owner decision required: BD-010
- Phase: M3

### FullCalendar
- Purpose: Admin calendar UI
- License: ⚠️ UNVERIFIED — verify premium feature requirements before use
- Phase: M3

### shadcn/ui
- Purpose: Admin dashboard UI components
- Note: Component library — copied into project, not a package dependency
- Compatibility: ⚠️ UNVERIFIED with Tailwind CSS v4 — verify before M1
- Phase: M1

### Amazon
- Purpose: External purchase links for books and products
- Owner decision required: BD-013
- Phase: M6

### Dot Card / NFC
- Purpose: Digital business card integration
- Owner decision required: BD-014
- Phase: M6

### n8n
- Purpose: Workflow automation (event reminders, etc.)
- Deployment: Self-hosted or n8n Cloud
- Phase: M3+ (where justified)

---

## Integration Risk Summary

| Integration | Risk | Notes |
|---|---|---|
| Stripe (existing) | MEDIUM | GAP-010 (price validation), GAP-006 (no fulfillment) |
| Resend (key present) | HIGH | Live key unused — GAP-007 |
| MailerLite (key present) | HIGH | Live key unused — GAP-007 |
| Supabase (proposed) | LOW | Owner account creation required |
| Google Calendar (proposed) | MEDIUM | OAuth complexity; conflict rules required before bidirectional sync |
| FullCalendar (proposed) | LOW | License verification required |
| shadcn/ui (proposed) | MEDIUM | Tailwind v4 compatibility unverified |
| Amazon (proposed) | LOW | External links only until BD-013 resolved |
| n8n (proposed) | LOW | Optional; only where justified |
