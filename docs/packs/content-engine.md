# Content Engine Pack

**Price:** $299
**What it does:** Social content, email sequences, editorial systems, video funnels, SEO, and content strategy. Everything you need to build and scale a content machine.

## What's Included

### Skills (23)

| Skill | Description |
|-------|-------------|
| `ai-seo` | AI-first SEO: optimize for LLM citations, featured snippets, and search visibility |
| `content-strategy` | Build a content strategy: pillars, formats, distribution channels, cadence |
| `corex-content-engine` | Anchor content calendar with repurposing engine and platform-specific adaptations |
| `corex-documentary-engine` | Plan documentary-style brand content: story arcs, shot lists, interview guides |
| `corex-email-builder` | Build email templates with modular sections, personalization tokens, and A/B variants |
| `corex-social-proof` | Generate testimonial frameworks, case study outlines, and social proof assets |
| `corex-story-framework` | Narrative architecture: brand origin, customer journey, transformation arcs |
| `corex-subtitle-gen` | Generate subtitle files (SRT/VTT) from transcripts with timing and formatting |
| `corex-ugc-templates` | User-generated content brief templates for creator partnerships |
| `corex-video-funnel` | Map video content to funnel stages: awareness, consideration, decision, retention |
| `corex-video-gen` | Video production planning: scripts, shot lists, b-roll, music, editing notes |
| `corex-viral-clipping` | Identify viral-worthy segments from long-form content, generate clip scripts |
| `email-sequence` | Multi-step email sequences: welcome, nurture, sales, re-engagement, winback |
| `free-tool-strategy` | Plan free tools and calculators as lead magnets with conversion paths |
| `launch-strategy` | Product/service launch planning: pre-launch, launch day, post-launch phases |
| `marketing-ideas` | Generate marketing campaign concepts with channel mix and budget allocation |
| `marketing-psychology` | Apply behavioural psychology principles to copy and campaign design |
| `pricing-strategy` | Pricing model design: anchoring, tiering, bundling, positioning |
| `product-marketing-context` | Build product marketing briefs: positioning, messaging, competitive differentiation |
| `programmatic-seo` | Plan programmatic SEO pages: templates, data sources, internal linking |
| `seo-audit` | Technical and content SEO audit: crawlability, indexation, content gaps |
| `site-architecture` | Information architecture: site maps, navigation structure, URL hierarchy |
| `social-content` | Platform-native social posts: LinkedIn, Instagram, X, TikTok, YouTube |

## Installation

```bash
node cli/bin/corex-os.mjs install --pack content-engine --key YOUR_LICENSE_KEY
```

## Example Workflow: Monthly Content Calendar

Build a full month of content from a single strategy session:

**Step 1 — Define your content strategy**

```
/content-strategy "B2B SaaS, targeting marketing directors, goal: 50 demo requests/month"
```

Outputs content pillars, format mix, channel strategy, and posting cadence.

**Step 2 — Generate the calendar**

```
/corex-content-engine "Build a 30-day calendar using the pillars from the strategy above"
```

Produces daily content briefs across all channels, with repurposing notes showing how one long-form piece becomes 5-8 micro-assets.

**Step 3 — Write the email nurture sequence**

```
/email-sequence "6-email welcome series for new demo requests, SaaS product"
```

Full sequence with subject lines, body copy, CTAs, and send timing.

Three skills turn "we need more content" into a production-ready system with a calendar, briefs, and email sequences.

## Configuration

This pack uses placeholder variables in generated documents:

- `{{AGENCY_NAME}}` — Your agency name in content briefs and strategies
- `{{AGENCY_EMAIL}}` — Contact email in email templates

To customize, find and replace these placeholders in the installed skill files at `~/.claude/skills/`.

## Recommended Companion Packs

- **[Agency Ops](agency-ops.md)** ($399) — Connect your content output to client strategy and pipeline tracking
- **[Starter Kit](free.md)** (Free) — Copywriting and copy-editing skills pair directly with content generation
