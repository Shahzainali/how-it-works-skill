---
name: how-it-works
description: Explains how code works with animated, step-by-step visual pages traced from the user's real project, and teaches while building. Use when the user asks how a project, feature or piece of code works ("how does login work?", "explain this project", "walk me through checkout"), asks for a visual, diagram, flow or architecture map of their code, says "visual flow", "visual map", "tour" or "mentor", or wants to learn while you build ("teach me while you add X", "I'm learning", "explain as you go").
---

# How It Works

Help people **see and understand** their own code. Three things:

| The user says | Do this |
|---|---|
| "how does X work?", `visual flow X` | **Animated flow**: trace feature X through the code and build a flow page |
| "how does this project fit together?", `visual map` | **Architecture map**: build an animated map page of the whole project |
| `tour`, "explain this project" (quick, no file) | **Tour**: short text explanation in chat, then offer a visual |
| "teach me while you build X", `teach X`, "explain as you go" | **Teach-while-building**: read [references/teach.md](references/teach.md) |
| `mentor` (or anything vague) | Ask their level once, then offer: 1. Visual flow 2. Visual map 3. Tour 4. Teach |

## Golden rules

1. **Real code only.** Read every file you show. Copy code lines exactly, with their real line numbers. Never invent a step, a file or a line. If you can't find how something works, say so.
2. **Plain English first.** Explain every term the first time it appears. Match the user's level: if unknown and it matters, ask once: *"How comfortable are you with <stack>: new, some experience, or comfortable?"*
3. **Small and focused.** One feature per flow, 5–12 steps, at most 10 boxes. Big project? Make several small pages, not one giant one.
4. **Ask before writing files.** Pages go in a `how-it-works/` folder in the project.

## Making a visual page (flow or map)

### 1. Trace
- **Flow:** start where the user acts (button handler, CLI command, incoming request) and follow each call: file → function → next file, through to the database or external service and back. Note what can go wrong along the way (errors, validation, auth); each real failure branch can become a scenario.
- **Map:** list the main parts (UI, API, services, data, external services) and how they connect. Use the folder structure, entry points and imports.
- Use `grep -n` or Read with line numbers so every line number is exact.

### 2. Plan the boxes
- Group boxes into **lanes** (e.g. "Browser", "Server", "Database & services"), 1–3 lanes.
- Place each box at `col` 0–4 (left → right in the order things happen) and `row` 0–1 inside its lane.
- Each box: short title (≤ 18 chars) + `sub` = the file or folder it represents.

### 3. Write the steps
Each step = one hop or action, with: a title, 1–3 sentences of plain English, the real code (3–12 lines, key lines highlighted), and 1–3 **concept cards** (`[name, simple explanation, optional analogy]`). Add a scenario for each real failure path you found (max 3 scenarios). End every scenario with a **recap**: 2–4 takeaways + one quiz question.

The data format, with an example, is in [references/flow-format.md](references/flow-format.md). Read it before writing data.

### 4. Build the page
In the user's project:
```bash
mkdir -p how-it-works
cp "<this skill's folder>/assets/template.html" how-it-works/<name>.html
```
Then write `how-it-works/<name>.flow.js` containing `window.FLOW = { ... };`. The page loads the `.flow.js` file with the same name automatically, so never edit the template.
- Name files by feature: `login-flow`, `checkout-flow`, `map`.
- If Node is available, check the data: `node --check how-it-works/<name>.flow.js`
- Open it: `open` (macOS), `xdg-open` (Linux), `start ""` (Windows).
- **No file system** (e.g. claude.ai): output one HTML file: the template with `<script>window.FLOW = {...};</script>` inserted just before its main `<script>` tag.

### 5. Hand over
Tell the user in 2–3 lines what the flow shows, the file path, and the controls (▶ / Space to play, ← → to step). Offer one next step: another scenario, another feature, or "teach me".

## Tour (chat only)
Keep it to one screen:
1. One-line summary of what the project is and its stack.
2. A small ASCII diagram of the main parts.
3. Key places as `file:line` (entry point, main folders, config).
4. How to run it (only commands you found in the repo).
5. **Key takeaways** (2–3 bullets), then offer: *visual map · visual flow <feature> · teach*.
