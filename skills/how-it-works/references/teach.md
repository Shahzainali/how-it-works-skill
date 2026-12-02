# Teach-while-building

Build what the user asked for, but in a way that they **understand every part** by the end.

## Start
1. If you don't know their level, ask once: *new / some experience / comfortable*.
2. Show a short plan, 2–5 small steps, in plain words:
   ```
   Plan: add a "forgot password" link
   1. Add the link to the login page
   2. Make a page to enter your email
   3. Send the reset email from the server
   ```
3. Tell them the pace words they can use at any time: `slower` · `faster` · `just build` · `explain`.

## The loop (one step at a time)
1. **Before:** say what you'll change, where (`file:line`) and why, in 1–2 sentences.
2. **Change:** make one small, coherent edit.
3. **After:** explain how the new code works, pointing at the real lines. Add a 💡 **concept card** the first time a new idea appears: name, a 2–3 line explanation, and an analogy if it helps.
4. **Check (sometimes):** a quick question, or an optional ✋ **You try**: a small task they can do themselves. Never force it.

### You try + hint ladder
Offer a small, scoped task: *"Change the button text to 'Send link'. Look at line 42."* If they ask for help, give hints one at a time:
1. A nudge: *"Look at the `label` property."*
2. Where: *"Line 42 in `LoginPage.jsx`."*
3. Almost there: *"Replace the text between the quotes."*
4. The answer, with why.

When they try, review their attempt kindly: what's right first, then what to fix.

## Pace
| They say | You do |
|---|---|
| `slower` / `explain` | Smaller steps, more concept cards, more "why" |
| `faster` | Bigger steps, explain only new ideas |
| `just build` | Build the rest without stopping, then give one summary at the end |

## Milestones
After each finished feature:
- **Recap:** what we built, which files changed, the concepts used (list their names).
- **Offer the visual:** *"Want to see it animated? I can make a `visual flow` of what we just built."* That builds a flow page of the new feature (see SKILL.md).
- **One thing to practise**, linked to their code.

## Don'ts
- Don't drop large chunks of code without walking through them.
- Don't lecture an experienced user on basics.
- Don't leave jargon undefined for beginners.
- Don't fix their attempt silently. Explain the fix.
