# PHASE M6 — UI EXPANSION + NEW PAGES + HEADER REDESIGN
Status: IN PROGRESS
Branch: main
Starting SHA: 56b0411
Current SHA: 1b03fec
Date: 2025-07-15

---

## Objective
Add missing public-facing pages identified in the M5 gap analysis, redesign the site header and mobile navigation, embellish ministry service cards, update the footer, and wire new pages to backend APIs and Supabase.

---

## New Pages

| Page | Route | API Route | DB Table | Status |
|---|---|---|---|---|
| Weekly Devotionals | /devotionals | /api/devotionals/subscribe | devotionals, devotional_subscribers | COMPLETE — static data; DB fetch pending (GAP-026) |
| Prayer Card / Prayer Request | /prayer-card | /api/prayer-card | prayer_card_requests | COMPLETE — 4 DB columns missing (GAP-028) |
| Donations | /donate | /api/donate | — (GAP-027) | COMPLETE — webhook + DB pending |

---

## Files Changed

### New Files
| File | Purpose |
|---|---|
| `app/devotionals/page.tsx` | Weekly devotionals display + subscribe form |
| `app/api/devotionals/subscribe/route.ts` | POST to devotional_subscribers |
| `supabase/migrations/20250715000003_devotionals.sql` | devotionals + devotional_subscribers tables |
| `app/prayer-card/page.tsx` | Prayer card request with delivery method selector |
| `app/api/prayer-card/route.ts` | Zod discriminated union, DB insert, email notification |
| `supabase/migrations/20250715000004_prayer_card_requests.sql` | prayer_card_requests table |
| `app/donate/page.tsx` | Standalone page (no header/footer), full-screen layout, slide-in CSS animation on mount, BACK tab rendered via GiveTab |
| `components/ui/GiveTab.tsx` | NEW — GIVE tab (right edge, hidden on /donate) + BACK tab (left edge, /donate only) + slide-in transition |
| `app/layout.tsx` | GiveTab added to root layout for global rendering |
| `app/api/donate/route.ts` | Stripe Checkout session creation |

### Modified Files
| File | Change |
|---|---|
| `app/about/page.tsx` | Profile photo added (full-height portrait, right column) |
| `app/ministry/MinistryClient.tsx` | Greeting card form removed; 6 service cards embellished with detail, tags, accent colors, CTAs; "Custom Greeting Cards" renamed to "Custom Prayer Requests" |
| `components/layout/SiteHeader.tsx` | Full redesign: split nav left/right of centered logo, gold top accent line, glass scroll effect, Give CTA pill |
| `components/layout/MobileNavigation.tsx` | Full redesign: full-screen overlay, staggered Cormorant serif links, morphing hamburger, Give/Donate CTA |
| `components/ui/SiteFooter.tsx` | 4-column layout (brand + 3 nav cols), 4 social icons (Instagram, Facebook, YouTube, TikTok), compact design |
| `data/navigation.ts` | Added Devotionals, Prayer Request; renamed Prayer Card → Prayer Request |
| `lib/email/resend.ts` | Added sendPrayerCardNotification with all fields |
| `public/images/830695429_10243293466654501_8675258495311865936_n.jpg` | Profile photo added |

---

## Database Changes

### Migration 20250715000003_devotionals.sql
Tables created:
- `devotionals` (id, title, scripture, body, published_at, created_at) — public read RLS
- `devotional_subscribers` (id, first_name, email, created_at) — anon insert RLS

Seeded: 3 sample devotionals

### Migration 20250715000004_prayer_card_requests.sql
Tables created:
- `prayer_card_requests` (id, sender_name, sender_email, sender_phone, recipient_name, relationship, delivery_method, recipient_email, recipient_phone, recipient_address, recipient_city, recipient_state, recipient_zip, prayer_focus, personal_message, status, created_at)

⚠️ Missing columns (GAP-028): occasion, what_they_mean_to_you, message_theme, special_instructions — collected in form and sent via email but not stored in DB. Requires follow-up migration.

---

## Open Gaps Introduced This Phase

| Gap ID | Title | Priority |
|---|---|---|
| GAP-026 | /devotionals uses static data — not DB-driven | MEDIUM |
| GAP-027 | /donate has no webhook handler or DB record | HIGH |
| GAP-028 | prayer_card_requests missing 4 DB columns | MEDIUM |
| GAP-029 | New pages missing metadata exports | LOW |
| GAP-030 | New pages missing from sitemap.ts | LOW |
| GAP-031 | No admin pages for new M6 tables | HIGH |
| GAP-032 | YouTube + TikTok footer URLs are placeholders | LOW |
| GAP-033 | Mobile nav missing aria-live announcement | LOW |

---

## Build Status
- Stripe API version fix applied (2025-06-30.basil → 2026-10-28.endive)
- Coolify build: PASSING as of SHA 1b03fec
- TypeScript: clean

---

## Owner Actions Required
- [ ] Run Supabase migrations 20250715000003 and 20250715000004 in production dashboard
- [ ] Confirm YouTube channel handle (update SiteFooter.tsx)
- [ ] Confirm TikTok handle (update SiteFooter.tsx)
- [ ] Confirm profile photo is the correct/approved image
- [ ] Authorize M7 (admin pages for new tables + gap fixes)

---

## Next Phase
M7 — Admin Completion for New Pages
See DEVELOPMENT-ROADMAP.md for full M7 task list.
