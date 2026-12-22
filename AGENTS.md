# Agents

docs.xenobox.dev is English only (owner 2026-12-21: "no Korean, English only"; replaces the earlier Korean-only and English-plus-Korean rules). Every page is an `.mdx` file at the path it is served from (`runner-setup.mdx` is `/runner-setup`). `navigation` in `docs.json` has one set of tabs, and old `/ko/...` addresses redirect to the English page at the same path. Do not add translated pages, a `ko/` folder or `navigation.languages`.

Style: short, plain sentences. Commands, code, flags, paths and product names stay exactly as written.

The legal pages under `about/` are complete in English. They do not point to another language version.

`start.mdx` is the runbook coding agents read. It is written from XenoBox's own product facts only; never copy wording or structure from another product's documentation.

Words that must not appear on any page: the removed Mac sandbox or any code name it had, wallet, prepaid, top up (say "credit you add"), KRW, PortOne, Toss, PayPal, docs assistant. Keep "sticky disk" and "free credit".

Facts the pages must match (owner confirmed 2026-12-22):
- URLs and contact: main site https://xenobox.dev, console https://console.xenobox.dev/ (do not use old /usage links), docs https://docs.xenobox.dev, status https://status.xenobox.dev, contact help@xenobox.dev, install link https://github.com/apps/xenobox-dev/installations/new.
- Billing is per GitHub organization in USD through Polar, which is the Merchant of Record. Pay-as-you-go is $0.03 a minute charged by the second (shown as US$0.03 / 60 sec on Polar checkout), no base fee, no concurrency limit, invoiced monthly on the 1st at 00:00 UTC. Invoices, usage and card changes are in the Polar customer portal.
- A card on file registered with Polar in the console at https://console.xenobox.dev/ ($0 verification, no immediate charge) or added credit is required before jobs run. Card on file unlocks a one-time $10 free credit for a GitHub account's first organization, valid for the first 30 days after it is received, no carryover and no renewal. During the credit, Mac builds are charged in whole started minutes at $0.03, one job at a time, and the credit also covers sticky disk above 10GB.
- Pay-as-you-go is OFF by default, so the card is not charged for usage until an owner or admin turns it on. It can be turned on and off at any time; turning it on needs a registered card and lifts the one-job limit. Credit is used first (free credit, then added credit), then the card. Turning it on or adding credit does not end the free credit: what is left stays until its 30 days end. Jobs that started while it was on are billed in full.
- Credit an owner or admin adds in the console never expires, is charged by the second, and lifts the one-job limit. Adding credit does not turn pay-as-you-go on or off. Not refundable once any of it is used; a wholly unused amount is refunded by emailing help@xenobox.dev. The balance never goes below $0.
- Organizations only. A personal account creates a free GitHub organization and transfers the repository there before installing the app.
- An organization whose credit runs out with pay-as-you-go off keeps the organization and the GitHub app, but new jobs stop, and 24 hours later its Actions cache and sticky disks are deleted unless it adds credit or turns on pay-as-you-go. A job on the free credit is stopped when the credit runs out; a job on added credit finishes and the part past $0 is not charged.
- After a failed payment, new jobs still start for 3 days.
- Sticky disk: 10GB free per organization, above that $0.50 per GB-month prorated. A disk is deleted 7 days after a job last used it, and each use starts the 7 days again. A missed payment never deletes a disk or cache entry sooner.
- Actions cache: 25GB free per organization; entries unused for 7 days are deleted. It is not billed.
- The sticky disk save of about 15 seconds after a job is not billed. Jobs that fail because of XenoBox are charged $0 automatically.
- Hardware is Apple M4 (10 vCPU, 14-22GB RAM) or Apple M5 Pro (7 vCPU, 11GB RAM), assigned automatically to `runs-on: xenobox-macos-latest`; the rate is the same. That is the only label the pages name; do not list older ones. Do not publish internal infrastructure (servers, offices, queue positions).
- CLI install commands: macOS/Linux `curl -fsSL https://xenobox.dev/install.sh | sh`; Windows `irm https://xenobox.dev/install.ps1 | iex`.
- XenoBox sells GitHub Actions macOS runners only (owner 2026-12-23). The CLI is a thin companion to them: sign in, move workflows, jobs and logs, usage and status. Name only commands that the published CLI has: install it with the line above and read `xenobox --help` first. 0.2.18 has no `init`, `migrate` or `whoami`, so no page names them until a release has them.
- A job without a working card or credit is refused: its run is cancelled and a failed check named **XenoBox** says why. It does not start by itself later; the user re-runs it.
- XenoBox does not store Apple keys, certificates or profiles. Customers sign in their own workflow with their own GitHub secrets.
- Do not document removed features: the remote Mac sandbox and its commands (`run`, `build`, `test`, `exec`, `sync`, `ssh`, `ui`, `web`, `screenshot`, `testflight`), remote simulator control, spending limits or `xenobox billing spend-limit`, the console Apple tab and `command: ship`, XenoBox Artifact product features, or direct personal-account support.

Check before pushing: `npx mint validate` and `npx mint broken-links`.
