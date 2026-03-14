# Agency Ops Pack

**Price:** $399
**What it does:** Pipeline tracking, invoicing, contracts, client management, strategy frameworks, and financial dashboards. The operational backbone for any creative agency.

## What's Included

### Skills (20)

| Skill | Description |
|-------|-------------|
| `corex` | Core command router for agency operations (dispatches to other skills) |
| `corex-asset-audit` | Audit client deliverables against scope, flag missing or overdue assets |
| `corex-brand-strategy` | Generate brand positioning, messaging pillars, narrative system, and website copy map |
| `corex-client-discovery` | Run a structured discovery session: goals, audience, competitive landscape, constraints |
| `corex-client-handoff` | Create handoff documents with deliverable checklist, credentials, and next steps |
| `corex-client-os` | Client operating system: onboarding, communication cadence, review cycles |
| `corex-client-report` | Generate monthly/quarterly client reports with metrics and recommendations |
| `corex-contract-gen` | Generate service contracts with scope, timeline, payment terms, and IP clauses |
| `corex-financial-dashboard` | Revenue tracking, expense breakdown, profit margins, cash flow projection |
| `corex-full-strategy` | End-to-end strategy generation: runs discovery through all strategy documents |
| `corex-growth-engine` | Content calendar, repurposing engine, platform strategy, content flywheel |
| `corex-invoice` | Generate invoices with line items, tax calculations, and payment instructions |
| `corex-pipeline-tracker` | Track leads through stages: prospect, qualified, proposal, negotiation, closed |
| `corex-raid-log` | Maintain Risks, Actions, Issues, Decisions logs from meeting notes |
| `corex-retainer-report` | Track retainer hours, deliverables, and utilization against contract |
| `corex-revenue-model` | Build offer ladders, pricing rationale, sales paths, and measurement plans |
| `corex-strategy-recap` | Executive summary with 30/60/90 day plan and recommended engagement phases |
| `corex-upsell-engine` | Identify upsell opportunities based on client history and engagement data |
| `revops` | Revenue operations: sales metrics, conversion rates, pipeline velocity |
| `sync-meetings` | Sync meeting notes from Granola, organize into searchable archive |

## Installation

```bash
node cli/bin/corex-os.mjs install --pack agency-ops --key YOUR_LICENSE_KEY
```

## Example Workflow: New Client Onboarding

Here's how to take a client from first call to active project in one session:

**Step 1 — Run discovery**

```
/corex-client-discovery
```

Walk through the structured intake: business goals, target audience, competitive landscape, budget, timeline. The skill guides you through each section and compiles a discovery document.

**Step 2 — Generate the strategy suite**

```
/corex-full-strategy
```

This runs the discovery output through brand strategy, revenue model, growth engine, and strategy recap. You get four complete strategy documents.

**Step 3 — Create the contract and invoice**

```
/corex-contract-gen "6-month brand storytelling retainer, $5,000/month"
/corex-invoice "Month 1 deposit, $5,000"
```

**Step 4 — Add to pipeline**

```
/corex-pipeline-tracker "add: ClientName, stage: closed, value: $30,000"
```

Four skills, and your new client is onboarded with strategy docs, a signed contract, an invoice, and pipeline tracking.

## Configuration

This pack uses placeholder variables in generated documents:

- `{{AGENCY_NAME}}` — Appears in contracts, invoices, and reports. Default: "Corex Creative Inc."
- `{{AGENCY_EMAIL}}` — Contact email in generated documents. Default: "hello@corexcreative.com"

To customize, find and replace these placeholders in the installed skill files at `~/.claude/skills/`.

## Recommended Companion Packs

- **[Content Engine](content-engine.md)** ($299) — Turn your strategy documents into content calendars and social campaigns
- **[Lead Gen](lead-gen.md)** ($299) — Fill your pipeline with prospecting, cold email, and competitive intelligence
- **[Starter Kit](free.md)** (Free) — Foundation rules and agents that improve code quality across all packs
