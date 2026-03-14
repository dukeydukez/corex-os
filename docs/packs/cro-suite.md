# CRO Suite Pack

**Price:** $249
**What it does:** Page optimization, form CRO, A/B testing, analytics, churn prevention, and conversion rate optimization across your entire funnel.

## What's Included

### Skills (14)

| Skill | Description |
|-------|-------------|
| `ab-creative` | Generate A/B test creative variants: headlines, images, CTAs, layouts |
| `ab-test-setup` | Design statistically valid A/B tests: hypothesis, sample size, duration, success metrics |
| `analytics-tracking` | Plan tracking implementation: events, properties, funnels, dashboards |
| `churn-prevention` | Identify churn signals and build retention interventions: emails, offers, feature prompts |
| `form-cro` | Optimize forms for completion rate: field order, validation, progressive disclosure |
| `marketing-analytics` | Analyze marketing performance data: attribution, CAC, LTV, channel efficiency |
| `onboarding-cro` | Optimize user onboarding flows: activation milestones, friction points, time-to-value |
| `page-cro` | Full page conversion audit: above-fold, social proof, objection handling, CTA placement |
| `paywall-upgrade-cro` | Optimize free-to-paid conversion: paywall design, upgrade triggers, pricing display |
| `popup-cro` | Optimize popups and modals: timing, targeting, copy, exit-intent strategies |
| `product-analytics` | Analyze product usage data: feature adoption, retention curves, power user patterns |
| `referral-program` | Design referral programs: incentive structure, mechanics, viral coefficient targets |
| `schema-markup` | Generate structured data markup: FAQ, product, review, organization, breadcrumb |
| `signup-flow-cro` | Optimize signup flows: step reduction, social login, progressive profiling |

## Installation

```bash
node cli/bin/corex-os.mjs install --pack cro-suite --key YOUR_LICENSE_KEY
```

## Example Workflow: Landing Page Optimization

Take a landing page from mediocre to high-converting in three passes:

**Step 1 — Run a page CRO audit**

```
/page-cro "Audit this landing page: [paste URL or HTML]. Current conversion rate: 2.1%"
```

Returns a prioritized list of issues: weak headline, missing social proof, buried CTA, slow load time, and specific fixes for each.

**Step 2 — Design the A/B test**

```
/ab-test-setup "Test new headline variant against control. Current traffic: 5,000 visits/month, baseline CVR: 2.1%"
```

Calculates required sample size, test duration, and defines the success metric with statistical significance thresholds.

**Step 3 — Generate creative variants**

```
/ab-creative "3 headline variants for a project management SaaS targeting remote teams"
```

Produces variants with rationale for each, grounded in the CRO audit findings.

Three skills take you from "our page isn't converting" to a running experiment with statistical rigour.

## Configuration

This pack uses placeholder variables in generated documents:

- `{{AGENCY_NAME}}` — Your agency name in audit reports and recommendations
- `{{AGENCY_EMAIL}}` — Contact email in generated deliverables

To customize, find and replace these placeholders in the installed skill files at `~/.claude/skills/`.

## Recommended Companion Packs

- **[Starter Kit](free.md)** (Free) — Copywriting skill pairs with CRO for writing optimized page copy
