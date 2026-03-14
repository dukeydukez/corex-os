# Lead Gen Pack

**Price:** $299
**What it does:** Lead scraping, cold email sequences, prospecting, competitive intelligence, battle cards, and sales enablement. Fill your pipeline on autopilot.

## What's Included

### Skills (7)

| Skill | Description |
|-------|-------------|
| `battle-cards` | Generate competitive battle cards: strengths, weaknesses, objection handling, win themes |
| `cold-email` | Write cold outreach sequences: first touch, follow-ups, breakup email, with personalization |
| `competitor-alternatives` | Analyze competitor positioning and build "why us" comparison frameworks |
| `lead-scraper` | Scrape and enrich leads: company data, contacts, tech stack, online presence scoring |
| `paid-ads` | Plan paid advertising: platform selection, audience targeting, budget, creative direction |
| `proposal-generator` | Generate client proposals: scope, timeline, pricing, team, terms |
| `sales-enablement` | Build sales collateral: one-pagers, pitch decks, objection handlers, ROI calculators |

### MCP Connectors

| Connector | Required | Description |
|-----------|----------|-------------|
| Vibe Prospecting | Optional | Provides lead enrichment and prospecting data for the `lead-scraper` skill |

The `lead-scraper` skill works best with the Vibe Prospecting MCP server connected. Without it, the skill still generates prospecting frameworks, but can't pull live company data.

## Installation

```bash
node cli/bin/corex-os.mjs install --pack lead-gen --key YOUR_LICENSE_KEY
```

## Example Workflow: Cold Outreach Campaign

Go from "we need more clients" to a running outreach campaign:

**Step 1 — Research the competition**

```
/battle-cards "Our agency vs. the top 3 competitors in our market"
```

Produces battle cards with competitor strengths, weaknesses, and talking points you can use in outreach.

**Step 2 — Build a prospect list**

```
/lead-scraper "Find 20 Series A SaaS companies in Toronto that raised in the last 12 months"
```

Returns enriched company profiles with key contacts, tech stack, and a service-fit score.

**Step 3 — Write the outreach sequence**

```
/cold-email "3-email sequence targeting VP Marketing at SaaS companies. Our offer: brand video production. Tone: direct, no fluff."
```

Generates the full sequence: first touch with a specific observation about their company, a value-add follow-up, and a breakup email. Each email has a subject line, body, and CTA.

**Step 4 — Create a leave-behind proposal**

```
/proposal-generator "Brand video production, 3-month engagement, $25,000 total"
```

Generates a proposal with scope, deliverables, timeline, pricing, and terms, ready to send after a positive reply.

## Configuration

This pack uses placeholder variables in generated documents:

- `{{AGENCY_NAME}}` — Your agency name in proposals, battle cards, and outreach copy
- `{{AGENCY_EMAIL}}` — Contact email in proposals and email signatures

To customize, find and replace these placeholders in the installed skill files at `~/.claude/skills/`.

### Vibe Prospecting MCP Setup (Optional)

To enable live lead enrichment in the `lead-scraper` skill:

1. Add the Vibe Prospecting MCP server to your Claude Code configuration
2. See `docs/setup-mcp.md` for connection instructions
3. The skill auto-detects the MCP server when available

## Recommended Companion Packs

- **[Agency Ops](agency-ops.md)** ($399) — Feed leads directly into your pipeline tracker and close the loop with contracts and invoicing
- **[Starter Kit](free.md)** (Free) — Copywriting skill strengthens your outreach copy
