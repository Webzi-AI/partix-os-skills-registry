---
name: incident-report
description: Writing an incident report after something went wrong in production (an outage, data loss, a bad deploy). Use when asked to write up, document or summarise an incident or a post-mortem.
---

# Writing an incident report

Write it for a person who was not there. Plain words, facts first, no blame.

## Gather first

- When it started, when it was noticed, when it was resolved (times with the time zone).
- What people saw (the symptom), and who or what was affected, with numbers when known.
- What was done, in order, and what finally fixed it.
- The cause, as far as it is known. Say "unknown" rather than guess.

## The report

1. **Summary**: two or three sentences: what happened, the impact, the state now.
2. **Timeline**: one line per event, oldest first.
3. **Impact**: who, how many, for how long; data lost or not.
4. **Cause**: what failed and why it was possible.
5. **What we do next**: each action with an owner and whether it prevents, detects or
   shortens the next one.

Keep it under one page. Link the evidence (logs, pull requests) instead of pasting it.
