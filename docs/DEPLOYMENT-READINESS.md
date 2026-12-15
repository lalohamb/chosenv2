# DEPLOYMENT READINESS
Status: UPDATED — reflects M1–M5 completion
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Current SHA: 92dffdc
Branch: governance/onboarding
Date: 2025-07-15

---

## Current Production Readiness: NOT READY

Core infrastructure (database, auth, email, admin) is now in place. Remaining blockers are owner actions and M7 hardening.

---

## Hard Blockers (Must Resolve Before Any Production Deployment)

| # | Blocker | Gap | Status | Resolution |
|---|---|---|---|---|
| 1 | All forms discard data | GAP-005 | ✅ RESOLVED (M1D) | All 4 forms wired to API routes |
| 2 | Digital products purchasable but not deliverable | GAP-025 | ⚠️ OWNER ACTION | Code complete; bucket + files not yet uploaded |
| 3 | No order confirmation to customer | GAP-006 | ✅ RESOLVED (M1D) | Webhook sends confirmation via Resend |
| 4 | Client-controlled pricing | GAP-010 | ✅ RESOLVED (M1A) | Server-side price lookup enforced |
| 5 | Live API keys in .env.local | GAP-007 | ✅ RESOLVED (M1D) | Keys wired; .gitignore confirmed ✓ |
| 6 | NEXT_PUBLIC_SITE_URL is localhost | GAP-016 | ❌ OPEN | Owner must set production domain in Coolify |

---

## Soft Blockers (Should Resolve Before Launch)

| # | Issue | Gap | Status | Resolution |
|---|---|---|---|---|
| 7 | No rate limiting on /api/checkout | GAP-011 | ✅ RESOLVED (M1A) | Rate limiting implemented |
| 8 | STRIPE_WEBHOOK_SECRET non-null assertion | GAP-003 | ✅ RESOLVED (M1A) | Explicit null guard added |
| 9 | No sitemap or robots.txt | GAP-018 | ✅ RESOLVED (M3A) | app/sitemap.ts + app/robots.ts present |
| 10 | /shop missing from primary nav | GAP-014 | ✅ RESOLVED (M1A) | Added to navItems |
| 11 | No privacy notice page | — | ❌ OPEN | Add /privacy page (M7) |
| 12 | No analytics | GAP-015 | ❌ OPEN | Add analytics integration (M7) |

---

## Environment Variable Checklist

| Variable | Status | Required For |
|---|---|---|
| STRIPE_SECRET_KEY | ⚠️ Test key | Must be live key for production |
| STRIPE_WEBHOOK_SECRET | ⚠️ Placeholder | Must match Stripe dashboard endpoint |
| NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY | ⚠️ Placeholder | Currently unused |
| NEXT_PUBLIC_SITE_URL | ❌ localhost | Must be set to https://definitely-chosen.com in Coolify |
| RESEND_API_KEY | ✅ Live, wired | Sender domain must be verified in Resend dashboard |
| MAILER_API_KEY | ✅ Live, wired | Newsletter subscription |
| GOOGLE_API_KEY | ⚠️ Placeholder | Set when Google Calendar implemented |
| NEXT_PUBLIC_SUPABASE_URL | ✅ Set | okqsdjtwnhdfziktwokc.supabase.co |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | ✅ Set | Browser client |
| SUPABASE_SERVICE_ROLE_KEY | ✅ Set | Server-only admin operations |

---

## Deployment Infrastructure Checklist

| Item | Status | Notes |
|---|---|---|
| Hosting environment | ✅ Coolify | Confirmed; deploys with Node 20+ |
| Production domain | ⚠️ Unconfirmed live | definitely-chosen.com referenced; DNS not verified |
| SSL/HTTPS | ⚠️ Unverified | Required for Stripe and Supabase |
| Stripe webhook endpoint registered | ❌ Not registered | Must point to production /api/webhook |
| Supabase project | ✅ Created | okqsdjtwnhdfziktwokc.supabase.co; 3 migrations applied |
| Supabase Storage bucket | ❌ Not created | Owner must create `digital-downloads` bucket + upload 3 MP3s |
| Resend sender domain | ❌ Not verified | definitely-chosen.com must be verified in Resend dashboard |
| Supabase Auth Site URL | ❌ Not set | Must be set to https://definitely-chosen.com in Supabase dashboard |
| Supabase Auth redirect URL | ❌ Not whitelisted | /api/auth/callback must be whitelisted |
| Database backups | ❌ Not configured | Required before production |
| Deployment rollback procedure | ❌ Not documented | Required before production |
| Error monitoring | ❌ Not configured | Recommended (Sentry or equivalent) |
| Uptime monitoring | ❌ Not configured | Recommended |

---

## Pre-Launch Checklist (M7)

- [ ] All P0 tests passing (see TEST-PLAN.md)
- [ ] Stripe live keys configured and webhook endpoint registered
- [ ] NEXT_PUBLIC_SITE_URL set to https://definitely-chosen.com in Coolify
- [ ] Resend sender domain verified (definitely-chosen.com)
- [ ] Supabase Auth Site URL set to production domain
- [ ] Supabase Auth redirect URL /api/auth/callback whitelisted
- [ ] Supabase Storage bucket `digital-downloads` created
- [ ] 3 MP3 files uploaded: prayer-cd-health.mp3, prayer-cd-finances.mp3, prayer-cd-identity.mp3
- [ ] All .env.local keys confirmed not in git history
- [ ] Supabase production project configured with RLS
- [ ] Database backup procedure confirmed
- [ ] sitemap.xml and robots.txt verified in production
- [ ] All public pages have complete metadata
- [ ] Privacy notice page live
- [ ] Admin account created for owner (magic-link OTP)
- [ ] Owner has tested admin login and all 10 admin views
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
