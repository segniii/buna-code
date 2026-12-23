# Security

## Reporting a problem

If you find a security problem, please **don't open a public issue**. Report it privately: on this repository, open the **Security** tab and click **Report a vulnerability**. You'll get a reply as soon as possible.

## How Buna Code keeps learners safe

- **No server and no accounts.** There's no database of users to leak, and no passwords.
- **Learner code runs in the browser,** inside Web Workers, and is stopped after a few seconds if it doesn't finish. It never runs on a server.
- **A Content Security Policy** in `index.html` allows code only from the app itself and the pinned Python and R engine hosts.
- **Pinned versions.** The Python (Pyodide 0.26.4) and R (webR 0.6.1) engines are loaded at fixed versions, so a change on the CDN can't silently change the app.
- **Checked before publishing.** Every change runs the lesson checker on GitHub Actions. If it fails, nothing is published.
- **Dependabot** suggests updates to the publishing workflow and checker tools.

## For contributors

- Never commit secrets: API keys, tokens, passwords or `.env` files. `.gitignore` blocks the common ones, but check what you're committing.
- Lesson text may contain simple HTML. Don't add `<script>`, event attributes such as `onclick`, or links to outside scripts. Reviewers will reject them.
- Keep any new outside service out of the app unless it's discussed in an issue first, and add it to the Content Security Policy and `PRIVACY.md` if it's accepted.
