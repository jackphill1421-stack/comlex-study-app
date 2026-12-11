# Notes for Claude

- Read `PROGRESS.md` first: it has the session checklist, conventions, and the next lecture in queue.
- Work on the `dev` branch. Merge to `main` only when the user asks (last merge: 211 blocks, 2026-12-11; Netlify charges 15 credits per production deploy on a 300/month free plan).
- Never renumber existing question ids; they key the user's saved progress.
- Never commit source lectures (.pptx/.zip/.pdf).
- `npm run build` must pass before pushing.
