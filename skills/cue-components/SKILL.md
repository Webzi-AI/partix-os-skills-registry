---
name: cue-components
description: Finding and using Cue website components through the project's tools - animated, ready-made UI pieces (heroes, pricing cards, buttons, backgrounds, text effects) delivered with their exact source code or AI prompt. Use when a task asks for an animated or eye-catching website component, a section idea for a landing page, "what should go on my site", or whether Cue has something like a screenshot.
---

# Cue website components

Cue is a library of polished, often animated website components. Each one comes with its
exact source code and/or an AI prompt, its stack and the packages to install. Some are
free; Cue+ components need a plan, and a monthly plan opens them with limited unlocks.

## How to reach it

- It is the app `cuewebsitecomponents` in the MCP server `tools`.
- Find a tool with `search` (namespace `cuewebsitecomponents`), read its input with
  `describe`, then `call` it.
- A call's input is `{ accountId, input: { ... } }`. Take `accountId` from `search` or
  `describe` every time; never write one into a file or a skill.
- A component's code is a big answer: fetch it from the shell with the skill
  `partix-os-tools` so it lands in a file whole. Never retype it.

## Its tools, by job

- `account_status`: whether Cue+ is connected, the plan, and monthly unlocks left.
- `search_components`: search by what is wanted ("pricing card", "gradient button").
- `suggest_components`: for "what should go here / on my site?".
- `find_similar`: the person shares a screenshot; describe it and find close matches.
- `whats_new`: the latest components. `list_categories`: categories with counts.
- `get_preview`: a component's thumbnail and hover-video link, to see it or show it.
- `get_component`: the exact source code and/or prompt, stack and packages.
- `unlock_component`: opens one Cue+ component for this billing cycle, using one of the
  month's unlocks.

## When to use it, and when not

- **Best for**: animated, eye-catching pieces with ready code (a hero effect, a fancy
  card, a text animation).
- Whole React/Tailwind sections and full templates: `jiro-build`.
- Inspiration from real sites (screenshots, no code): `landingfolio`.
- App UI, dashboards and forms on shadcn: `reui`.

## The usual workflow

1. `account_status` once, to know what is open.
2. `search_components` or `suggest_components` (or `find_similar` for a screenshot).
3. `get_preview` for the candidates; show or describe them before choosing.
4. `get_component` for the chosen one. Place it where asked and install its packages.

## Rules and pitfalls

- **Use the component as shipped**: do not restyle, convert or rewrite it; the person
  customises it later. A different stack than the project's: say so before you place it.
- **`unlock_component` spends a monthly unlock**: ask a person first with `brief`, saying
  which component and how many unlocks are left (from `account_status`).
- A locked component's `get_component` says what is needed to open it: report that,
  do not work around it.
- A tool refuses or asks to connect again: say so in one sentence and go on without it.
- A call pauses for approval: show the request to the person and resume it once they
  answer; never repeat the call.
