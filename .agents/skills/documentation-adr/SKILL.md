---
name: documentation-adr
description: Documentation upkeep, Architecture Decision Record (ADR) template, and technical-debt recording for this repository. Use when setup, usage, environment variables, architecture, or business rules change, or when making a significant design decision or temporary compromise.
---

# Documentation, ADRs, and technical debt

## Where documentation lives

For placement, naming, and moving documents, use `docs-organization`.

| Topic                                  | Location                                         |
| -------------------------------------- | ------------------------------------------------ |
| Agent entry point and commands         | `AGENTS.md`                                      |
| Agent procedures (this harness)        | `.agents/skills/*/SKILL.md`                      |
| Quality harness, architecture, testing | `docs/system/DEVELOPMENT.md`                     |
| Design system                          | `docs/system/DESIGN-SYSTEM.md`                   |
| Frontend refactor orchestration        | `docs/system/FRONTEND-REFACTOR-ORCHESTRATION.md` |
| Roadmap and content inventory          | `docs/system/`                                   |
| Starter-kit setup, content, deployment | `docs/starter/`                                  |
| Architecture decisions                 | `docs/decisions/` (ADRs)                         |
| Environment variables (no values)      | `env.example`                                    |

## Keep documentation synchronized

- Update `README.md` when setup or usage changes.
- Update `AGENTS.md` and `docs/system/DEVELOPMENT.md` when commands, checks,
  or architectural boundaries change; keep local and CI entry points aligned.
- Document non-obvious business rules near the code or in the relevant doc.
- Document new environment variables in `env.example` without real values.
- Do not write documentation that only restates the implementation.

## Architecture Decision Records

Write an ADR for significant decisions: new route families or architectural
layers, new runtime dependencies or frameworks, server-side components,
content-pipeline changes, repository-wide reorganizations, or relaxing a
quality gate.

Create `docs/decisions/NNNN-short-title.md` (zero-padded sequence, kebab-case;
create the directory with the first ADR):

```markdown
# NNNN. Title

- Status: Proposed | Accepted | Superseded by NNNN
- Date: YYYY-MM-DD

## Context

Forces and constraints that make a decision necessary.

## Problem

The specific question being decided.

## Options considered

1. Option - benefits, costs.
2. Option - benefits, costs.

## Decision

The chosen option and why.

## Consequences

Positive, negative, and follow-up work.
```

Never rewrite an accepted ADR; supersede it with a new one.

## Technical debt

When introducing a temporary compromise, record it in the completion report
and, if it outlives the change, in the relevant doc or a `TODO(debt):` comment
stating:

- **Reason:** why the compromise was necessary.
- **Impact:** what it costs or risks.
- **Resolution:** the recommended fix.

Never hide known limitations.
