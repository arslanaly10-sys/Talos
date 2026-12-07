# Superpowers (vendored)

The development-process skills in `.claude/skills/` listed below come from
[obra/superpowers](https://github.com/obra/superpowers) v7.0.2
(commit 22f0b463e7a5e579904dd6211a520321035526f7), MIT licence, © Jesse Vincent.
See `LICENSE` in this folder.

Skills: brainstorming, diagnosing-superpowers, dispatching-parallel-agents,
executing-plans, finishing-a-development-branch, receiving-code-review,
requesting-code-review, subagent-driven-development, systematic-debugging,
test-driven-development, using-git-worktrees, using-superpowers,
verification-before-completion, writing-plans, writing-skills.

Only the skills are vendored. The plugin's SessionStart hook (which injects
`using-superpowers` into every session) is deliberately not installed, so the
precedence rules in `CLAUDE.md` stay in charge.

To update: clone the repo, copy `skills/*` over `.claude/skills/`, and update the
commit above.
