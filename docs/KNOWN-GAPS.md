# KNOWN GAPS
Status: UPDATED — 2025-07-15
Current SHA: 1b03fec
Branch: main
Last reviewed: 2025-07-15

---

## Register

| Gap ID | Title | Risk | Status | Phase | Notes |
|---|---|---|---|---|---|
| GAP-001 | Event price/isFree inconsistency | MEDIUM | RESOLVED | M5C | — |
| GAP-002 | Checkout metadata silently defaults to {} | LOW | RESOLVED | M5C | — |
| GAP-003 | STRIPE_WEBHOOK_SECRET non-null assertion | MEDIUM | RESOLVED | M1A | — |
| GAP-004 | Cart state is ephemeral (no persistence) | MEDIUM | RESOLVED | M2B | — |
| GAP-005 | All forms discard data — no backend | CRITICAL | RESOLVED | M1D | — |
| GAP-006 | Webhook takes no fulfillment action | CRITICAL | RESOLVED | M1D | — |
| GAP-007 | Live API keys in .env.local unused | HIGH | RESOLVED | M1D | — |
| GAP-008 | stripePriceId defined but never used | LOW | DEFERRED | M8 | — |
| GAP-009 | customerEmail not sent to Stripe checkout | MEDIUM | RESOLVED | M1D | — |
| GAP-010 | No server-side price validation on /api/checkout | CRITICAL | RESOLVED | M1A | — |
| GAP-011 | No rate limiting on /api/checkout | HIGH | RESOLVED | M1A | — |
| GAP-012 | CartItem.customNote defined but no UI | MEDIUM | RESOLVED | M2C | — |
| GAP-013 | Product and event IDs are slugs not UUIDs | LOW | OPEN | M8 | — |
| GAP-014 | /shop absent from primary navigation | LOW | RESOLVED | M1A | — |
| GAP-015 | No analytics integration | LOW | OPEN | M8 | — |
| GAP-016 | NEXT_PUBLIC_SITE_URL is localhost | HIGH | OPEN | M8 | Blocked on production domain |
| GAP-017 | @stripe/stripe-js installed but unused | LOW | RESOLVED | M1A | — |
| GAP-018 | No sitemap.xml or robots.txt | MEDIUM | RESOLVED | M3A | — |
| GAP-019 | No structured data (JSON-LD) | LOW | RESOLVED | M3C | — |
| GAP-020 | No canonical URL meta tags | LOW | RESOLVED | M3C | — |
| GAP-021 | Teaching page is placeholder only | LOW | OPEN | Deferred | Content not available |
| GAP-022 | No admin interface exists | HIGH | RESOLVED | M1C | — |
| GAP-023 | No database — all data is static files | CRITICAL | RESOLVED | M1B | — |
| GAP-024 | RegistrationForm.attendees typed as string | LOW | RESOLVED | M5C | — |
| GAP-025 | No digital download delivery mechanism | CRITICAL | RESOLVED | M1D | Owner must upload files to Supabase Storage |
| GAP-026 | /devotionals uses static data — not DB-driven | MEDIUM | OPEN | M7 | Devotionals table exists; page not yet fetching from it |
| GAP-027 | /donate has no webhook handler or DB record | HIGH | OPEN | M7 | Stripe session created but completion not tracked |
| GAP-028 | prayer_card_requests missing 4 fields in DB | MEDIUM | OPEN | M7 | occasion, whatTheyMeanToYou, messageTheme, specialInstructions collected in form but not stored |
| GAP-029 | New pages missing metadata exports | LOW | OPEN | M7 | /devotionals, /prayer-card, /donate missing title/description/canonical/OG |
| GAP-030 | New pages missing from sitemap.ts | LOW | OPEN | M7 | /devotionals, /donate, /prayer-card not in sitemap |
| GAP-031 | No admin pages for new M6 tables | HIGH | OPEN | M7 | devotionals, devotional_subscribers, prayer_card_requests, donations have no admin UI |
| GAP-032 | YouTube + TikTok footer URLs are placeholders | LOW | OPEN | M8 | Real handles not yet confirmed by owner |
| GAP-033 | Mobile nav missing aria-live announcement | LOW | OPEN | M7 | Accessibility: screen readers not notified on open/close |
| GAP-034 | /donate BACK tab always navigates to / not previous page | LOW | ACCEPTED RISK | M8 | router.back() caused black flash; router.push('/') used instead |
| GAP-035 | /donate slide-out exit animation removed | LOW | ACCEPTED RISK | M8 | Exit animation caused black screen; removed pending proper solution |

---

## New Gap Details

### GAP-026 — /devotionals uses static data
- Discovery: 2025-07-15, M6
- Classification: incomplete implementation
- Observed: app/devotionals/page.tsx — devotionals array is hardcoded in the component
- Resolution: Convert to server component; fetch from `devotionals` table in Supabase
- Phase: M7
- Status: OPEN

### GAP-027 — /donate has no webhook handler or DB record
- Discovery: 2025-07-15, M6
- Classification: missing fulfillment (revenue risk)
- Observed: app/api/donate/route.ts creates Stripe session; app/api/webhook/route.ts has no case for donation sessions; no donations table exists
- Resolution: Add donations table migration; add webhook case to distinguish donation sessions from product orders; send confirmation email via Resend
- Phase: M7
- Status: OPEN

### GAP-028 — prayer_card_requests missing 4 DB columns
- Discovery: 2025-07-15, M6
- Classification: data loss
- Observed: Form collects occasion, whatTheyMeanToYou, messageTheme, specialInstructions; migration 20250715000004 does not include these columns; they are sent in email only
- Resolution: Add migration to add 4 columns to prayer_card_requests; update route.ts insert
- Phase: M7
- Status: OPEN

### GAP-029 — New pages missing metadata
- Discovery: 2025-07-15, M6
- Classification: SEO gap
- Observed: /devotionals, /prayer-card, /donate have no metadata exports (title, description, canonical, openGraph)
- Resolution: Add metadata exports to each page's server component wrapper
- Phase: M7
- Status: OPEN

### GAP-030 — New pages missing from sitemap
- Discovery: 2025-07-15, M6
- Classification: SEO gap
- Observed: app/sitemap.ts does not include /devotionals, /donate, /prayer-card
- Resolution: Add all three to sitemap.ts
- Phase: M7
- Status: OPEN

### GAP-031 — No admin pages for new M6 tables
- Discovery: 2025-07-15, M6
- Classification: operator workflow gap
- Observed: devotionals, devotional_subscribers, prayer_card_requests tables exist with no admin UI; operator cannot view or manage submissions
- Resolution: Build admin pages at /admin/devotionals, /admin/devotional-subscribers, /admin/prayer-cards; add to admin nav and dashboard counts
- Phase: M7
- Status: OPEN

### GAP-032 — YouTube + TikTok footer URLs are placeholders
- Discovery: 2025-07-15, M6
- Classification: incorrect content
- Observed: SiteFooter.tsx — YouTube href is https://www.youtube.com/@definitelychosen, TikTok href is https://www.tiktok.com/@definitelychosen — not verified as real handles
- Resolution: Owner to confirm real handles; update SiteFooter.tsx
- Phase: M8
- Status: OPEN — owner action required

### GAP-033 — Mobile nav missing aria-live announcement
- Discovery: 2025-07-15, M6
- Classification: accessibility gap
- Observed: MobileNavigation.tsx — open/close state change not announced to screen readers
- Resolution: Add aria-live="polite" region that announces "Navigation open" / "Navigation closed"
- Phase: M7
- Status: OPEN
