---
name: security-review
description: Security requirements based on OWASP ASVS and NIST SSDF, adapted to this static React/Vite site that renders Markdown content and fetches public city feeds. Use when handling external data, rendering content, adding env vars or dependencies, adding links or uploads, or introducing any server-side component.
---

# Security review

Consider security during design, not after implementation. References:
[OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)
for verification and [NIST SSDF](https://csrc.nist.gov/projects/ssdf) for
secure development practice.

## Threat surface of this repository

This is a static client-side site. There is no server-side authentication,
database, or upload handling today. The relevant risks are:

- **Secrets in the bundle.** Every `VITE_*` variable is embedded in public
  JavaScript. Never put credentials, tokens, or private keys in `VITE_*`
  variables, source, content, or commits. Document new variables in
  `env.example` without real values.
- **Rendering untrusted content.** Markdown is rendered with `react-markdown`
  without raw HTML. Do not enable `rehype-raw`, use `dangerouslySetInnerHTML`,
  or render HTML from feeds without sanitization and an ADR.
- **External feeds.** City Events Calendar and WordPress APIs are untrusted.
  Validate response shapes, handle failures and timeouts, omit credentials,
  and never render their HTML directly.
- **Links and URLs.** Allow only `https:`, `http:`, `mailto:`, and `tel:`
  schemes from content or feeds; external links opened in a new tab use
  `rel="noopener noreferrer"`.
- **Dependencies.** Prefer maintained packages; review `npm audit` output when
  adding or upgrading dependencies; keep the lockfile committed.
- **Logging.** Do not log personal data or tokens to the console.

## If a server-side component is introduced

Any API, serverless function, form backend, or upload handler requires an ADR
and must:

- Enforce authentication and authorization on the server, with least
  privilege, and prevent insecure direct object references.
- Validate all input server-side; frontend validation is only a convenience.
- Use parameterized queries and encode output to prevent injection.
- Validate uploaded file type, size, and content; store outside the web root.
- Apply rate limiting and duplicate-submission protection.
- Protect sensitive data in transit (TLS) and at rest.
- Load secrets from environment or an approved secret manager.
- Use secure defaults and add security tests for access control and
  validation.

## Review checklist

- [ ] No secrets or sensitive values in source, content, `VITE_*`, or logs.
- [ ] External input validated; failures produce safe user-facing states.
- [ ] No raw HTML rendering of untrusted content.
- [ ] Link schemes restricted; external links use safe `rel` values.
- [ ] New dependencies justified and audited.
- [ ] Server-side changes, if any, follow the section above.
