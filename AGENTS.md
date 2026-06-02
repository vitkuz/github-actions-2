# AGENTS.md

Guidance for the AI agent (Pi, running on DeepSeek `deepseek-v4-pro`) in GitHub Actions.

## What this repo is

A generic TypeScript library. `src/` starts empty — every feature arrives via a
pull request you (the AI agent) open, triggered by a GitHub Issue/comment
(`/pi ...`) or the manual dispatch workflow. There is no fixed domain; build
whatever the issue describes.

## Coding rules

- **No classes.** Functional and curried; factory functions over constructors.
- **Explicit types** for non-primitive variables, parameters, and return values
  (do not type primitive string/number/boolean).
- **No file-extension in imports** (`moduleResolution: bundler`) — e.g. `from './foo'`.
- Small, modular files. Pure helpers in `*.utils.ts`, types in `*.types.ts`.
- Prefer composing small functions; keep side effects injected, not global.

## How to implement a task

1. Add the code under `src/` (create subfolders as the task warrants).
2. Export the public API from `src/index.ts`.
3. If you need a runtime library, add it to `package.json` dependencies and run
   `npm install`.
4. Run `npm run build` and make sure it succeeds (tsup emits ESM + CJS + d.ts).

## Pull request rules

- **Never push to `main`.** The workflow branches, commits, and opens the PR.
- Keep the change scoped to the task; clear PR title and short description.
