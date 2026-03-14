# Agent Orchestration

## Available Agents

Located in your agents directory:

| Agent | Purpose | When to Use |
|-------|---------|-------------|
| gsd-planner | Implementation planning | Complex features, refactoring |
| gsd-verifier | Goal verification | After phase completion |
| gsd-debugger | Bug investigation | Debugging issues |

## Immediate Agent Usage

No user prompt needed:
1. Complex feature requests - Use **gsd-planner** agent
2. Bug fix needed - Use **gsd-debugger** agent
3. Verify phase completion - Use **gsd-verifier** agent

## Parallel Task Execution

ALWAYS use parallel Task execution for independent operations:

```markdown
# GOOD: Parallel execution
Launch 3 agents in parallel:
1. Agent 1: Security analysis of auth module
2. Agent 2: Performance review of cache system
3. Agent 3: Type checking of utilities

# BAD: Sequential when unnecessary
First agent 1, then agent 2, then agent 3
```

## Multi-Perspective Analysis

For complex problems, use split role sub-agents:
- Factual reviewer
- Senior engineer
- Security expert
- Consistency reviewer
- Redundancy checker
