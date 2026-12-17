# Notes for Claude

- Read `PROGRESS.md` first: it has the session checklist, conventions, and the next lecture in queue.
- Work on the `dev` branch. Merge to `main` only when the user asks. Since 2026-12-16 the app is hosted on **GitHub Pages** (public repo; `.github/workflows/pages.yml` deploys every push to `main`, free) at https://jackphill1421-stack.github.io/comlex-study-app/ — built with `PAGES_BASE=/comlex-study-app/`. Netlify builds are disabled (`ignore = "exit 0"` in netlify.toml); the old Netlify site stays up, locked, at its last deploy.
- Never renumber existing question ids; they key the user's saved progress.
- Never commit source lectures (.pptx/.zip/.pdf).
- `npm run build` must pass before pushing.
