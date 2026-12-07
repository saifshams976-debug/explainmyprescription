# Roadmap — KnowDose AI Consultation

- [x] Server functions `consultationTurn` / `consultationReport` (auth-gated, input caps, emergency detection)
- [x] DB table `consultation_reports` (save/delete reports, RLS per user)
- [x] `/consultation` route: consent → chat thread → report view → saved reports
- [x] Nav links (header dropdown + homepage card)
- [x] i18n keys (en; other languages fall back)
- [x] Verified in preview: chat flow, quick replies, report, save/delete, emergency 999 banner

## Guest access
- [x] Resume Lovable Cloud with the user's permission.
- [ ] Add temporary guest sessions and protected guest AI access without creating accounts.
- [ ] Add guest option to sign-in, homepage, DoseAI and comparison; keep account saves private.
- [ ] Verify guest prescription, chat/report and comparison flows, security checks, and mobile layout.
- [ ] Deliver a complete, reusable website-creation prompt covering the whole product.

## Pharmacy business platform
- [ ] Inspect database, accounts, AI completion flow and payment infrastructure; explain integration and conflicts.
- [ ] Add configurable pharmacy plans, secure pharmacy/staff access and owner-only administration.
- [ ] Track completed consultations once, keep an auditable usage ledger, and aggregate patient engagement privately.
- [ ] Build pharmacy overview, analytics, billing/settings and administrator overview, pharmacies/pricing/revenue.
- [ ] Prepare Stripe subscriptions, invoices, metered usage and verified webhooks in test only (await payment setup approval).
- [ ] Prepare disabled KnowDose Plus membership without restricting existing patient features.
- [ ] Add installable mobile support without caching medical or authentication data.
- [ ] Test pricing/access/completion rules and verify real dashboard flows without production mock data.
