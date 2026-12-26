---
name: xenobox
description: Move macOS and iOS GitHub Actions jobs to XenoBox Apple silicon Macs by setting runs-on to xenobox-macos-latest. Use when a user wants to run a macOS job on XenoBox, build or test an iOS app without owning a Mac, fix a XenoBox job that is queued, cancelled or failed, or set up Apple signing in a workflow that runs on XenoBox.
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
| Install the `xenobox` command and read jobs, logs and usage in a terminal | https://docs.xenobox.dev/mac-runner/cli.md |
| Read jobs, logs and usage through MCP tools | https://docs.xenobox.dev/mac-runner/mcp.md |
| Prices, billing and what happens when an organization cannot pay for a job | https://docs.xenobox.dev/reference/pricing |
| Anything else | https://docs.xenobox.dev/llms.txt |

## What XenoBox needs

- A GitHub organization that owns the repository. A repository on a personal account has to move to an organization first. A free one is enough.
- The xenobox.dev GitHub app installed on that organization, with the repository in its list: https://github.com/apps/xenobox-dev/installations/new
- A card, added by an organization owner or admin with **Add card** in the console before the first run: https://console.xenobox.dev/. Adding it costs nothing. Without a card, the run is cancelled before the macOS job starts. You cannot add it yourself, so ask the user to check it before you start the first run.

## What one job gets

Each job runs in its own VM. XenoBox assigns the Mac, and the rate is the same.

Each VM runs on Apple silicon with 7 or 10 vCPU and 11 to 22 GB of memory.

Plan for 71 GB of free VM disk. The sticky disk and the Actions cache are separate from it. Numbers for each machine: https://docs.xenobox.dev/reference/hardware.md

## Billing in short

- Payment comes after use, through Dodo Payments. Mac time is $0.03 per minute, with no monthly base fee.
- The card pays for what is used, starting with the first job. There is no limit on how many jobs run at once.
- Each organization has 25GB of Actions cache and 10GB of sticky disk free. Sticky disk above that is $0.50 per GB-month.
- A failed or disputed payment stops all jobs until it is settled.

## Which jobs to change

| Current `runs-on` | Change it? |
|---|---|
| `macos-latest`, `macos-26`, `macos-15`, `macos-14`, `xcode-27`, and the same with `-xlarge` | Yes, to `xenobox-macos-latest` |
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

## When a job does not run

| You see | Next step |
|---|---|
| The macOS job stays queued | Check that the app is installed and the repository is in its list. The user adds it at `https://github.com/organizations/<owner>/settings/installations`. Then cancel the run and run it again |
| The run is cancelled before the macOS job starts | Run `gh pr view --comments`. A comment that says **XenoBox did not start this job** gives the reason. A run without a pull request, such as one from `push` or `workflow_dispatch`, has no comment, so ask the user to look at https://console.xenobox.dev/. An owner or admin fixes it in the console. Then run it again |
| The job cannot find an Xcode version | Use a version listed at https://docs.xenobox.dev/mac-runner/index.md |
| The job fails at code signing | Follow https://docs.xenobox.dev/apple-signing.md |

More help: https://docs.xenobox.dev/support, https://status.xenobox.dev, support@xenobox.dev.

## Done when

- The user has a pull request link.
- At least one macOS job ran on XenoBox, and you reported whether it passed.
- You named the jobs left on their old runner and said why.
