# How It Works

**See how your code works: animated.**

A Claude skill that traces a feature through your real code and turns it into an animated, step-by-step page you can play, pause and learn from. It can also teach you while it builds.

Ask *"how does checkout work?"* and you get this:

![Demo: animated checkout flow](examples/demo.gif)

▶ **Live demos:** [Checkout flow](https://shahzainali.github.io/how-it-works-skill/examples/demo-checkout.html) · [Architecture map](https://shahzainali.github.io/how-it-works-skill/examples/demo-map.html)
<sub>Both are built from the small [sample shop app](examples/sample-shop) in this repo.</sub>

---

## What you get

- **Animated flows:** watch a request travel through your app, box by box, with the real line of code highlighted at each step.
- **Scenarios:** replay the same feature when things go wrong (card declined, not logged in, out of stock...).
- **Architecture map:** your whole project drawn piece by piece, from what users see down to the database.
- **Concept cards:** the ideas behind the code (async, middleware, transactions...) explained simply, right where they appear.
- **Quick quiz:** one question at the end of each flow to check you understood.
- **Teach-while-building:** Claude builds a feature with you in small steps, explaining each one.
- **Real code only:** every box and line comes from a real `file:line` in your project. Nothing is made up.

Works with any language or framework. Pages are plain HTML: they work offline, and you can share them with your team.

## Install

**Claude Code (plugin):**
```
/plugin marketplace add Shahzainali/how-it-works-skill
/plugin install how-it-works@how-it-works
```

**Claude Code (manual):** copy `skills/how-it-works` into `~/.claude/skills/`.

**claude.ai / Claude Desktop:** zip the `skills/how-it-works` folder, then go to *Settings → Capabilities → Skills* and upload it.

## Use

Open your project and just ask:

| You say | You get |
|---|---|
| `how does login work?` or `visual flow login` | An animated flow of that feature |
| `visual map` | An animated map of the whole project |
| `tour` | A quick explanation in chat, no file |
| `teach me while you add a signup page` | Teach-while-building mode |
| `mentor` | A menu with all of the above |

Claude asks before saving anything. Pages go into a `how-it-works/` folder in your project:

```
my-project/
└── how-it-works/
    ├── login-flow.html       ← open this
    ├── login-flow.flow.js    ← the traced steps (keep it next to the .html)
    ├── map.html
    └── map.flow.js
```

## Teach-while-building

```
You:     teach me while you add a "forgot password" link

Claude:  Plan (3 small steps):
         1. Add the link to the login page
         2. Make a page to enter your email
         3. Send the reset email from the server
         Say "slower", "faster" or "just build" any time.

         Step 1: I'll add a <Link> under the login button (LoginPage.jsx:42).
         💡 Concept: a Link changes the page without reloading the app...
         ✋ You try (optional): change the link text to "Reset it". Ask for a hint any time.
```
When a feature is done, Claude offers to turn it into an animated flow so you can watch what you just built.

## In the page

| Control | Action |
|---|---|
| ▶ / `Space` | Play / pause |
| ◀ ▶ / `←` `→` | Step back / forward |
| `0.5×` `1×` `2×` | Speed |
| Scenario chips | Switch between the success and error paths |
| 🧠 Concept chips | Open an explanation, jump to where it appears |

Light and dark mode, phone friendly, and respects *reduce motion* settings. Every step has its own link (e.g. `#declined/7`) for sharing.

## Good for

- **Learners and vibe coders:** finally understand the app the AI built for you.
- **Juniors:** learn a new codebase in minutes, not weeks.
- **Teams:** share onboarding pages with new developers.

## How it works (inside)

The skill ([`SKILL.md`](skills/how-it-works/SKILL.md)) tells Claude how to trace a feature and write the steps as data ([format](skills/how-it-works/references/flow-format.md)). One shared [template](skills/how-it-works/assets/template.html) turns that data into the animated page, so every page looks and works the same.

## Contributing

Issues and pull requests are welcome, especially example flows from other languages and frameworks.

## License

[MIT](LICENSE)
