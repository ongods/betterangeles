---
name: code-review
description: Design principles, code-quality rules, error-handling expectations, and the senior-engineer self-review checklist for this repository. Use when designing a change, during Phase 4 self-review, or when asked to review code.
---

# Code review and design standards

Apply principles according to actual requirements, never mechanically.

## Design principles

- **Single responsibility and cohesion.** Each module, component, and function
  has one clear purpose. Avoid god components and monolithic pages.
- **DRY with judgment.** Keep one source of truth for business rules (content
  loading, interpolation, category registration). Do not abstract trivial or
  coincidental similarity.
- **KISS and YAGNI.** No speculative features, premature optimization, extra
  layers, factories, or dependencies without demonstrated need.
- **Separation of concerns.** Rendering in components, data loading in
  `src/data` and `src/lib`, configuration in env vars and YAML, content in
  `content/`.
- **Explicit dependencies.** Prefer props and parameters over hidden global or
  shared mutable state. Prefer composition over inheritance.
- **Fail fast** on invalid internal states; degrade gracefully on unreliable
  external input.

## Architecture boundaries (enforced by ESLint)

Flow is `pages/composed components -> shared modules -> content`.

- `src/data`, `src/lib`, `src/hooks`, `src/types`, and `src/components/ui` must
  not import pages or composed sections (`layout`, `home`, `sections`).
- Application code must never import `content/reference`.
- Use the existing loader interfaces; do not add a parallel content path.
- Do not import internal details from an unrelated page or section; move
  genuinely shared behavior into a shared module.
- Introduce no circular dependencies.

## Code quality

- Descriptive names; no cryptic abbreviations.
- Early returns over deep nesting (ESLint caps depth at 4).
- Comments explain non-obvious rules and decisions, not what code does.
- Avoid long parameter lists; use a typed options object.
- No hidden side effects.

## UI and design system

- `docs/system/DESIGN-SYSTEM.md` governs all UI: tokens, shape, typography,
  spacing, component specifications (Section 6), and accessibility and
  performance standards (Section 7).
- Reuse `src/components/ui` primitives and Kapwa components before writing
  new markup; use the semantic tokens from Section 2, never raw hex colors.
  The spec's tokens are not all in `src/index.css` yet; add them to `@theme`
  when a change first needs them.
- Extend the design system document when a needed component or token is
  missing, instead of styling locally.

## Type safety

- Strict TypeScript. Avoid `any`, non-null assertions, and casts that hide
  uncertain data.
- Define explicit types at module boundaries; do not duplicate type
  definitions (shared types live in `src/types`).
- Validate external data (fetched JSON, YAML, env vars) before use; keep types
  consistent with runtime behavior.

## Dependencies

- Reuse existing packages first. Do not add libraries for trivial tasks.
- Evaluate maintenance, security, bundle size, and licence before adding one.
- Install with `npm install` so `package-lock.json` stays consistent. Never
  silently replace an architectural dependency (React Router, i18next,
  Tailwind, Vite, Vitest).

## Error handling and robustness

- Never silently swallow errors; no empty `catch` blocks.
- Handle expected failures explicitly with user-facing states (missing
  document, unavailable feed) and do not expose internals.
- Every promise is awaited or has a handler. `void` only when the callee
  handles rejection.
- Do not use exceptions for ordinary control flow.
- Consider: null/undefined, empty collections, malformed input, missing
  records, duplicate actions, network failures and timeouts, unexpected API
  response shapes, and stale responses racing newer ones.

## Self-review checklist

- [ ] Does each module have a clear responsibility?
- [ ] Is there unnecessary duplication, or an unnecessary abstraction?
- [ ] Is the implementation more complicated than needed?
- [ ] Are dependencies appropriate and the lockfile consistent?
- [ ] Are errors handled and async failures covered?
- [ ] Is external input validated?
- [ ] Do UI changes follow `docs/system/DESIGN-SYSTEM.md`, including its
      accessibility and performance standards?
- [ ] Are security expectations preserved (see `security-review`)?
- [ ] Are edge cases covered by tests (see `testing`)?
- [ ] Do any files or functions exceed the limits in `refactor-structure`?
- [ ] Is the directory structure still consistent with existing conventions?
- [ ] Are there broken imports, links, or content registrations?
- [ ] Were unrelated files modified?

Fix every finding before verification.
