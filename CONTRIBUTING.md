# Contributing to Nyumba

Thank you for helping improve Nyumba. Keep changes focused, accessible, secure, and consistent with the existing stack.

## Development setup

1. Install Node.js 18+ and npm.
2. Fork the repository and clone your fork.
3. Install dependencies:

   ```bash
   npm install
   npm install --prefix nyumba-backend
   npm install --prefix nyumba-frontend
   ```

4. Create `nyumba-backend/.env` and `nyumba-frontend/.env.local` from the supplied example files.
5. Start the project:

   ```bash
   npm run dev
   ```

## Branches and commits

- Create a dedicated branch for each change: `feature/...`, `fix/...`, or `docs/...`.
- Make focused commits with clear imperative messages.
- Do not commit generated builds, dependencies, `.env` files, Firebase credentials, or personal data.

## Code conventions

- Follow the existing JavaScript and JSX style in the file you edit.
- Keep React components focused and reusable.
- Keep Express routes thin and place domain behavior in controllers or services.
- Add or update Mongoose schemas consistently with API behavior.
- Reuse the points transaction utility for points operations instead of changing balances directly.
- Return clear API errors through the existing Express error middleware.
- Preserve role and ownership checks on protected operations.

## Frontend changes

- Reuse existing contexts, components, and Tailwind patterns.
- Keep new controls keyboard accessible and responsive.
- Test browser behavior as well as native behavior when using Capacitor APIs.
- Use feature/platform checks before calling native-only plugins.
- Run:

  ```bash
  npm run lint --prefix nyumba-frontend
  npm run build --prefix nyumba-frontend
  ```

## Backend changes

- Add required environment variables to `.env.example` and documentation.
- Validate external input before database operations.
- Keep credentials and third-party configuration out of source control.
- Avoid breaking existing route response shapes unless the change is intentional and documented.
- Start the API and verify relevant MongoDB and integration flows.

## Testing expectations

A formal test suite is not yet complete, so include an evidence-based test section in your pull request:

- Commands run and their results.
- API endpoints or screens manually exercised.
- Tested accounts, roles, or devices.
- Known limitations or follow-up work.

## Pull requests

Before opening a pull request:

1. Rebase or merge the latest target branch.
2. Run the available checks for your changed area.
3. Remove debug logging and temporary secrets.
4. Update README or architecture documentation for user-visible or structural changes.
5. Explain the problem, implementation, and testing in the PR description.

## Bug reports

Include:

- Expected and actual behavior.
- Exact reproduction steps.
- Environment, browser, app version, and device details.
- Relevant logs with secrets redacted.
- Screenshots or video for UI defects when possible.

## Security reports

Do not publish exploitable details in public issues. Follow [SECURITY.md](SECURITY.md).
