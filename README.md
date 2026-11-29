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
   license key kept out of files, and no direct ReUI MCP connection.

To refresh: fetch the URL above into an empty folder outside the repository (never run the
installer), write each `files[].path` under `skills/reui/`, re-apply both changes, update
the version and date here, and review the diff in a pull request. Make no other edits to
these files.

### ui-perspective-stills

Based on [pritamux/ui-perspective-shots](https://github.com/pritamux/ui-perspective-shots),
MIT license, at commit `907a4b54cdb197972c0149c8451cc16f246dba58`. `skills/ui-perspective-stills/`
carries upstream's `LICENSE`.

| Here | Upstream path | For |
|---|---|---|
| `skills/ui-perspective-stills/SKILL.md` | `skills/ui-perspective-shots/SKILL.md` | The process and the camera rules for stills |
| `skills/ui-perspective-stills/scripts/` | `skills/ui-perspective-shots/kit/` | Capture, flat check, measure and render scripts, the stage |
| `skills/ui-perspective-stills/examples/` | `examples/` | A static demo app and its project |

This is a local version that makes stills only; videos stay with our other skills and tools.
The changes from upstream:

1. Renamed, so an agent does not pick it for a video; the description says "Not for videos".
2. `kit/` is `scripts/`; `motion.py`, `media/` and upstream's README are left out.
3. `SKILL.md`: a section `## Running it here` (Chromium through `CHROME`, only a test copy on
   `127.0.0.1` with made-up data, no app address in `shots.config.json`, the project folder
   outside every repository); everything about reels, motion, camera moves and video
   removed; a new review-and-render section for stills.
4. `capture.cjs`, `flat.cjs`, `measure.cjs` use `CHROME` as the browser path when it is set.
5. `run.js` publishes only `stillAt(n)`; `render.cjs` renders only `stills <n,…>` (no ffmpeg).
6. The demo's `project.js` keeps only `STILLS` and `FLAT_STATE`; its `shots.config.json`
   uses `127.0.0.1`.

`engine.js`, the demo app and `LICENSE` are as upstream (`engine.js` still holds the
camera-move helpers and two comments that mention reels and videos).

To refresh: clone the upstream repository into an empty folder outside this repository (never
run `npx skills add`), compare its new commit with the one above (`git diff <old> <new>`),
carry the fixes over by hand into the files here, update the commit above, and review the
diff in a pull request.
