# Agents

docs.xenobox.dev is English only (owner 2026-12-21: "no Korean, English only"; replaces the earlier Korean-only and English-plus-Korean rules). Every page is an `.mdx` file at the path it is served from (`runner-setup.mdx` is `/runner-setup`). `navigation` in `docs.json` has one set of tabs, and old `/ko/...` addresses redirect to the English page at the same path. Do not add translated pages, a `ko/` folder or `navigation.languages`.

Style: short, plain sentences. Commands, code, flags, paths and product names stay exactly as written.

The legal pages under `about/` are complete in English. They do not point to another language version.

`start.mdx` is the runbook coding agents read. It is written from XenoBox's own product facts only; never copy wording or structure from another product's documentation.

Words that must not appear on any page: Testbox (the product is Sandbox, `xenobox sandbox`), wallet, prepaid, top up, credit, KRW, PortOne, Toss, PayPal, docs assistant. Keep "sticky disk".

Facts the pages must match:
- Billing is per GitHub organization in USD through Polar, postpaid: $0.03 a minute, charged by the second. Invoices, usage and card changes are in the Polar customer portal.
- The sticky disk save of about 15 seconds after a job is not billed. Jobs that fail because of XenoBox are charged $0 automatically.
- Free usage needs a card registered with Polar ($0 check, nothing charged right away), once per user and per card: a one-time 200 minute free trial (one job at a time, spending cap locked at $0). If the organization does not upgrade within 24 hours after the trial runs out, only its Actions cache and sticky disks are deleted; the organization and the GitHub app stay.
- Upgrading to paid at any time lifts the concurrency limit and forfeits the remaining trial minutes.
- 10GB of sticky disk is free; above that $0.50 per GB-month, prorated. Sticky disks are kept with no time limit and are never deleted for being unused. 25GB of Actions cache per organization is free; above that the least recently used entries are cleaned.
- There are no monthly free minutes, except on an Enterprise plan: its monthly included minutes reset on the 1st at 00:00 UTC, stay after a card is registered, and overage billing is a setting.
- Months are counted in UTC. Organization owners can set a monthly spending cap: at the cap, running jobs finish and new jobs are blocked.
- Charges are disputed or asked about at help@xenobox.dev. The status page is https://status.xenobox.dev.

Check before pushing: `npx mint validate` and `npx mint broken-links`.
