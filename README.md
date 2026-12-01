# partix-os-skills-registry

The company's own skills for Partix OS agents. Private.

Each skill is one folder under `skills/`, in the open Agent Skills format
(https://agentskills.io): a `SKILL.md` with a `name` and a `description` in its front
matter, plus any files or scripts it needs.

```
skills/
  <name>/
    SKILL.md        required; front matter `name` equals the folder name
    ...             optional files and scripts the skill refers to
```

## How a skill reaches agents

1. Write or change it here through a pull request, reviewed like code.
2. In Partix OS, **Settings → Skills**: add it to the library (or approve its update). This
   pins the exact commit; Partix OS keeps its own copy of the approved files.
3. In a project's **Tools and skills** tab, tick it. That project's agents get it at their
   next turn, in Claude Code and in Codex.

Nothing here reaches an agent until a person approves it in Partix OS, and machines never
read this repository themselves.

## Rules

The full rules for people and agents are in [`AGENTS.md`](AGENTS.md) (Claude Code reads it
through `CLAUDE.md`). Check every skill before a push: `node scripts/check-skills.mjs`.

In short:


- Folder names: lowercase letters, digits and dashes (`incident-report`), at most 64
  characters; the same as the `name` in `SKILL.md`.
- Never start a name with `partix-os-`: that prefix is Partix OS's own skills.
- No secrets in a skill, ever. A skill that needs a service uses the project's tools
  (the `tools` MCP server), which hold the credentials.
- Keep a skill small: Partix OS refuses a skill larger than 1 MB or with more than 100 files.

## Third-party skills

### snapcn

Copied verbatim from [snapcndev/snapcn](https://github.com/snapcndev/snapcn) (now
`shadcn-labs/snapcn`), MIT license, at commit `3f09f3a5fa0ee8ef7aea5e0680578471f9fdd339`.
Each folder carries upstream's `LICENSE`; nothing else differs from upstream.

| Here | Upstream path | For |
|---|---|---|
| `skills/snapcn/` | `skills/snapcn/` | Building Remotion videos from snapcn components |
| `skills/interactivity-best-practices/` | `.claude/skills/interactivity-best-practices/` | Remotion animations that stay editable |
| `skills/apple-design/` | `.claude/skills/apple-design/` | Apple-style design and motion for websites |

To refresh: clone the upstream repository at a newer commit, copy these folders again
(keep the `LICENSE` files), update the commit above, and review the diff in a pull request.
Do not edit the copied files here.

### ReUI

`skills/reui/` is ReUI's official agent skill: the bundle at
`https://mcp.reui.io/api/skills/download` (JSON `{version, files}`, the one ReUI's installer
serves), version `68f0e6fa91`, fetched 2026-11-26. ReUI publishes no license file for it; it
was copied with a person's approval.

Every file is as served, except two local changes in `SKILL.md`:

1. The opening note no longer tells agents to re-run ReUI's installer: updates come only
   through this registry and a person's approval.
2. A section `## Reaching ReUI here` after it: ReUI through the `tools` MCP server, the
   license key read from the project's secrets (`~/.partix-secrets/env`, loaded in the
   install command) and kept out of files, and no direct ReUI MCP connection.

To refresh: fetch the URL above into an empty folder outside the repository (never run the
installer), write each `files[].path` under `skills/reui/`, re-apply both changes, update
the version and date here, and review the diff in a pull request. Make no other edits to
these files.
