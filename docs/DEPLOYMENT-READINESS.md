# DEPLOYMENT READINESS
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Date: 2025-07-15

---

## Current Production Readiness: NOT READY

The application has a polished UI and a working Stripe Checkout integration, but it is not safe to operate in production in its current state.

---

## Hard Blockers (Must Resolve Before Any Production Deployment)

| # | Blocker | Gap | Resolution |
|---|---|---|---|
| 1 | All forms discard data | GAP-005 | Wire all forms to backend API routes |
| 2 | Digital products purchasable but not deliverable | GAP-025 | Implement digital download delivery |
| 3 | No order confirmation to customer | GAP-006 | Wire webhook to send email via Resend |
| 4 | Client-controlled pricing | GAP-010 | Server-side price validation |
| 5 | Live API keys in .env.local | GAP-007 | .gitignore confirmed ✓; rotate keys |
| 6 | NEXT_PUBLIC_SITE_URL is localhost | GAP-016 | Set to production domain |

---

## Soft Blockers (Should Resolve Before Launch)

| # | Issue | Gap | Resolution |
|---|---|---|---|
| 7 | No rate limiting on /api/checkout | GAP-011 | Add rate limiting middleware |
| 8 | STRIPE_WEBHOOK_SECRET non-null assertion | GAP-003 | Add explicit null guard |
| 9 | No sitemap or robots.txt | GAP-018 | Add app/sitemap.ts and app/robots.ts |
| 10 | /shop missing from primary nav | GAP-014 | Add to navItems |
| 11 | No privacy notice page | — | Add /privacy page |
| 12 | No analytics | GAP-015 | Add analytics integration |

---

## Environment Variable Checklist

| Variable | Status | Required For |
|---|---|---|
| STRIPE_SECRET_KEY | Placeholder (test) | Checkout — must be live key for production |
| STRIPE_WEBHOOK_SECRET | Placeholder | Webhook — must match Stripe dashboard endpoint |
| NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY | Placeholder | Currently unused |
| NEXT_PUBLIC_SITE_URL | localhost | Must be production domain |
| RESEND_API_KEY | Appears live | Must be wired before deployment |
| MAILER_API_KEY | Appears live | Must be wired before deployment |
| GOOGLE_API_KEY | Placeholder | Set when Google Calendar implemented |
| NEXT_PUBLIC_SUPABASE_URL | Not set | Required for M1 |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Not set | Required for M1 |
| SUPABASE_SERVICE_ROLE_KEY | Not set | Required for M1 (server-only) |

---

## Deployment Infrastructure Checklist

| Item | Status | Notes |
|---|---|---|
| Hosting environment | ⚠️ UNVERIFIED | Likely Vercel — confirm (BD-020) |
| Production domain | ⚠️ UNVERIFIED | definitely-chosen.com referenced in 100.md |
| SSL/HTTPS | ⚠️ UNVERIFIED | Required for Stripe and Supabase |
| Stripe webhook endpoint registered | ⚠️ UNVERIFIED | Must point to production URL |
| Supabase project | Not created | Required for M1 |
| Database backups | Not configured | Required before production |
| Deployment rollback procedure | Not documented | Required before production |
| Error monitoring | Not configured | Recommended (Sentry or equivalent) |
| Uptime monitoring | Not configured | Recommended |

---

## Pre-Launch Checklist (M7)

- [ ] All M1 hard blockers resolved and tested
- [ ] All P0 tests passing (see TEST-PLAN.md)
- [ ] Stripe live keys configured and webhook endpoint registered
- [ ] NEXT_PUBLIC_SITE_URL set to production domain
- [ ] All .env.local keys confirmed not in git history
- [ ] Supabase production project configured with RLS
- [ ] Database backup procedure confirmed
- [ ] sitemap.xml and robots.txt present
- [ ] All public pages have complete metadata
- [ ] Privacy notice page live
- [ ] Admin account created for owner
- [ ] Owner has tested admin login and basic operations
- [ ] Deployment rollback procedure documented and tested
- [ ] Error monitoring configured
- [ ] DNS configured for production domain

---

## Post-Launch Monitoring

- Monitor Stripe dashboard for failed payments and webhook delivery failures
- Monitor Resend dashboard for email delivery failures
- Monitor Supabase dashboard for database errors and storage usage
- Review audit_logs weekly for unexpected admin activity
- Review contact_messages and speaking_inquiries daily
