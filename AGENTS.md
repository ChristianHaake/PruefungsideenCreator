# Agent Instructions

This app follows the shared haak3 web app standard:
https://git.2p4.org/Christian/Agent-Memory/src/branch/main/25_Development/standards/haak3-webapps
The repository is private. Use an authorized local `Agent-Memory` checkout (`/Users/christianhaake/Gitea/Agent-Memory`) when available.

## Required skills

- Use the repository `caveman` skill in `lite` mode for normal user updates and
  final responses.
- Use the repository `cavecrew` skill when focused investigation, a one-or-two
  file edit, or code review benefits from subagent delegation.
- Keep security warnings, destructive actions, legal text, documentation, and
  ambiguity-sensitive procedures in normal explicit language.
- Follow the internal technical language standard in `docs/language.md`
  (ASD-STE100 adaptation) for repository documentation, issues, PRs, commits,
  and agent handoffs.
- If a requested skill is unavailable in the current agent runtime, continue
  without it and state that limitation. Never claim a skill or delegation ran
  when it did not.

## Before changing code

1. Read this repository's `README.md`, `docs/project.md`, `docs/rules.md`, and
   `docs/architecture.md`.
2. Read the relevant documents in the shared standard (`1.2.0-draft`).
3. Inspect equivalent behavior in SocialMediaCreator, Feedbackbogen-Generator,
   SeriesCreator, and StoryboardDesigner where relevant.
4. Preserve synced files listed in `creator-source.lock.json` unmodified;
   apply app-specific adaptations in local adapters and update via
   `scripts/sync-creator.mjs`.
5. Reuse this app's existing stack and patterns unless they conflict with a
   mandatory standard rule.
6. Document any deliberate exception in `docs/standard-conformance.md` instead
   of silently diverging.

## App-specific rules

- App name: `PruefungsideenCreator`
- Planned live URL: `https://pic.haak3.de`
- Planned stage URL: `https://stage.pic.haak3.de`
- Repository: `https://github.com/ChristianHaake/PruefungsideenCreator`
- Local-first and account-free: user-created project content stays in the
  browser (`localStorage` / downloadable versioned `.pruefungsideen` JSON
  backups) and is never sent to external servers.
- Do not modify files in `src/creator/`, `tests/creator/`, or
  `docs/creator/abnahme.md` directly; they are managed by
  `creator-source.lock.json`.

## Verification and knowledge curation

- Run `npm run test`, `npm run lint`, `npm run typecheck`, and `npm run build`
  (or `npm run verify` when Playwright browsers are installed).
- Report only executed checks with command, environment, exit status, and
  boundaries (`docs/rules.md`).
- Complete the relevant sections of `docs/review-checklist.md` before release.
- When durable cross-repository lessons or decisions emerge, submit them to the
  `Agent-Memory` inbox according to `docs/rules.md`.
