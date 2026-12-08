# Roadmap — KnowDose AI Consultation

## Current app delivery
- [ ] Resume Lovable Cloud with the user's new permission and verify readiness.
- [ ] Build usable pharmacy and owner screens into the existing app, with an interactive cost estimator and honest unavailable states.
- [ ] Connect real commercial records when the hosted database is reachable; keep live payments disabled.
- [ ] Check desktop/mobile navigation and cost estimation.

- [x] Server functions `consultationTurn` / `consultationReport` (auth-gated, input caps, emergency detection)
- [x] DB table `consultation_reports` (save/delete reports, RLS per user)
- [x] `/consultation` route: consent → chat thread → report view → saved reports
- [x] Nav links (header dropdown + homepage card)
- [x] i18n keys (en; other languages fall back)
- [x] Verified in preview: chat flow, quick replies, report, save/delete, emergency 999 banner

## Guest access
- [x] Resume Lovable Cloud with the user's permission.
- [x] Add temporary guest sessions and protected guest AI access without creating accounts.
- [x] Add guest option to sign-in, homepage, DoseAI and comparison; keep account saves private.
- [ ] Verify guest prescription, chat/report and comparison flows: blocked by unreachable hosted database; guest button returns a safe unavailable message. Desktop/mobile layout checked.
- [x] Deliver a complete, reusable website-creation prompt covering the whole product.

## Pharmacy business platform
- [x] Inspect existing code, generated database structure, accounts and AI flow; explain integration and conflicts. Live database queries fail, so schema/account existence remains unverified.
- [ ] Add configurable pharmacy plans, secure pharmacy/staff access and owner-only administration.
  - Owner account supplied; verify it exists before granting access (blocked by unavailable database connection).
- [ ] Track completed consultations once, keep an auditable usage ledger, and aggregate patient engagement privately (blocked by unavailable database connection).
- [ ] Build pharmacy overview, analytics, billing/settings and administrator overview, pharmacies/pricing/revenue (blocked by verified schema/access foundation).
- [ ] Connect an approved UK provider for subscriptions, invoices, usage and verified webhooks in test only.
  - Test setup approved; user now requests a UK-accessible alternative to Stripe. Research provider eligibility and connection requirements; real payments remain disabled.
  - Pharmacy invitation links confirmed for consultation attribution.
- [x] Prepare disabled KnowDose Plus pricing and flags without restricting existing patient features.
- [x] Add manifest-only installation support using existing branding, with no medical/authentication caching; manifest/icons and desktop/mobile layout verified. Device installation remains unverified.
- [x] Add and run 17 tests for initial pricing, estimates, unique completion/active-user calculations, pharmacy attribution and disabled billing/guest account-save rules.
- [ ] Verify real pharmacy/administrator flows (blocked by database availability and owner role assignment).
- [ ] Persist configurable pricing and allowances (initial calculation module tested; live database integration blocked).
