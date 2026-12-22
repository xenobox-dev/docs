# Agents

docs.xenobox.dev is English only (owner 2026-12-21: "no Korean, English only"; replaces the earlier Korean-only and English-plus-Korean rules). Every page is an `.mdx` file at the path it is served from (`runner-setup.mdx` is `/runner-setup`). `navigation` in `docs.json` has one set of tabs, and old `/ko/...` addresses redirect to the English page at the same path. Do not add translated pages, a `ko/` folder or `navigation.languages`.

Style: short, plain sentences. Commands, code, flags, paths and product names stay exactly as written.

The legal pages under `about/` are complete in English. They do not point to another language version.

`start.mdx` is the runbook coding agents read. It is written from XenoBox's own product facts only; never copy wording or structure from another product's documentation.

Words that must not appear on any page: Testbox (the product is Sandbox, `xenobox sandbox`), wallet, prepaid, top up, KRW, PortOne, Toss, PayPal, docs assistant. Keep "sticky disk" and "free credit".

Facts the pages must match (owner confirmed 2026-12-22):
- URLs and contact: main site https://xenobox.dev, console https://console.xenobox.dev/ (do not use old /usage links), docs https://docs.xenobox.dev, status https://status.xenobox.dev, contact help@xenobox.dev, install link https://github.com/apps/xenobox-dev/installations/new.
- Billing is per GitHub organization in USD through Polar, which is the Merchant of Record. Pay-as-you-go is $0.03 a minute charged by the second (shown as US$0.03 / 60 sec on Polar checkout), no base fee, no concurrency limit, invoiced monthly on the 1st at 00:00 UTC. Invoices, usage and card changes are in the Polar customer portal.
- A card on file registered with Polar in the console at https://console.xenobox.dev/ ($0 verification, no immediate charge) is required before jobs run. Card on file unlocks a one-time $10 free credit for a GitHub account's first organization, valid for the first 30 days after it is received, no carryover and no renewal. During the credit, Mac builds are charged in whole started minutes at $0.03, one job at a time, and the credit also covers sticky disk above 10GB.
- Pay-as-you-go is OFF by default, so $0.00 is charged even with a card on file until an owner or admin switches. When the credit is used up or expires without a switch, jobs pause and $0.00 is charged. Switching is done by an owner or admin, is irreversible, and forfeits remaining free credit.
- Organizations only. A personal account creates a free GitHub organization and transfers the repository there before installing the app.
- An organization whose credit ends without a switch keeps the organization and the GitHub app, but 24 hours later only its Actions cache and sticky disk are deleted.
- Sticky disk: 10GB free per organization, above that $0.50 per GB-month prorated. A disk is deleted 7 days after a job last used it, and each use starts the 7 days again. A missed payment never deletes a disk or cache entry sooner. Credit at $0 with pay-as-you-go off, or a free credit that ended without a switch, deletes both 24 hours later unless the organization adds credit or turns on pay-as-you-go. With pay-as-you-go off, usage past $0 is never charged, not even from credit added later (owner 2026-12-22).
- Actions cache: 25GB free per organization; entries unused for 7 days are deleted. It is not billed.
- The sticky disk save of about 15 seconds after a job is not billed. Jobs that fail because of XenoBox are charged $0 automatically.
- Hardware is Apple M4 (10 vCPU, 14-22GB RAM) or Apple M5 Pro (7 vCPU, 11GB RAM), assigned automatically to `runs-on: xenobox-macos-latest`; the rate is the same. Do not publish internal infrastructure (servers, offices, queue positions).
- CLI install commands: macOS/Linux `curl -fsSL https://xenobox.dev/install.sh | sh`; Windows `irm https://xenobox.dev/install.ps1 | iex`.
- Do not document removed features: spending limits or `xenobox billing spend-limit`, XenoBox Artifact product features, or direct personal-account support.

Check before pushing: `npx mint validate` and `npx mint broken-links`.
