# Security Policy

## Supported versions

The current `main` branch and latest release are supported with security fixes.

## Reporting a vulnerability

Please do not open a public issue for a suspected vulnerability.

Send a private report by email to:

- `security@nyumba.com`

If this address is unavailable, open a GitHub issue marked as a documentation/configuration question only and ask for a private security contact. Do not include exploit details or credentials in the public issue.

A useful report includes:

- Affected endpoint, screen, component, or deployment.
- Impact and likely severity.
- Minimal reproduction steps.
- Relevant version/commit and environment details.
- Suggested remediation, if available.

Please allow a reasonable period for triage and remediation before public disclosure. Avoid accessing real user data or degrading availability during testing.

## Secret handling

Never commit:

- MongoDB credentials.
- JWT signing secrets.
- Google OAuth secrets.
- Cloudinary credentials.
- Firebase service-account JSON.
- SMTP passwords or API keys.
- Stripe or payment-provider secrets.
- User data exports or authentication tokens.

Use local `.env` files or a deployment secret manager. Rotate any secret immediately if it is exposed.

## Deployment security

- Use HTTPS for public frontend and backend origins.
- Restrict CORS to known frontend origins.
- Add production domains to Google OAuth authorized origins.
- Use strong, environment-specific JWT secrets.
- Restrict MongoDB network access to required hosts.
- Keep service-account credentials outside source control.
- Keep dependencies and Node runtimes updated.
- Apply authorization checks on all ownership-sensitive resources.

## Dependency security

Before merging dependency changes, review the package versions and run the available frontend build/lint checks. Production deployments should also run a dependency vulnerability scan supported by their CI or hosting platform.
