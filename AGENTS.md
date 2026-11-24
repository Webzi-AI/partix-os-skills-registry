# partix-os-skills-registry: rules for agents

This repository holds the company's own skills for Partix OS agents. A skill teaches an
agent (Claude Code or Codex) how to do one job well. Here you write or change skills; you
never run them here.

## Layout

```
skills/
  <name>/
    SKILL.md          required
    <other files>     optional: templates, examples, references, scripts/
scripts/check-skills.mjs   the repository's check (run it before every push)
```

One folder per skill, directly under `skills/`. Nothing else goes in `skills/`.

## SKILL.md

```markdown
---
name: incident-report
description: Writing an incident report after something went wrong in production. Use when asked to write up, document or summarise an incident or a post-mortem.
---

# Writing an incident report

…the instructions…
```

- **Front matter** (between the two `---` lines) has exactly what is needed:
  - `name`: equal to the folder's name.
  - `description`: one or two sentences, at most 1,024 characters. Say **what** the skill
    does and **when to use it** ("Use when …"). Agents decide whether to load a skill from
    this line alone, so name the words a request would contain.
- **The body** is for an agent that already knows its tools but not our way of doing this
  job. Lead with the goal, then the steps, then the rules. Short sentences, concrete
  checks, no filler. Aim for under ~300 lines; put long references in their own files and
  say in `SKILL.md` when to read them.
- **Program-neutral**: the same skill runs in Claude Code and in Codex. Do not name one
  program's own tools or commands unless the skill says what to do in the other.

## Names and files (Partix OS refuses a skill that breaks these)

- Folder name: lowercase letters, digits and single dashes (`release-notes`), at most 64
  characters.
- Never start a name with `partix-os-`: that prefix is Partix OS's own skills.
- File and folder names inside a skill: letters, digits and `. _ + -` only; no spaces.
- No symbolic links, no git submodules.
- At most 100 files and 1 MB per skill.

## Scripts

- A script lives under the skill's `scripts/`, is executable (`chmod +x`, committed with
  mode 100755) and says on its first lines what it does and what it needs.
- People reviewing the skill see every script marked as one; keep scripts few and small.
- A script never needs a secret, never sends data out of the machine unless that is the
  skill's stated job, and never deletes outside its own temporary files.

## Never

- **No secrets** in any file: no keys, tokens, passwords, private addresses. A skill that
  needs an outside service uses the project's tools (the `tools` MCP server), which hold
  the credentials.
- No customer data or personal data in examples; make them up.
- Do not change a skill other than the one the work item is about.

## Checks

Before every push run:

```sh
node scripts/check-skills.mjs
```

It checks every skill against the rules above. Fix what it reports.

## How a skill reaches agents (why merging is not the end)

1. A change here is a pull request, reviewed and merged into `main` like code.
2. Merging does **not** give it to any agent. In Partix OS, **Settings → Skills**, a person
   adds the new skill (or reviews its update), approves it, and switches it on for projects
   or the Captain. Only that approved copy reaches agents, at their next turn.

So a pull request's description should help that reviewer: what the skill is for, what
changed, and any script it adds.
