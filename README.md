# pi-pr-starter

A blank, generic TypeScript repo wired so an **AI agent (Pi on DeepSeek v4-pro)**
writes the code and opens PRs from GitHub Actions — **zero local editing**.
`src/` starts empty; you describe a task in an issue and a PR appears.

## The loop

```
You open an issue with "/pi <plan>"
   → GitHub Actions runs Pi (npx @mariozechner/pi-coding-agent --provider deepseek --model deepseek-v4-pro)
   → Pi reads AGENTS.md + your plan and edits files
   → the workflow branches, commits, and opens a PR (via gh)
   → you review & merge
```

## One-time setup (already done for this repo)

1. Repo secret `DEEPSEEK_API_KEY`.
2. Settings → Actions → General → "Allow GitHub Actions to create and approve pull requests".

> Note: editing `.github/workflows/*` cannot be done by the agent — `GITHUB_TOKEN`
> lacks the `workflows` permission, so workflow changes need a direct push.

## Use it

- **Issue:** open one whose body contains `/pi` + a detailed plan.
- **Button:** Actions → **Pi Dispatch** → Run workflow → free-text prompt.

Plan quality = PR quality. Be specific about files, signatures, and "run `npm run build`".

## Local build

```bash
npm install
npm run build
```
