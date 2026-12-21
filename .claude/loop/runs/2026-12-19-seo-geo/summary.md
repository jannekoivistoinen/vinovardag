# User test 2026-12-19: SEO/GEO pass

Size: normal (home page h1 and intro, two new FAQ items, alt texts, metadata, structured data). Preview = this branch built locally; "production" = main built locally (the cloud container can't reach www.vinovardag.com). Captures: every EN and SV page on a phone, captured one by one because the phone menu hides the nav links from capture.mjs.

**Verdict: PASS.** No tester fails a task the change was meant to help, and nothing that passed on production fails on the preview. Daniel's "team of 8" task moved from fail to pass (new guest-count FAQ).

| Tester | Task | Preview | Production | Ended at |
|---|---|---|---|---|
| Emily (UK traveller, phone) | What a tasting is, how long, where | pass | pass | Home first screen now says what/where; duration on /en/services |
| Emily | Inquiry for two in February | pass | pass | /en/contact form |
| Lars (tour operator, desktop) | Duration, group size, what's included | fail | fail | /en/services: no "included" list |
| Lars | Partner/package contact | fail | fail | /en/contact: no partner route or named contact |
| Karin (Swedish local, phone) | Kräftskiva and group size | pass | pass | /sv/tjanster dining card (2–6) |
| Karin | Send inquiry | pass | pass | /sv/kontakt#inquiry-form |
| Daniel (company event, desktop) | Team of 8, customisation | pass | fail | /en/services + new FAQ |
| Daniel | Request an offer | pass | pass | /en/contact form |
| Priya (no alcohol, vegetarian, phone) | Alcohol-free and vegetarian | pass | pass | /en/services cards |
| Priya | Where to mention it, reach form | pass | pass | /en/contact message hint |

What worked: the new home intro answers what, who and where on the first phone screen (Emily: production's first screen was generic). The duration/guest FAQ gives a direct answer for group bookers.

What blocked: Lars (tour operators) on both versions. The site lists no inclusions per experience and has no partner or trade contact. That is a copy gap for Hanna, not something the SEO pass can invent.

**The one fix that helps most:** a short "What's included" line per experience on the services page, written by Hanna (copy owner).

Other notes for the copy owner: the home cards name "Outdoor culinary experiences" and "Customised culinary journeys", but the services page has no matching entries; larger parties than 6–8 are not addressed; no prices.

## Update 2026-12-21
Janne asked for technical SEO/GEO only, with no changes to the site's visible content. Reverted: the home h1 and intro and the two new FAQ items (EN + SV). Kept: alt texts, metadata title, structured data, hidden h2s for heading order. The test results above for the home intro and the guest-count FAQ therefore no longer apply. The remaining changes are trivial in user-test terms (alt text, metadata), so no new test is needed.
