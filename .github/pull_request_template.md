## Change

Describe the problem and what the change does about it. Link the issue if
there is one. For a bug fix, write `Fixes #<issue number>` and say briefly what
caused the bug.

## Type

- [ ] Bug fix
- [ ] Content
- [ ] Code
- [ ] UI
- [ ] Documentation or tooling

## Validation

- [ ] `npm run check:ci` passes.
- [ ] The change follows [the contribution standards](../docs/starter/STANDARDS.md).
- [ ] Relevant documentation and content registrations are updated.

### Content (if applicable)

- [ ] Title is `# <Name> — <LGU name>`; `name` and `description` match `index.yaml`.
- [ ] A dated source note follows the description; `## Sources` is last.
- [ ] Every fact traces to a cited official source; missing facts are stated, not guessed.
- [ ] Dates, money, times, and phone numbers follow the content standard.
- [ ] No personal data and no text about another locality.

### Code or UI (if applicable)

- [ ] Behavior changes have a focused regression test. A bug fix has a test
      that fails without the fix.
- [ ] Uses existing loaders, UI primitives, and design tokens; no raw hex colors.
- [ ] Keyboard, focus, contrast, and 375px mobile layout checked for UI changes.

Note any manual checks, unverified facts, or remaining limitations.
