# Agents

docs.xenobox.dev is English only (owner 2026-12-21: "no Korean, English only"; replaces the earlier Korean-only and English-plus-Korean rules). Every page is an `.mdx` file at the path it is served from (`runner-setup.mdx` is `/runner-setup`). `navigation` in `docs.json` has one set of tabs, and old `/ko/...` addresses redirect to the English page at the same path. Do not add translated pages, a `ko/` folder or `navigation.languages`.

Style: short, plain sentences. Commands, code, flags, paths and product names stay exactly as written.

The legal pages under `about/` are complete in English. They do not point to another language version.

`start.mdx` is the runbook coding agents read. It is written from XenoBox's own product facts only; never copy wording or structure from another product's documentation.

Words that must not appear on any page: the removed Mac sandbox or any code name it had, wallet, any earlier payment provider, any currency other than US dollars, prepaid, auto top-up, docs assistant. Do not describe XenoBox by likeness to another company ("like X"). Say "add a card", "free credit" and "monthly limit". Name the console button exactly: **Continue with pay-as-you-go**. Keep "sticky disk".

Facts the pages must match (Dodo Payments billing after use). `reference/pricing.mdx` is the one page that explains billing in full; other pages state the rate and link to it:
- URLs and contact: main site https://xenobox.dev, console https://console.xenobox.dev/ (do not use old /usage links), docs https://docs.xenobox.dev, status https://status.xenobox.dev, contact support@xenobox.dev (the support page and the legal pages also list help@xenobox.dev, which reaches the same inbox), install link https://github.com/apps/xenobox-dev/installations/new.
- Billing is per GitHub organization in USD, after use, through Dodo Payments Inc., which is the Merchant of Record. Mac time on `xenobox-macos-latest` is $0.03 a minute charged by the second ($0.0005 a second); another label may have its own rate. $0 monthly base fee, tax added to each charge, no concurrency limit. Invoices and receipts are in the Dodo Payments customer portal, opened from the console. Dodo Payments shows the saved card as a subscription with a $0 monthly fee, so do not write "no subscription".
- An owner or admin adds a card before jobs run; it costs $0. An account's first organization gets a one-time $10 free credit, used by the second and valid for 1 year. When it is used up, running jobs stop, new jobs do not start and nothing is charged until an owner or admin selects **Continue with pay-as-you-go**.
- The card is charged when unpaid usage reaches $25, then $50, then each $100, and at the end of the month for what is left. Months are Pacific Standard Time (UTC-8). The steps do not restart in a new month; they restart at $25 after a failed payment is paid.
- A new organization can use up to $100 a month, free credit included, for 30 days after its first card. Owners and admins can set a monthly limit, choose whether jobs stop at it (running jobs get 10 more minutes) and choose email or Slack alerts at percentages of it.
- A failed payment stops all jobs until it is paid. A disputed payment stops all jobs until the dispute is settled. **Remove card** in the console charges unpaid usage to the saved card, then removes it; under $1 is not charged. Usage is not refunded except for our billing errors.
- Organizations only. A personal account creates a free GitHub organization and transfers the repository there before installing the app.
- Sticky disks and Actions cache are kept free of charge for 24 hours, then deleted, when the free credit is used up without continuing or the card is removed. The organization and the GitHub app stay.
- Every member sees usage, charges, the free credit left, the limit and the list of payments. Only owners and admins change the card or limits and open invoices.
- Sticky disk: 10GB free per organization, above that $0.50 per GB-month prorated by the hour. A disk is deleted 7 days after a job last used it, and each use starts the 7 days again.
- Actions cache: 25GB free per organization; entries unused for 7 days are deleted. It is not billed.
- The sticky disk save of about 15 seconds after a job is not billed. Jobs that fail because of XenoBox are charged $0 automatically.
- Hardware is Apple M4 (10 vCPU, 14-22GB RAM) or Apple M5 Pro (7 vCPU, 11GB RAM), assigned automatically to `runs-on: xenobox-macos-latest`; the rate is the same. That is the only label the pages name; do not list older ones. Do not publish internal infrastructure (servers, offices, queue positions, how many or what share of each Mac, plans for new Macs, how a Mac is chosen).
- CLI install commands: macOS/Linux `curl -fsSL https://xenobox.dev/install.sh | sh`; Windows `irm https://xenobox.dev/install.ps1 | iex`.
- XenoBox sells GitHub Actions macOS runners only (owner 2026-12-23). The CLI is a thin companion to them: sign in, move workflows, jobs and logs, usage and status. Name only commands that the published CLI has: install it with the line above and read `xenobox --help` first. 0.2.18 has no `init`, `migrate` or `whoami`, so no page names them until a release has them.
- A job refused for billing is cancelled and a failed check named **XenoBox** says why. It does not start by itself later; the user re-runs it.
- XenoBox does not store Apple keys, certificates or profiles. Customers sign in their own workflow with their own GitHub secrets.
- Do not document removed features: the remote Mac sandbox and its commands (`run`, `build`, `test`, `exec`, `sync`, `ssh`, `ui`, `web`, `screenshot`, `testflight`), remote simulator control, `xenobox billing spend-limit`, the console Apple tab and `command: ship`, XenoBox Artifact product features, or direct personal-account support.
- The legal pages share one effective date. Until it is set they show `[POSTPAID EFFECTIVE DATE]`; replace every copy in one commit and do not add a second effective date.

Check before pushing: `npx mint validate` and `npx mint broken-links`. Put at most one `$` amount in a page `description`: Mintlify renders the text between two as a formula. In page text, keep code, bold and links out of the space between two `$` amounts in one paragraph or table cell: they show as raw Markdown.
