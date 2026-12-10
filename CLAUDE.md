# Notes for Claude

- Read `PROGRESS.md` first: it has the session checklist, conventions, and the next lecture in queue.
- Work on the `dev` branch. **Do not merge to `main` again until all 212 blocks are complete** (user's rule as of 2026-12-10, after the 149-block merge); then offer one final merge. Merge earlier only if the user asks (Netlify charges 15 credits per production deploy on a 300/month free plan).
- Never renumber existing question ids; they key the user's saved progress.
- Never commit source lectures (.pptx/.zip/.pdf).
- `npm run build` must pass before pushing.
