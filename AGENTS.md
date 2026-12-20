# Agents

docs.xenobox.dev is English by default with Korean support (owner 2026-12-21, replaces the 2026-12-14 Korean-only rule). English pages live at the root (`runner-setup.mdx` is `/runner-setup`). Korean pages live under `ko/` at the same relative path (`ko/runner-setup.mdx` is `/ko/runner-setup`). Both languages are in `navigation.languages` of `docs.json`: `en` is the default, `ko` lists the same pages with the `ko/` prefix. A change to one language goes to the other in the same pull request. Links inside a Korean page start with `/ko/`; links inside an English page have no prefix.

English style: short, plain sentences. Korean style: short, plain polite form (~해요), commands, code, flags, paths and product names unchanged, no middle dot (·).

The legal pages under `about/` are written in Korean first; the English pages are translations and say the Korean version governs.

`start.mdx` is the runbook coding agents read. It is written from XenoBox's own product facts only; never copy wording or structure from another product's documentation.

Words that must not appear on any page: Testbox (the product is Sandbox, `xenobox sandbox`), wallet, prepaid, top up, credit, KRW, PortOne, Toss, PayPal, docs assistant. Keep "sticky disk" (스티키 디스크).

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
