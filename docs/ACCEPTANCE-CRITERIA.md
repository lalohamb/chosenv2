# ACCEPTANCE CRITERIA
Status: UPDATED — 2025-07-15
Current SHA: 0dbcf1a
Branch: main

A requirement is complete only when all applicable Definition of Done conditions are met.

---

## Definition of Done

1. Functionality implemented
2. Database dependencies established
3. Auth/authorization enforced where applicable
4. Input validation implemented (Zod)
5. Error handling implemented
6. Mobile responsiveness verified
7. Accessibility requirements evaluated
8. Functional testing completed
9. Security testing completed where applicable
10. Admin controls available where required
11. Metadata (title, description, canonical, OG) present
12. JSON-LD structured data present
13. Page in sitemap.ts
14. Documentation updated
15. Acceptance criteria satisfied

---

## M1–M5 Acceptance Criteria
(Unchanged — see PHASE-M1 through PHASE-M5 reports for evidence)

---

## M6 Acceptance Criteria — New Pages

### AC-M6-001 — /devotionals page
- [ ] Page renders at /devotionals
- [ ] This week's featured devotional displayed prominently
- [ ] Previous devotionals shown in archive section
- [ ] Subscribe form collects first name + email
- [ ] Successful subscribe → confirmation state shown
- [ ] Subscribe POST saves to devotional_subscribers table
- [ ] Duplicate email handled gracefully (no error shown)
- [ ] Page has metadata export (title, description, canonical, OG) — ⚠️ GAP-029
- [ ] /devotionals in sitemap.ts — ⚠️ GAP-030
- [ ] Devotionals fetched from DB (not static) — ⚠️ GAP-026
- [ ] Admin can create/publish devotionals at /admin/devotionals — ⚠️ GAP-031
- [ ] Mobile layout verified

### AC-M6-002 — /prayer-card page
- [ ] Page renders at /prayer-card
- [ ] Delivery method selector (Email / SMS / Mail) works
- [ ] Email delivery: recipientEmail field shown and required
- [ ] SMS delivery: recipientPhone field shown and required
- [ ] Mail delivery: address fields shown and required
- [ ] All shared fields present: occasion, what they mean to you, prayer focus, message theme, personal message, special instructions
- [ ] Form submits to /api/prayer-card
- [ ] Operator receives full notification email
- [ ] Sender receives confirmation email
- [ ] Request saved to prayer_card_requests table
- [ ] All 4 missing fields stored in DB — ⚠️ GAP-028
- [ ] Page has metadata export — ⚠️ GAP-029
- [ ] /prayer-card in sitemap.ts — ⚠️ GAP-030
- [ ] Admin can view requests at /admin/prayer-cards — ⚠️ GAP-031
- [ ] Mobile layout verified

### AC-M6-003 — /donate page
- [ ] Page renders at /donate
- [ ] Preset amounts ($10, $25, $50, $100, $250) selectable
- [ ] Custom amount input works (min $1)
- [ ] Optional note field present
- [ ] Submit redirects to Stripe Checkout
- [ ] Stripe success redirects to /donate?success=1
- [ ] Success state shown after return from Stripe
- [ ] Completed donation recorded in donations table — ⚠️ GAP-027
- [ ] Donor receives confirmation email — ⚠️ GAP-027
- [ ] Webhook distinguishes donation sessions from product orders — ⚠️ GAP-027
- [ ] Page has metadata export — ⚠️ GAP-029
- [ ] /donate in sitemap.ts — ⚠️ GAP-030
- [ ] Admin can view donations at /admin/donations — ⚠️ GAP-031
- [ ] Mobile layout verified

### AC-M6-004 — /about page
- [ ] Profile photo renders correctly on desktop and mobile
- [ ] Photo crop (object-top) verified — face not cut off
- [ ] OG image set to profile photo
- [ ] Bio content accurate

### AC-M6-005 — /ministry page
- [ ] Greeting card form removed
- [ ] 6 service cards render with icon, tag, title, gold subtitle, divider, detail, CTA
- [ ] "Custom Prayer Requests" card links to /prayer-card
- [ ] Speaking card links to /contact
- [ ] Prayer Shawls card links to /shop
- [ ] Teaching card links to /teaching
- [ ] Mobile grid layout verified

### AC-M6-006 — Header / Navigation
- [ ] Logo centered on desktop
- [ ] Nav items split left/right of logo
- [ ] Gold top accent line visible
- [ ] Transparent at top, glass blur when scrolled
- [ ] Give CTA pill visible and links to /donate
- [ ] Active page highlighted with gold underline
- [ ] Mobile: hamburger morphs to X on open
- [ ] Mobile: full-screen overlay covers viewport
- [ ] Mobile: links stagger in with delay
- [ ] Mobile: closes on link click
- [ ] Mobile: closes on Escape key
- [ ] aria-live announcement on open/close — ⚠️ GAP-033

### AC-M6-007 — Footer
- [ ] 4 columns render correctly on desktop
- [ ] Social icons: Instagram, Facebook, YouTube, TikTok all present
- [ ] YouTube URL confirmed with real handle — ⚠️ GAP-032
- [ ] TikTok URL confirmed with real handle — ⚠️ GAP-032
- [ ] All nav links in footer work
- [ ] Mobile: stacks to single column
- [ ] Bottom bar copyright text correct

---

## M7 Acceptance Criteria — Admin for New Pages

### AC-M7-001 — /admin/devotionals
- [ ] Admin can create a devotional (title, scripture, body, published_at)
- [ ] Admin can edit and delete devotionals
- [ ] Published devotionals appear on /devotionals
- [ ] /devotionals fetches from DB (not static)

### AC-M7-002 — /admin/prayer-cards
- [ ] Admin can view all prayer card requests
- [ ] Admin can update status (pending → in-progress → sent)
- [ ] All fields visible including occasion, what they mean, theme, instructions
- [ ] Count shown on admin dashboard

### AC-M7-003 — /admin/donations
- [ ] Admin can view all completed donations
- [ ] Amount, email, note, date visible
- [ ] Count and total shown on admin dashboard

### AC-M7-004 — /admin/devotional-subscribers
- [ ] Admin can view all devotional subscribers
- [ ] First name, email, date visible
- [ ] Count shown on admin dashboard

---

## M8 Acceptance Criteria — Production Readiness

### AC-M8-001 — Security
- [ ] Rate limiting on all API routes
- [ ] WCAG 2.2 AA audit — zero critical/serious violations
- [ ] npm audit — no HIGH/CRITICAL unresolved
- [ ] All Stripe keys switched to live

### AC-M8-002 — Performance
- [ ] LCP < 2.5s, CLS < 0.1, INP < 200ms on mobile
- [ ] Lighthouse score ≥ 80 on mobile

### AC-M8-003 — Launch checklist
- [ ] NEXT_PUBLIC_SITE_URL set to production domain
- [ ] All Supabase migrations applied to production DB
- [ ] Digital download files uploaded to Supabase Storage
- [ ] YouTube + TikTok URLs confirmed
- [ ] Analytics integration active
