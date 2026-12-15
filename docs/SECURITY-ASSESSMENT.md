# SECURITY ASSESSMENT
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Date: 2025-07-15
Evidence paths: app/api/checkout/route.ts, app/api/webhook/route.ts, .env.local, package.json

---

## Summary

The application has a correct foundation for Stripe secret handling (server-side only) and webhook signature verification. All other security requirements are unimplemented. The most urgent issue is the presence of what appear to be live API credentials in .env.local with no usage. The .gitignore covers .env.local (.env* pattern) — confirmed ✓ — but the keys should be rotated.

---

## Findings by Severity

### CRITICAL

**SEC-001 — Live API credentials in .env.local (GAP-007)**
File: .env.local
Finding: RESEND_API_KEY and MAILER_API_KEY (MailerLite JWT, ~1,400 chars, exp ~2099) appear to be live credentials. Neither is used in any source file.
.gitignore status: CONFIRMED — .env* pattern covers .env.local ✓
Risk: Keys are live and unused. Rotate regardless of gitignore status.
Required action: Rotate both keys. Wire or remove.

**SEC-002 — Client-controlled pricing (GAP-010)**
File: app/api/checkout/route.ts L27, components/shop/ShopClient.tsx
Finding: Item prices are sent from the browser in the POST body. The server uses Math.round(item.price * 100) without validating against any server-side source.
Risk: CRITICAL — a malicious actor can set price:0.01 for any product.
Required action: Look up prices server-side by product ID from data/products.ts or database. Never accept client-supplied prices.

---

### HIGH

**SEC-003 — No authentication or authorization**
Finding: No auth library, no user sessions, no admin routes, no role enforcement.
Risk: When admin routes are added, they must be protected from day one.
Required action: Implement Supabase Auth before any admin routes are created (M1).

**SEC-004 — No input validation on /api/checkout**
File: app/api/checkout/route.ts
Finding: The items array from the request body is used directly with no schema validation.
Required action: Add Zod schema validation on all API route inputs (M1).

---

### MEDIUM

**SEC-005 — STRIPE_WEBHOOK_SECRET non-null assertion (GAP-003)**
File: app/api/webhook/route.ts L23
Finding: process.env.STRIPE_WEBHOOK_SECRET! — if absent, constructEvent throws with potentially exposing error. Inconsistent with the getStripe() guard pattern in checkout route.
Required action: Add explicit null check matching the getStripe() pattern.

**SEC-006 — No rate limiting on /api/checkout (GAP-011)**
File: app/api/checkout/route.ts
Finding: No rate limiting. Endpoint is publicly accessible.
Required action: Add rate limiting via Vercel Edge middleware or upstash/ratelimit (M1).

**SEC-007 — No CSRF protection on /api/checkout**
File: app/api/checkout/route.ts
Finding: No CSRF token or origin check. Risk is partially mitigated by JSON body requirement (browsers will not send cross-origin without CORS preflight), but should be explicitly documented.
Required action: Add origin validation or document the mitigation (M1).

**SEC-008 — NEXT_PUBLIC_SITE_URL points to localhost (GAP-016)**
File: .env.local
Finding: NEXT_PUBLIC_SITE_URL=http://localhost:3000. If deployed without updating, Stripe success/cancel URLs will redirect to localhost.
Required action: Set to production domain before deployment (M1).

**SEC-009 — Duplicate/redundant Stripe env var**
File: .env.local
Finding: Both STRIPE_SECRET_KEY (test placeholder) and STRIPE_API_KEY (placeholder) are present. Code uses STRIPE_SECRET_KEY only.
Required action: Remove STRIPE_API_KEY from .env.local.

---

### LOW

**SEC-010 — No audit logging**
Finding: No audit_logs table, no logging of admin actions.
Required action: Implement audit_logs in M2 database schema.

**SEC-011 — No privacy notice page**
Finding: No /privacy or /terms page exists.
Required action: Add privacy notice before collecting any personal data (M1).

**SEC-012 — @stripe/stripe-js installed but unused (GAP-017)**
Finding: Client-side Stripe library in package.json with no usage. Adds bundle weight.
Required action: Remove if not needed, or document intended use.

**SEC-013 — alert() used for checkout errors**
File: components/shop/ShopClient.tsx L213
Finding: alert("Checkout error: " + ...) — exposes raw error messages to users.
Required action: Replace with proper error UI component (M1).

---

## OWASP Top 10 Assessment

| Risk | Status | Notes |
|---|---|---|
| A01 Broken Access Control | HIGH RISK | No auth, no admin protection |
| A02 Cryptographic Failures | LOW RISK | No raw card data; Stripe handles payment |
| A03 Injection | MEDIUM RISK | No DB yet; XSS risk in form data if not sanitized when DB added |
| A04 Insecure Design | CRITICAL RISK | Client-controlled pricing (SEC-002) |
| A05 Security Misconfiguration | HIGH RISK | Live keys in .env.local (SEC-001) |
| A06 Vulnerable Components | ⚠️ UNVERIFIED | No dependency audit performed |
| A07 Auth Failures | HIGH RISK | No auth system |
| A08 Software Integrity | LOW RISK | No CI/CD pipeline to assess |
| A09 Logging Failures | MEDIUM RISK | console.log only; no structured logging |
| A10 SSRF | LOW RISK | No user-controlled URL fetching |

---

## Privacy Assessment

| Concern | Status |
|---|---|
| Payment card data | SAFE — Stripe handles; app never sees raw card data |
| Customer email | RISK — not stored; lost if webhook fails |
| Form data (contact, events, cards) | RISK — currently discarded; retention policy needed once stored |
| Prayer requests | HIGH RISK — sensitive; must be confidential by default; RLS required |
| Admin credentials | RISK — no admin system yet; must use Supabase Auth when built |
| .env.local credentials | HIGH RISK — SEC-001 (gitignore confirmed ✓; rotation still required) |
| NEXT_PUBLIC_ exposure | SAFE — no secrets in NEXT_PUBLIC_ variables |

---

## Recommended Actions (Priority Order)

1. Rotate RESEND_API_KEY and MAILER_API_KEY (SEC-001) — M1
2. Add server-side price validation to /api/checkout (SEC-002) — M1
3. Add Zod validation to /api/checkout (SEC-004) — M1
4. Fix STRIPE_WEBHOOK_SECRET null guard (SEC-005) — M1
5. Add rate limiting to /api/checkout (SEC-006) — M1
6. Implement Supabase Auth before any admin routes (SEC-003) — M1
7. Add privacy notice page (SEC-011) — M1
8. Remove STRIPE_API_KEY duplicate (SEC-009) — M1
9. Replace alert() with proper error UI (SEC-013) — M1
10. Add audit logging in database schema (SEC-010) — M2
