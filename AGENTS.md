# Agents

docs.xenobox.dev is English only (owner 2026-12-21: "no Korean, English only"; replaces the earlier Korean-only and English-plus-Korean rules). Every page is an `.mdx` file at the path it is served from (`runner-setup.mdx` is `/runner-setup`). `navigation` in `docs.json` has one set of tabs, and old `/ko/...` addresses redirect to the English page at the same path. Do not add translated pages, a `ko/` folder or `navigation.languages`.

Style: short, plain sentences. Commands, code, flags, paths and product names stay exactly as written.

The legal pages under `about/` are complete in English. They do not point to another language version.

`start.mdx` is the runbook coding agents read. It is written from XenoBox's own product facts only; never copy wording or structure from another product's documentation.

Words that must not appear on any page: the removed Mac sandbox or any code name it had, wallet, Polar, Creem, free credit, free trial, postpaid, pay-as-you-go, card on file, KRW, PortOne, Toss, PayPal, docs assistant. Do not describe XenoBox by likeness to another company ("like X"). Say "credit", "add credit" and "auto top-up". Keep "sticky disk".

Facts the pages must match (owner confirmed 2026-12-23, Dodo Payments prepaid billing). `reference/pricing.mdx` is the one page that explains billing in full; other pages state the rate and link to it:
- URLs and contact: main site https://xenobox.dev, console https://console.xenobox.dev/ (do not use old /usage links), docs https://docs.xenobox.dev, status https://status.xenobox.dev, contact support@xenobox.dev (the support page and the legal pages also list help@xenobox.dev, which reaches the same inbox), install link https://github.com/apps/xenobox-dev/installations/new.
- Billing is per GitHub organization in USD, prepaid, through Dodo Payments Inc., which is the Merchant of Record. Mac time is $0.03 a minute charged by the second ($0.0005 a second) from credit. No monthly base fee, no month-end bill, no concurrency limit. Invoices and receipts come from Dodo Payments and are in the Dodo Payments customer portal, opened from the console. Dodo Payments shows the saved-card agreement as an on-demand subscription with a $0 monthly fee, so do not write "no subscription".
- There is no free credit and no trial. An organization adds credit before jobs run: a one-time payment of $20 or more, plus any tax. The console has no amount field: the customer enters any amount on the Dodo Payments checkout, which may limit how large one payment can be. Do not state a maximum for it. A one-time payment does not save the card.
- Auto top-up is optional and OFF by default. An owner or admin sets the credit level that triggers it, the amount ($20 to $1,000 plus any tax, and more than the level) and an optional monthly limit (at least the amount) that counts all credit added that month (UTC). While it is off, the same level only sends a low-credit alert and nothing is charged automatically. If no card is saved, turning it on opens the Dodo Payments checkout to save one for $0; auto top-up turns on when the card is saved and stays off if the customer leaves.
- Credit never expires. Not refundable once any of it is used; a wholly unused amount is refunded by emailing support@xenobox.dev. Mac time already used is not refunded except for our billing errors. Auto top-up can be changed or turned off in the console, or canceled in the Dodo Payments customer portal, at any time. A refund or a lost dispute removes the credit that payment added. The balance never goes below $0 and nothing is billed afterwards.
- Organizations only. A personal account creates a free GitHub organization and transfers the repository there before installing the app.
- At $0, running jobs stop immediately and new jobs do not start, unless auto top-up adds credit. The organization and the GitHub app stay. Sticky disks and Actions cache are kept free of charge for 24 hours, then deleted unless it adds credit within that time.
- Sticky disk: 10GB free per organization, above that $0.50 per GB-month prorated. A disk is deleted 7 days after a job last used it, and each use starts the 7 days again. The overage is paid from credit and is not charged past $0.
- Actions cache: 25GB free per organization; entries unused for 7 days are deleted. It is not billed.
- The sticky disk save of about 15 seconds after a job is not billed. Jobs that fail because of XenoBox are charged $0 automatically.
- Hardware is Apple M4 (10 vCPU, 14-22GB RAM) or Apple M5 Pro (7 vCPU, 11GB RAM), assigned automatically to `runs-on: xenobox-macos-latest`; the rate is the same. That is the only label the pages name; do not list older ones. Do not publish internal infrastructure (servers, offices, queue positions, how many or what share of each Mac, plans for new Macs, how a Mac is chosen).
- CLI install commands: macOS/Linux `curl -fsSL https://xenobox.dev/install.sh | sh`; Windows `irm https://xenobox.dev/install.ps1 | iex`.
- XenoBox sells GitHub Actions macOS runners only (owner 2026-12-23). The CLI is a thin companion to them: sign in, move workflows, jobs and logs, usage and status. Name only commands that the published CLI has: install it with the line above and read `xenobox --help` first. 0.2.18 has no `init`, `migrate` or `whoami`, so no page names them until a release has them.
- A job without credit is refused: its run is cancelled and a failed check named **XenoBox** says why. It does not start by itself later; the user re-runs it.
- XenoBox does not store Apple keys, certificates or profiles. Customers sign in their own workflow with their own GitHub secrets.
- Free VM disk at job start, measured with `df` in jobs on the macOS 27.2.1 image on 2026-12-25: 97GB on M5 Pro, 71GB or more on M4. Measure it again when the image changes. It is separate from the 10GB sticky disk and the 25GB cache.
- The one plan for new Macs the pages may state (owner 2026-12-25): Apple M6 VMs with 6 vCPU and 11GB RAM are planned for `xenobox-macos-latest`, without a date.
- Do not document removed features: the remote Mac sandbox and its commands (`run`, `build`, `test`, `exec`, `sync`, `ssh`, `ui`, `web`, `screenshot`, `testflight`), remote simulator control, spending limits or `xenobox billing spend-limit`, the console Apple tab and `command: ship`, XenoBox Artifact product features, or direct personal-account support.

Check before pushing: `npx mint validate` and `npx mint broken-links`. Put at most one `$` amount in a page `description`: Mintlify renders the text between two as a formula.
