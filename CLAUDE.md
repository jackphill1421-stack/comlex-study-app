# Notes for Claude

- Read `PROGRESS.md` first: it has the session checklist, conventions, and the next lecture in queue.
- Work on the `dev` branch. Merge to `main` about every 50 completed blocks (user's rule), offering it when the count gets there; otherwise only when the user asks (Netlify charges 15 credits per production deploy on a 300/month free plan).
- Never renumber existing question ids; they key the user's saved progress.
- Never commit source lectures (.pptx/.zip/.pdf).
- `npm run build` must pass before pushing.
