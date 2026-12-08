---
name: pr
description: Commit the current changes on a new branch, open a tidy pull request on GitHub and, when asked, merge it. Use when the user says "commitea", "crea el PR", "mergea", "/pr" or similar for this repo.
---

# Commit, pull request and merge for ux-portfolio

The repo is public-facing (a UX portfolio), so history must look tidy: one branch and one PR per change, clear English messages.

Talk to the user in Spanish (rioplatense). Write everything that goes into git or GitHub (branch, commits, PR title and body) in English.

## 1. Check the changes

- Run `git status` and `git diff` and read what changed. If there is nothing to commit, say so and stop.
- If unrelated changes are mixed together, ask whether they go in one PR or several.
- Never commit secrets (`.env`, keys) or `dist/`.

## 2. Verify

Run `npm run lint` and `npm run build`. If either fails, stop, show the error and do not commit.

## 3. Branch

From an up-to-date `main` (`git pull` first), create a branch named `<type>/<short-kebab-description>`, for example `feat/atala-case-study` or `fix/hero-image`.

Types: `feat` (new content or feature), `fix` (bug or visual fix), `content` (text or image changes only), `style` (CSS/visual polish), `refactor`, `chore` (config, tooling, dependencies).

## 4. Commit

Use Conventional Commits in English, imperative mood, lowercase after the type, no period, about 70 characters max:

```
feat: move Atala to the featured case study layout
```

Add a short body when the change needs context. Split into several commits only when the changes are clearly separate. End the message with the attribution lines the session requires, if any.

## 5. Push and open the PR

`git push -u origin <branch>`, then `gh pr create --base main` with:

- **Title:** same style as the commit (`feat: ...`).
- **Body:** fill in `.github/pull_request_template.md` (Summary, Changes, Screenshots, Checklist). Tick only the checklist items that were actually done. Under Screenshots, write "N/A" if nothing visual changed, or note that screenshots are pending.

## 6. Merge (only when the user asked for it)

If the user asked to merge ("mergea", "commitea, crea el PR y mergea"):

- `gh pr merge <number> --squash --delete-branch`
- Then `git checkout main && git pull`.

If the user did not ask to merge, stop after opening the PR and give the link.

## 7. Report

Tell the user, in Spanish: the branch, the commit message, the PR link, and whether it was merged. Remind them that merging to `main` triggers the Vercel deploy.
