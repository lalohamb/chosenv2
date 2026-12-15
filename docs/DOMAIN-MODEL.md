# DOMAIN MODEL
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Evidence paths: data/products.ts, data/events.ts, data/testimonials.ts, data/navigation.ts, components/shop/ShopClient.tsx, app/api/checkout/route.ts

---

## Entity Relationship

```
Product (static file)
  └──< CartItem (ephemeral browser state)
         └──> StripeCheckoutSession (Stripe-owned)
                └──> StripePaymentIntent (Stripe-owned)

MinistryEvent (static file)
  └──< RegistrationForm (ephemeral — discarded on submit)

Testimonial (static file)
NavItem (static file)
```

No database. No persistent application-owned entities beyond static data files.

---

## Product

Defined in: data/products.ts
Interface: `Product`

| Field | Type | Mutable | Immutable | Notes |
|---|---|---|---|---|
| id | string slug (e.g. "chosen-tshirt") | — | ✓ deploy-time | App-owned. NOT a UUID. ❌ GAP-013 |
| name | string | — | ✓ deploy-time | |
| line | string | — | ✓ deploy-time | Chosen / Chosen Woman / Chosen Disciples / Books / Prayer CD Series |
| price | number (USD) | — | ✓ deploy-time | No runtime mutability |
| description | string | — | ✓ deploy-time | |
| category | "apparel"\|"spiritual"\|"book"\|"digital" | — | ✓ deploy-time | |
| customizable | boolean | — | ✓ deploy-time | 8 of 14 products are customizable |
| stripePriceId | string | — | ✓ deploy-time | ❌ GAP-008 — defined but never used in any code path |
| image | string (optional) | — | ✓ deploy-time | Optional; no product currently has a value |

Internal ID type: string slug
Owned by: Application (static file)
External mappings: stripePriceId field exists but is unused. Stripe product/price objects are created dynamically at checkout via price_data, not by referencing this ID.

❌ GAP-013: Primary key is a human-readable slug, not a UUID.
❌ GAP-008: stripePriceId values appear to be placeholder strings, not real Stripe Price IDs.
❌ GAP: image field is optional and empty on all 14 products. Product cards render emoji icons.

---

## CartItem (ephemeral)

Defined in: components/shop/ShopClient.tsx
Interface: `CartItem extends Product`

| Field | Type | Notes |
|---|---|---|
| ...Product fields | inherited | |
| quantity | number | Min 1 enforced by updateQty |
| customNote | string (optional) | ❌ GAP-012 — defined but no UI exists to collect it |

Owned by: Browser (React useState)
Persistence: None — destroyed on page refresh
External mappings: Serialized to POST /api/checkout as {name, description, price, quantity} — id and stripePriceId NOT sent to Stripe.

❌ GAP-012: customNote defined in interface but no UI. 8 of 14 products are customizable with no capture mechanism.
❌ GAP-004: Cart destroyed on page refresh.

---

## MinistryEvent

Defined in: data/events.ts
Interface: `MinistryEvent`

| Field | Type | Mutable | Immutable | Notes |
|---|---|---|---|---|
| id | string slug | — | ✓ deploy-time | App-owned. NOT a UUID. ❌ GAP-013 |
| title | string | — | ✓ deploy-time | |
| subtitle | string (optional) | — | ✓ deploy-time | |
| date | string (ISO date) | — | ✓ deploy-time | |
| time | string | — | ✓ deploy-time | |
| location | string | — | ✓ deploy-time | |
| address | string | — | ✓ deploy-time | |
| description | string | — | ✓ deploy-time | |
| isFree | boolean | — | ✓ deploy-time | |
| price | number (optional) | — | ✓ deploy-time | ❌ GAP-001: q1-2026 has isFree:false, price:0 |
| capacity | number | — | ✓ deploy-time | |
| stripePriceId | string (optional) | — | ✓ deploy-time | Defined but unused |

Internal ID type: string slug
Owned by: Application (static file)
External mappings: stripePriceId defined but no event payment flow implemented.

❌ GAP: Event registration collects attendee data but discards it. No confirmation email, no capacity enforcement, no registration record.

---

## RegistrationForm (ephemeral)

Defined in: app/events/page.tsx
Interface: `RegistrationForm`

Fields: firstName, lastName, email, phone, attendees (string "1"–"5"), dietaryNeeds, prayerRequest
Owned by: Browser (React useState in RegistrationModal)
Persistence: None

❌ GAP-024: attendees is typed as string (select value), not number.

---

## CardForm (ephemeral)

Defined in: app/ministry/page.tsx
Interface: `CardForm`

Fields: yourName, yourEmail, recipientName, occasion, relationship, whatTheyMeanToYou, messageTheme, specialInstructions
Owned by: Browser (React useState)
Persistence: None

---

## Testimonial

Defined in: data/testimonials.ts
Interface: `Testimonial`

| Field | Type | Notes |
|---|---|---|
| id | string slug ("t1"–"t6") | App-owned. NOT a UUID. |
| name | string | Anonymized (e.g. "Sister M.W.") |
| product | string (optional) | Product name reference — not a foreign key |
| quote | string | |

Owned by: Application (static file)
No admin interface for testimonial management exists.

---

## NavItem

Defined in: data/navigation.ts
Interface: `NavItem`

Fields: label (string), href (string)
Owned by: Application (static file)

❌ GAP-014: /shop is in SiteFooter.tsx nav but NOT in navItems. Navigation is inconsistent between header and footer.
