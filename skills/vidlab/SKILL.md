---
name: vidlab
description: Generating images, videos, audio, lip-sync and upscales with VidLab through the project's tools, paid from the company's wallet - choose a model, get a price quote, generate once, wait and download. Use when a task asks to generate, create or make an image, a picture, a video, a clip, a voice-over, music, a sound or an animation with AI.
---

# VidLab

VidLab runs AI models that make images, videos and sounds. Every generation **spends the
company's money**. Looking (models, quotes, balance, history) is free.

## How to reach it

- It is the app `vidlab` in the MCP server `tools`.
- Find a tool with `search` (namespace `vidlab`), read its input with `describe`, then
  `call` it.
- A call's input is the tool's own fields, directly (no `accountId`, no `input` wrapper):
  check the signature with `describe`.
- A big answer goes to a file: call the tool from the shell with the skill
  `partix-os-tools`, then read the file. Never retype a tool's answer.
- The app ships its own skill: read it with `skills` (`app: "vidlab"`, `name: "vidlab"`)
  before your first `generate`. This skill keeps its order.

## Its tools, by job

**Free**
- `balance`: what the wallet can still spend.
- `models`: the models as short rows (kind, prices, inputs), filtered by kind (image,
  video, audio, lipsync, upscale…) and words.
- `model`: one model in full: the only input fields it accepts, allowed values, prices.
- `quote`: the exact price of one request, what is held, the expected time, whether the
  wallet covers it.
- `generation`: one job's status, price, error and outputs; waits up to 60 seconds.
- `generations`: recent jobs, newest first. `history`: what was asked for each job.

**Paid**
- `generate`: starts ONE generation.

## When to use it, and when not

- Use it to make new media from a prompt or from reference images.
- Not to find existing pictures or screenshots: that is `landingfolio` (site inspiration)
  or `firecrawl` (the web).

## The usual workflow

1. `models` with the kind you need, then `model` for its params. Send only the fields its
   params list.
2. `quote` the exact request.
3. **Ask a person** with the quoted price (and `balance` if it matters) before you spend.
   Agreement covers that request at that price, not more.
4. `generate` once, with `max_cost_usd` = the quote's `quoted_usd` and a `request_key` of
   your own. The same key returns the same job and never pays twice.
5. `generation` with `wait` until `succeeded` or `failed`. A failed job costs nothing: say
   why, change the request and quote again.
6. Download each output at once (`curl -fsSL -o <file> "<url>"`); a link lasts 6 hours.

## Rules and pitfalls

- **No paid generation without a person's agreement** on the quoted price.
- Never call `generate` in a loop, and never retry it with a new `request_key` while the
  first job may still run: check `generation` or `generations` first.
- Never write an output link into a thread, a commit or a file: it is a signed address.
  Say what you made and where the file is.
- Reference images: a public https address, or a small `data:` URL (under 1.9 MB).
- A tool refuses or asks to connect again: say so in one sentence and go on without it.
- A call pauses for approval: show the request to the person and resume it once they
  answer; never repeat the call.
