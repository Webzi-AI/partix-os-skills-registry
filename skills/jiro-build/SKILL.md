---
name: jiro-build
description: Finding and using Jiro Build components and templates through the project's tools - a library of 1000+ production-ready React and Tailwind marketing blocks, UI components and full-page templates, fetched as agent-ready prompts. Use when a task asks for a React/Tailwind section or block (hero section, features, pricing, testimonials, footer, navbar), a landing page or website template, or a page for a given industry.
---

# Jiro Build

Jiro Build is a library of production-ready React and Tailwind components and full-page
templates. Search returns metadata and previews; fetching a component returns an
agent-ready prompt payload to build it from. Fetches count against a daily quota, and
premium items need a premium plan.

## How to reach it

- It is the app `jirobuildwebsitecomponents` in the MCP server `tools`.
- Find a tool with `search` (namespace `jirobuildwebsitecomponents`), read its input with
  `describe`, then `call` it.
- A call's input is `{ accountId, input: { ... } }`. Take `accountId` from `search` or
  `describe` every time; never write one into a file or a skill.
- A template's payload is a big answer: fetch it from the shell with the skill
  `partix-os-tools` so it lands in a file whole. Never retype it.

## Its tools, by job

- `search_components`: ranked matches by free text and style filters (category, tags,
  industries…), with a thumbnail and a live preview page each; no code. Omit the query to
  browse by popularity. A wrong category returns the list of valid ones.
- `get_component`: the prompt payload of one component or template, by its slug. Long
  ones come in parts (`parts_total` above 1): call again with `part` 2, 3… and join them in
  order.
- `get_usage`: the plan and today's usage of each quota bucket (marketing blocks, UI
  components, templates), and whether premium is open.

## When to use it, and when not

- **Best for**: React/Tailwind marketing blocks and whole page templates, also by industry.
- Animated show pieces with exact code: `cue-components`.
- Inspiration from real sites (screenshots, no code): `landingfolio`.
- App UI, dashboards and forms on shadcn: `reui`.

## The usual workflow

1. `search_components` with the section and the style or industry wanted.
2. Look at the thumbnails or preview pages; choose one (show the options when the choice
   is the person's).
3. `get_usage` when you will fetch several, or a premium item.
4. `get_component` by slug (all parts), then build it into the project, matching its
   stack and conventions.

## Rules and pitfalls

- Every **new** component fetched counts against today's quota; fetching the same one
  again the same day is free. Choose before you fetch; do not fetch candidates "to look".
- A premium item without a premium plan, or a used-up quota: say so and offer another
  item; do not work around it.
- Join every part of a long payload before you use it.
- A tool refuses or asks to connect again: say so in one sentence and go on without it.
- A call pauses for approval: show the request to the person and resume it once they
  answer; never repeat the call.
