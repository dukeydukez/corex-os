# Getting Started with Corex OS

## What Is Corex OS

Corex OS is a skill library for Claude Code that turns your AI into a full-service agency operator. It installs pre-built skills, agents, and rules directly into your Claude Code environment, so every conversation has access to agency-grade workflows for strategy, content, sales, and operations.

## Prerequisites

Before you begin, make sure you have:

1. **Claude Code** installed and working. Run `claude --version` to verify.
2. **Node.js 18+** installed. Run `node --version` to verify.

## Install the Free Starter Kit

The free pack gives you 6 skills, 3 agents, and 10 rules to try Corex OS with zero commitment.

```bash
# From the corex-os directory
node cli/bin/corex-os.mjs install --pack free
```

This copies skills into `~/.claude/skills/`, agents into `~/.claude/agents/`, and rules into `~/.claude/rules/`. Claude Code picks them up automatically on your next conversation.

## Verify Installation

Check that the install worked:

```bash
node cli/bin/corex-os.mjs list
```

You should see output like:

```
  free v1.0.0 (free)
    6 skills, 3 agents, 10 rule sets
    Installed: 2026-03-14T...
```

You can also open Claude Code and ask it to use a skill directly. If it recognizes the skill name, you're good.

## Run Your First Skill

Open Claude Code in any project and try one of these:

**Brainstorming** — Generate structured ideas for any topic:

```
/brainstorming "marketing angles for a SaaS product launch"
```

**Copywriting** — Write conversion-focused copy:

```
/copywriting "homepage hero section for a project management tool targeting freelancers"
```

**Copy Editing** — Polish existing text:

```
/copy-editing "paste your draft here and ask for a full edit pass"
```

Each skill has its own instruction set that guides Claude Code through a specific workflow. You don't need to prompt-engineer anything. Just call the skill and provide your input.

## Skill Catalogue

Here's what's available across all packs:

| Pack | Skills | Price | Description |
|------|--------|-------|-------------|
| [Starter Kit](packs/free.md) | 6 + 3 agents + 10 rules | Free | Brainstorming, copywriting, editing, dev workflow |
| [Agency Ops](packs/agency-ops.md) | 20 | $399 | Pipeline, invoicing, contracts, strategy, financials |
| [Content Engine](packs/content-engine.md) | 23 | $299 | Social, email, editorial, video, SEO |
| [CRO Suite](packs/cro-suite.md) | 14 | $249 | Page optimization, A/B testing, analytics, churn |
| [Brand Studio](packs/brand-studio.md) | 7 | $299 | Ad creative, campaigns, case studies, asset generation |
| [Lead Gen](packs/lead-gen.md) | 7 | $299 | Prospecting, cold email, battle cards, sales enablement |
| **Full Bundle** | **77** | **$1,799** | All 5 paid packs. Save $246. |

## Installing Paid Packs

Paid packs require a license key. After purchasing, you'll receive your key via email.

```bash
# Install a paid pack
node cli/bin/corex-os.mjs install --pack agency-ops --key YOUR_LICENSE_KEY

# Install multiple packs
node cli/bin/corex-os.mjs install --pack content-engine --key YOUR_LICENSE_KEY
node cli/bin/corex-os.mjs install --pack lead-gen --key YOUR_LICENSE_KEY
```

Each pack installs independently. You can mix and match based on what your agency needs right now, then add more later.

## CLI Commands

```bash
# Install a pack
corex-os install --pack <name> [--key <license-key>]

# Update an installed pack to the latest version
corex-os update --pack <name> [--key <license-key>]

# List all installed packs
corex-os list

# Show help
corex-os help
```

## Configuration

Paid packs use placeholder variables that you can customize:

- `{{AGENCY_NAME}}` — Your agency's name (replaces "Corex Creative" in templates)
- `{{AGENCY_EMAIL}}` — Your agency's contact email

These placeholders appear in generated documents like contracts, invoices, and proposals. Update them in the installed skill files under `~/.claude/skills/` to match your brand.

## What's Next

- Read the [pack docs](packs/) for detailed skill lists, example workflows, and configuration options
- Start with the [Free Starter Kit](packs/free.md) and explore from there
- If you run an agency, [Agency Ops](packs/agency-ops.md) + [Content Engine](packs/content-engine.md) is the most common starting combination
