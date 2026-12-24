---
name: xenobox
description: Move macOS and iOS GitHub Actions jobs to XenoBox Apple silicon Macs by setting runs-on to xenobox-macos-latest. Use when a user wants to run a macOS job on XenoBox, build or test an iOS app without owning a Mac, fix a XenoBox job that is queued, cancelled or failed, check XenoBox minutes and cost, or set up Apple signing in a workflow that runs on XenoBox.
compatibility: Requires git, the GitHub CLI (gh) and network access. The repository must belong to a GitHub organization.
metadata:
  author: xenobox
  version: "1.1"
---

# XenoBox

XenoBox runs the macOS jobs of GitHub Actions workflows on Apple silicon Macs. A job asks for one with a single line:

```yaml
runs-on: xenobox-macos-latest
```

This is the only label. The rest of the workflow stays the same. The user does not need a Mac or Xcode.

## Pick the runbook

Read the page that fits the request and follow its steps in order.

| Request | Read |
|---|---|
| Move one repository, or add a first macOS job to it | https://docs.xenobox.dev/start.md |
| Move every repository of an organization | https://docs.xenobox.dev/runner-setup.md |
| Labels, Xcode versions, cache and job limits | https://docs.xenobox.dev/mac-runner/index.md |
| Certificates, profiles and TestFlight | https://docs.xenobox.dev/apple-signing.md |
| Prices, billing and what happens when an organization cannot pay for a job | https://docs.xenobox.dev/reference/pricing |
| Anything else | https://docs.xenobox.dev/llms.txt |

## What XenoBox needs

- A GitHub organization that owns the repository. A repository on a personal account has to move to an organization first. A free one is enough.
- The xenobox.dev GitHub app installed on that organization, with the repository in its list: https://github.com/apps/xenobox-dev/installations/new
- A card, added by an organization owner or admin in the console: https://console.xenobox.dev/. Adding it costs nothing.

## Billing in short

- Payment comes after use, through Dodo Payments. Mac time is $0.03 per minute, with no monthly base fee.
- The first organization gets $10 of free credit once, when it adds a card. It is valid for 30 days after that card is added, and one job runs at a time during it. After it, the card pays for what is used.
- Each organization has 25GB of Actions cache and 10GB of sticky disk free. Sticky disk above that is $0.50 per GB-month.
- A failed or disputed payment stops all jobs until it is settled.

## Which jobs to change

| Current `runs-on` | Change it? |
|---|---|
| `macos-latest`, `macos-26`, `macos-15`, `macos-14`, and the same with `-xlarge` | Yes, to `xenobox-macos-latest` |
| `macos-13`, and labels with `-intel` or `-large` | No. XenoBox has Apple silicon only |
| `ubuntu-*`, `windows-*` | No. XenoBox runs macOS jobs only |
| `self-hosted` lists or `group:` objects | No. Those are the organization's own machines |

## Rules

- Work on a new branch and open a pull request. Never push to the default branch. The user reviews and merges.
- In an existing workflow, change only the `runs-on` value of macOS jobs or the matrix entries that feed it.
- Do not add XenoBox cache, sticky disk or checkout steps. Cache and repository disk work without them.
- Never add a card, pay or change billing. Give the user the console link.
- Never ask for passwords, tokens, certificates or one-time codes in the chat. XenoBox does not store Apple keys, certificates or profiles. The workflow reads them from the user's own GitHub secrets.
- Do not quote prices or billing terms from memory. Use "Billing in short" above, and link to https://docs.xenobox.dev/reference/pricing for the rest.

## Look things up with the xenobox CLI

Moving a repository does not need the CLI. Use it to answer questions about jobs that ran on XenoBox. Install and sign-in steps are at https://docs.xenobox.dev/start.md.

| Question | Command |
|---|---|
| Is this computer signed in? | `xenobox status --json`. Exit code 4 means it is not: run `xenobox login` and let the user approve |
| Can jobs start, and how much free credit is left? | `xenobox status --json`. Organization owners and admins see both. Other members see their role and whether jobs can start, without amounts |
| Which jobs failed? | `xenobox jobs --status failure --json` |
| Did the jobs of this commit pass? | `xenobox jobs --commit "$(git rev-parse HEAD)" --wait --json`. It waits up to 30 minutes, or `--timeout <seconds>`. Exit code 0 means they all passed, 1 means a job did not pass, and 3 means time ran out or the server could not answer. For one run, use `xenobox runs <run-id> --wait --json` |
| Why did it fail? | `xenobox logs <job-id> --json`. Without an id it reads the last failed job that has not passed since |
| What did this month cost? | `xenobox usage --json` (an organization owner or admin) |
| Does this command work on a Mac before I commit? | `xenobox sandbox start`, `run`, `status`, `stop`. A sandbox is billed until you stop it |

## When a job does not run

| You see | Next step |
|---|---|
| The macOS job stays queued | Check that the app is installed and the repository is in its list. The user adds it at `https://github.com/organizations/<owner>/settings/installations`. Then cancel the run and run it again |
| The run is cancelled and a check named **XenoBox** failed | Read the reason in the check. An owner or admin fixes it in the console. Then run it again |
| The job cannot find an Xcode version | Use a version listed at https://docs.xenobox.dev/mac-runner/index.md |
| The job fails at code signing | Follow https://docs.xenobox.dev/apple-signing.md |

More help: https://docs.xenobox.dev/support, https://status.xenobox.dev, support@xenobox.dev.

## Done when

- The user has a pull request link.
- At least one macOS job ran on XenoBox, and you reported whether it passed.
- You named the jobs left on their old runner and said why.
