---
name: reui
description: Building app UI with ReUI through the project's tools - shadcn/ui components (data grid, kanban, filters, date selector…), examples, premium blocks, icons and whole-page plans, with API checks, install commands and an audit checklist. Use when a task asks for shadcn or ReUI components, an admin panel, a dashboard, a data table, forms, settings or checkout screens, or icons in a React/Tailwind app.
---

# ReUI

ReUI is a shadcn/ui registry: 27 free components, free examples (`c-*`), premium blocks
and icons, and page templates. Its tools know each item's real API and install command,
so you wire it without guessing props. It ships its own agent skill.

## How to reach it

- It is the app `reui` in the MCP server `tools`.
- Find a tool with `search` (namespace `reui`), read its input with `describe`, then
  `call` it.
- A call's input is `{ accountId, input: { ... } }`. Take `accountId` from `search` every
  time; never write one into a file or a skill.
- A big answer goes to a file: call the tool from the shell with the skill
  `partix-os-tools`, then read the file. Never retype a tool's answer.
- Read ReUI's own guide first with `get_agent_skill` (no topic: the core workflow and the
  topic index; with a topic: that part). Where it is more detailed than this skill,
  follow it.

## Its tools, by job

**Find**
- `search`: start here for any ReUI or shadcn request (components, examples, blocks,
  icons, by type and category).
- `list_components`, `get_examples`, `list_block_groups`, `list_block_categories`,
  `list_example_categories`, `list_icon_categories`: browse.
- `search_icons`: many icon needs in one call.
- `compose_page`: an ordered plan of sections for a whole page, each with the best blocks.
- `get_thumbnail`: a preview image of a block, example or icon, when the choice is visual.

**Read before writing**
- `get_component`: one or more components with their inline API (props, usage).
- `get_block`, `get_example`, `get_icon`: one item's metadata, dependencies and install
  command.
- `validate_usage`: checks the components and props you plan to use against the docs.

**Install and finish**
- `get_project_context`: the `components.json` registry config and license set-up.
- `get_install_command`: the exact shadcn CLI command for the project's package manager.
- `get_audit_checklist`: the checks to run after installing and adapting.

## When to use it, and when not

- **Best for**: application UI on shadcn: dashboards, tables, filters, forms, settings,
  checkout.
- Marketing sections and page templates in React/Tailwind: `jiro-build`. Animated show
  pieces: `cue-components`. Inspiration only: `landingfolio`.

## The usual workflow

1. `get_agent_skill` (once per task).
2. A whole page: `compose_page` first. One piece: `search`.
3. `get_component` (or `get_block` / `get_example`) for the real API.
4. `validate_usage` with the components and props you plan to write.
5. `get_project_context` if the registry is not set up yet, then `get_install_command`
   and run it in the project.
6. Adapt the item to the project (data, copy, the project's tokens), reusing what is
   installed.
7. `get_audit_checklist` and go through it.

## Rules and pitfalls

- Never invent a block or a prop: if `compose_page` lists a section under
  `unavailableSections`, build it from components or say it is missing.
- **The premium license** (`REUI_LICENSE_KEY`) is in the project's environment: the
  install reads it from there. Never print it, copy it into a file, or commit it. Free
  items (the 27 components and `c-*` examples) need no license.
- Blocks need a Pro or Ultimate license, icons need Ultimate. Without it: say so and use
  free items.
- A tool refuses or asks to connect again: say so in one sentence and go on without it.
- A call pauses for approval: show the request to the person and resume it once they
  answer; never repeat the call.
