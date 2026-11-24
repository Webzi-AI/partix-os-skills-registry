#!/usr/bin/env node
// Checks every skill under skills/ against the rules Partix OS applies when a skill is
// added to its library (AGENTS.md, "Names and files"). No dependencies: plain Node.
// Exit 0 when every skill passes, 1 otherwise, with one line per problem.
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dirname, "..", "skills");
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const PATH_PART = /^[A-Za-z0-9._+-]+$/;
const MAX_FILES = 100;
const MAX_BYTES = 1024 * 1024;
const MAX_DESCRIPTION = 1024;

const problems = [];
const say = (skill, text) => problems.push(`${skill}: ${text}`);

/** Every file of a folder, recursively; links and bad names are reported, not followed. */
function filesOf(skill, dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const shown = relative(join(ROOT, skill), path);
    if (!PATH_PART.test(entry)) say(skill, `bad file name "${shown}"`);
    const stat = lstatSync(path);
    if (stat.isSymbolicLink()) say(skill, `symbolic link "${shown}"`);
    else if (stat.isDirectory()) filesOf(skill, path, out);
    else out.push({ shown, size: stat.size });
  }
  return out;
}

/** The front matter's top-level `key: value` lines (folded values joined). */
function frontMatter(text) {
  const lines = text.replace(/^﻿/, "").split(/\r?\n/);
  if (lines[0] !== "---") return null;
  const end = lines.indexOf("---", 1);
  if (end === -1) return null;
  const fields = {};
  let key = null;
  for (const line of lines.slice(1, end)) {
    const top = /^([A-Za-z_][A-Za-z0-9_-]*):(.*)$/.exec(line);
    if (top) {
      key = top[1];
      const rest = top[2].trim();
      fields[key] = /^[|>][+-]?$/.test(rest) ? "" : rest.replace(/^["']|["']$/g, "");
    } else if (key && /^\s/.test(line)) {
      fields[key] = `${fields[key]} ${line.trim()}`.trim();
    }
  }
  return fields;
}

let skills = [];
try {
  skills = readdirSync(ROOT);
} catch {
  console.error("No skills/ folder.");
  process.exit(1);
}

for (const skill of skills) {
  const dir = join(ROOT, skill);
  if (!lstatSync(dir).isDirectory()) {
    say(skill, "only folders belong in skills/");
    continue;
  }
  if (skill.length > 64 || !NAME.test(skill))
    say(skill, "name must be lowercase letters, digits and single dashes, at most 64");
  if (skill.startsWith("partix-os-")) say(skill, 'the prefix "partix-os-" is reserved');

  const files = filesOf(skill, dir);
  if (files.length > MAX_FILES) say(skill, `${files.length} files (at most ${MAX_FILES})`);
  const bytes = files.reduce((sum, file) => sum + file.size, 0);
  if (bytes > MAX_BYTES) say(skill, `${bytes} bytes (at most ${MAX_BYTES})`);

  let text;
  try {
    text = readFileSync(join(dir, "SKILL.md"), "utf8");
  } catch {
    say(skill, "no SKILL.md");
    continue;
  }
  const fields = frontMatter(text);
  if (fields === null) {
    say(skill, "SKILL.md has no front matter between two --- lines");
    continue;
  }
  if (fields.name !== skill) say(skill, `front matter name "${fields.name ?? ""}" is not the folder's name`);
  if (!fields.description) say(skill, "front matter has no description");
  else if (fields.description.length > MAX_DESCRIPTION)
    say(skill, `description is ${fields.description.length} characters (at most ${MAX_DESCRIPTION})`);
}

if (problems.length > 0) {
  for (const line of problems) console.error(line);
  process.exit(1);
}
console.log(`${skills.length} skill(s) checked: all pass.`);
