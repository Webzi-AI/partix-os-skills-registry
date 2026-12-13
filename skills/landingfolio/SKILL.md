---
name: landingfolio
description: Getting landing-page design inspiration from LandingFolio through the project's tools - real screenshots of sections from live sites (hero, pricing, features, testimonials, footer…), full inspiration pages and OG share images, plus a link for a person to hand-pick favourites. Use when a task asks for design inspiration, references or examples of a landing page or a section, how other sites do a hero or pricing, or OG / social share images.
---

# LandingFolio

LandingFolio is a gallery of real landing pages, cut into sections by category and
layout. It gives **screenshots for inspiration, not code**. A person can hand-pick
favourites, and has a private collection of saved sections.

## How to reach it

- It is the app `landingfolio` in the MCP server `tools`.
- Find a tool with `search` (namespace `landingfolio`), read its input with `describe`,
  then `call` it.
- A call's input is the tool's own fields, directly (no `accountId`, no `input` wrapper):
  check the signature with `describe`.
- A big answer goes to a file: call the tool from the shell with the skill
  `spacework-tools`, then read the file. Never retype a tool's answer.

## Its tools, by job

**Browse and search**
- `list_categories`: the categories (hero, pricing, testimonials…) with counts and
  layouts, plus themes.
- `search_components`: plain-words search ("centered hero", "dark pricing 3 tiers").
- `get_components`: the newest screenshots of a category, 12 per page, optionally by
  layout.
- `get_inspiration_page`: one full page by its slug, to build from as a whole.
- `get_og_images`: real OG share images, 12 per page.

**Let a person choose**
- `pick_components`: a link the person opens to pick up to 10 components by eye.
- `get_components_by_id`: the picked components, from the code the person pastes back (or
  ids from their collection).

**The person's private collection**
- `list_my_components`: what they saved.
- `add_component`, `delete_component`: save or remove a section.

## When to use it, and when not

- **Best for**: seeing how real sites lay out a section, before designing or building it.
- Code to build from: `jiro-build` (React/Tailwind blocks), `cue-components` (animated
  pieces), `reui` (shadcn app UI).

## The usual workflow

1. `list_categories` (once) to get the right category and layout names.
2. `search_components` or `get_components` for that category; look at the screenshots.
3. When the choice is the person's: `pick_components`, share the link with `brief`, then
   `get_components_by_id` with the code they paste back.
4. Build the section in the project's own stack and style, taking the layout idea, not a
   copy of the site.

## Rules and pitfalls

- Screenshots are other companies' designs: use them for layout and ideas; do not copy
  their text, logos or images into the project.
- `add_component` and `delete_component` change the person's own collection: only when a
  person asks for exactly that.
- A tool refuses or asks to connect again: say so in one sentence and go on without it.
- A call pauses for approval: show the request to the person and resume it once they
  answer; never repeat the call.
