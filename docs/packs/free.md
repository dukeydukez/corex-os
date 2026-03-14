# Starter Kit (Free)

**Price:** Free
**What it does:** Foundational skills for brainstorming, copywriting, editing, and development workflow. Everything you need to see what Corex OS can do.

## What's Included

### Skills (6)

| Skill | Description |
|-------|-------------|
| `brainstorming` | Structured ideation framework: problem framing, divergent thinking, idea ranking |
| `canadian-english` | Enforces Canadian English spelling conventions (-ize endings, -our/-re forms) |
| `claude-api` | Reference patterns for working with the Claude API (streaming, tool use, batching) |
| `copy-editing` | Full editorial pass: grammar, clarity, tone, structure, fact-checking flags |
| `copywriting` | Conversion-focused writing for landing pages, ads, emails, and product copy |
| `tailwind` | Tailwind CSS patterns, responsive utilities, component structure guidance |

### Agents (3)

| Agent | Description |
|-------|-------------|
| `gsd-planner` | Breaks complex tasks into phased implementation plans with dependencies |
| `gsd-verifier` | Validates completed work against the original plan and acceptance criteria |
| `gsd-debugger` | Systematic debugging workflow: reproduce, isolate, diagnose, fix, verify |

### Rules (10)

Coding style, security, testing, performance, patterns, development workflow, agent orchestration, hooks, git workflow, and human voice standards. These rules shape how Claude Code writes code, handles errors, and communicates across every conversation.

## Installation

```bash
node cli/bin/corex-os.mjs install --pack free
```

No license key required.

## Example Workflow: From Idea to Polished Copy

Here's how three skills work together to take a raw concept to finished copy:

**Step 1 — Brainstorm angles**

```
/brainstorming "value propositions for an AI-powered accounting tool targeting freelancers"
```

The brainstorming skill generates 10+ angles ranked by originality and market fit.

**Step 2 — Write the copy**

Pick your best angle and hand it to the copywriting skill:

```
/copywriting "Write a homepage hero section using angle #3: 'Your books close themselves'"
```

**Step 3 — Edit and polish**

Run the output through copy-editing for a final pass:

```
/copy-editing "Review this hero section for clarity, grammar, and conversion strength"
```

Three skills, five minutes, and you've got production-ready copy.

## Recommended Companion Packs

- **[Agency Ops](agency-ops.md)** ($399) — Add pipeline tracking, invoicing, and client strategy
- **[Content Engine](content-engine.md)** ($299) — Scale your copy into full content calendars and email sequences
