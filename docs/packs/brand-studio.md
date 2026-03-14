# Brand Studio Pack

**Price:** $299
**What it does:** Brand strategy execution, ad creative, campaign planning, case studies, image generation, and website building. Turn strategy into creative assets.

## What's Included

### Skills (7)

| Skill | Description |
|-------|-------------|
| `ad-creative` | Generate ad concepts with copy, visual direction, and format specs for any platform |
| `ad-resizer` | Adapt ad creative across formats: story, feed, banner, billboard, email header |
| `campaign-planner` | Plan multi-channel campaigns: timeline, channel mix, budget, creative briefs, KPIs |
| `corex-case-study` | Build case studies: challenge, approach, results, testimonial, visual layout |
| `corex-image-gen` | Generate images via AI APIs: product shots, lifestyle, brand visuals, social graphics |
| `corex-sound-gen` | Generate programmatic sound effects and audio assets for video production |
| `corex-website-builder` | Plan and build websites: wireframes, component architecture, copy, responsive layout |

## Installation

```bash
node cli/bin/corex-os.mjs install --pack brand-studio --key YOUR_LICENSE_KEY
```

## Example Workflow: Campaign from Brief to Assets

Launch a full campaign from a single brief:

**Step 1 — Plan the campaign**

```
/campaign-planner "Q2 product launch for a fitness app. Budget: $15,000. Channels: Instagram, TikTok, Google Ads. Goal: 2,000 app downloads in 30 days."
```

Outputs a phased campaign plan with creative briefs for each channel, budget allocation, and KPIs.

**Step 2 — Generate ad creative**

```
/ad-creative "Instagram feed ad for fitness app launch. Target: women 25-35, urban professionals. Tone: motivational but grounded."
```

Returns ad copy (headline, body, CTA), visual direction notes, and format specifications.

**Step 3 — Resize for all placements**

```
/ad-resizer "Adapt the Instagram feed ad to: Instagram Story (1080x1920), Facebook Banner (1200x628), Google Display (300x250)"
```

Produces copy and layout adjustments for each format, accounting for character limits and visual hierarchy differences.

From brief to multi-format assets in one session. Pair with the Content Engine for organic content to support the paid campaign.

## Configuration

This pack uses placeholder variables in generated documents:

- `{{AGENCY_NAME}}` — Your agency name in campaign plans and case studies
- `{{AGENCY_EMAIL}}` — Contact email in generated deliverables

To customize, find and replace these placeholders in the installed skill files at `~/.claude/skills/`.

## Recommended Companion Packs

- **[Content Engine](content-engine.md)** ($299) — Organic content strategy to support paid campaigns
- **[Agency Ops](agency-ops.md)** ($399) — Track campaign projects, generate invoices, manage client deliverables
- **[Starter Kit](free.md)** (Free) — Copywriting and brainstorming skills feed directly into creative work
