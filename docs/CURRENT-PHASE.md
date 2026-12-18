# CURRENT PHASE
Phase ID/title: M6 — UI Expansion + New Pages + Header Redesign
Status: IN PROGRESS
Owner authorization reference and date: PO authorized M6 (session) 2025-07-15
Roadmap revision: DEVELOPMENT-ROADMAP.md (updated 2025-07-15)
Starting branch/SHA: main / 56b0411
Current SHA: c75d1b0

---

## Scope
Objective: Add missing public-facing pages (Devotionals, Prayer Card, Donate), redesign site header/navigation, embellish ministry service cards, update footer, and document remaining tasks per page.

New pages: /devotionals, /prayer-card, /donate
Updated pages: /about (profile photo, layout), /ministry (embellished cards, removed form)
Updated components: SiteHeader, MobileNavigation, SiteFooter, MinistryClient
New API routes: /api/devotionals/subscribe, /api/prayer-card, /api/donate
New migrations: 20250715000003_devotionals.sql, 20250715000004_prayer_card_requests.sql

---

## Implementation Steps

### M6A — New Pages (COMPLETE)
1. ✅ app/devotionals/page.tsx — weekly devotionals + subscribe form
2. ✅ app/api/devotionals/subscribe/route.ts — POST to devotional_subscribers table
3. ✅ supabase/migrations/20250715000003_devotionals.sql — devotionals + devotional_subscribers tables
4. ✅ app/prayer-card/page.tsx — prayer card request with email/SMS/mail delivery selector
5. ✅ app/api/prayer-card/route.ts — discriminated union Zod schema, DB insert, email notification
6. ✅ supabase/migrations/20250715000004_prayer_card_requests.sql — prayer_card_requests table
7. ✅ app/donate/page.tsx — donation page with preset + custom amounts, Stripe Checkout
8. ✅ app/api/donate/route.ts — Stripe Checkout session creation

### M6B — About Page (COMPLETE)
9. ✅ app/about/page.tsx — profile photo added (right column, full-height portrait)

### M6C — Ministry Page (COMPLETE)
10. ✅ app/ministry/MinistryClient.tsx — greeting card form removed
11. ✅ app/ministry/MinistryClient.tsx — 6 service cards embellished with detail, tags, accent colors, CTAs

### M6D — Navigation + Footer (COMPLETE)
12. ✅ data/navigation.ts — added Devotionals, Prayer Request; renamed Prayer Card → Prayer Request
13. ✅ components/layout/SiteHeader.tsx — split nav (left/right of centered logo), gold top line, glass scroll effect, Give CTA pill
14. ✅ components/layout/MobileNavigation.tsx — full-screen overlay, staggered Cormorant links, morphing hamburger
15. ✅ components/ui/SiteFooter.tsx — 4-column layout (brand + 3 nav cols), 4 social icons, compact design

### M6F — Donate Page UX + GiveTab Transition (COMPLETE)
17. ✅ app/donate/page.tsx — standalone page (no header/footer), full-screen layout, slide-in animation on mount
18. ✅ components/ui/GiveTab.tsx — GIVE tab (right edge, all pages except /donate), BACK tab (left edge, /donate only), slide-in transition from right on navigate to /donate
19. ✅ app/layout.tsx — GiveTab rendered globally via root layout
20. ✅ Stripe API version fix — 2026-10-28.endive
21. ✅ BACK tab navigates to / (not router.back()) to prevent black flash
22. ✅ Exit animation removed from BACK to prevent black screen during navigation

---

## Remaining Tasks Per New Page

### /devotionals
- [ ] Connect devotionals to Supabase DB (currently static data in page) — fetch from `devotionals` table server-side
- [ ] Add admin page at /admin/devotionals to create/edit/publish weekly devotionals
- [ ] Add /api/admin/devotionals route (GET, POST, PATCH, DELETE)
- [ ] Add devotional_subscribers to admin dashboard count
- [ ] Add admin page at /admin/devotional-subscribers to view subscriber list
- [ ] Wire MailerLite sync on devotional subscribe (same pattern as newsletter)
- [ ] Add metadata export (title, description, canonical, OG) — currently missing
- [ ] Add JSON-LD structured data (Article schema per devotional)
- [ ] Add devotionals to sitemap.ts

### /prayer-card
- [ ] Add admin page at /admin/prayer-cards to view and manage prayer card requests
- [ ] Add /api/admin/prayer-cards route (GET, PATCH status)
- [ ] Add prayer_card_requests count to admin dashboard
- [ ] Add status workflow (pending → in-progress → sent) matching cards/speaking pattern
- [ ] Add metadata export (title, description, canonical, OG)
- [ ] Add JSON-LD structured data (Service schema)
- [ ] Rename page title from "Send a Prayer Card" to "Prayer Request" to match nav label
- [ ] Add prayer_card_requests migration columns for occasion, whatTheyMeanToYou, messageTheme, specialInstructions to DB (currently only prayer_focus and personal_message stored)

### /donate
- [ ] Add donation confirmation email via Resend on webhook checkout.session.completed
- [ ] Add donations table in Supabase to record completed donations
- [ ] Add admin page at /admin/donations to view donation history
- [ ] Add webhook handler case for donation sessions (distinguish from product orders)
- [ ] Add metadata export (title, description, canonical, OG)
- [ ] Add JSON-LD structured data (DonateAction schema)
- [ ] Add /donate to sitemap.ts
- [ ] Verify Stripe test → live key switch before launch
- [x] ~~Standalone page (no header/footer)~~ — DONE
- [x] ~~GIVE tab on right edge~~ — DONE
- [x] ~~BACK tab on left edge~~ — DONE
- [x] ~~Slide-in transition from right~~ — DONE

### /about
- [ ] Replace placeholder profile photo path with final approved image if different
- [ ] Add Open Graph image (og:image) pointing to profile photo
- [ ] Verify photo crop on mobile (object-top may need adjustment)

### /ministry (updated)
- [ ] Update JSON-LD serviceJsonLd description to reflect "Custom Prayer Requests" rename
- [ ] Add speaking engagement inquiry link to Speaking Engagements card CTA (currently links to /contact — consider /speaking dedicated page)
- [ ] Consider dedicated /speaking page (API + DB already exist)

### Header / Navigation
- [ ] Verify split nav item count stays balanced as nav items are added/removed
- [ ] Test mobile overlay on iOS Safari (full-screen height with safe-area-inset)
- [ ] Add aria-live region for mobile menu open/close announcements (accessibility)
- [ ] Consider adding active state indicator on mobile links

### Footer
- [ ] Update YouTube URL when real channel handle is confirmed
- [ ] Update TikTok URL when real handle is confirmed
- [ ] Add /devotionals and /donate to footer nav columns

---

## Recovery Checkpoint
Last verified step: BACK tab black flash fixed — navigates to / directly, no exit animation
Changed files: components/ui/GiveTab.tsx, app/donate/page.tsx, app/layout.tsx
Last command/results: git push origin main — SHA c75d1b0
Remaining steps: Run migrations in Supabase dashboard (20250715000003, 20250715000004), complete remaining tasks per page above
Blockers: None currently
Next safe action: Run Supabase migrations → complete admin pages for new tables → M6 closeout report
Report path: docs/reports/PHASE-M6-REPORT.md (pending)
Last updated: 2025-07-15
