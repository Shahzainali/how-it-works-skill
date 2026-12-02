# Flow data format

The page reads one object, `window.FLOW`, from `<name>.flow.js`. It's plain JavaScript, so trailing commas and comments are fine.

```js
window.FLOW = {
  project: "Sample Shop",                       // shown in the header
  title: "What happens when you check out?",    // the question this page answers
  mode: "flow",                                 // "flow" (default) or "map"

  lanes: [                                      // 1–3 horizontal bands, top to bottom
    { id: "web",  label: "🌐 React app (browser)" },
    { id: "api",  label: "🖥 Express API (server)" },
    { id: "data", label: "🗄 Database & outside services" },
  ],

  nodes: {                                      // max ~10. col 0–4 (left→right), row 0–1 inside the lane
    checkout: { lane: "web", col: 0, icon: "🛒", title: "Checkout page", sub: "pages/Checkout.jsx" },
    client:   { lane: "web", col: 1, icon: "🔌", title: "API client",    sub: "api/orders.js" },
    route:    { lane: "api", col: 2, icon: "🧭", title: "POST /orders",  sub: "routes/orders.js" },
    db:       { lane: "data", col: 2, icon: "🗄️", title: "PostgreSQL",   sub: "via Prisma" },
  },

  scenarios: [                                  // 1–3. First one = the happy path
    {
      id: "success", label: "✅ Payment succeeds",
      steps: [
        {
          title: "You press “Pay”",
          at: "checkout",                       // box that lights up at the end of the step
          text: "The page calls <code>handlePay()</code> ...",   // 1–3 sentences, simple HTML allowed
          code: {
            file: "frontend/src/pages/Checkout.jsx",
            lines: [[13, "  async function handlePay(cardToken) {"],
                    [14, "    if (items.length === 0) return;"],
                    [null],                     // [null] = "⋮" gap between two parts of a file
                    [21, "    } catch (err) {"]],
            hl: [13],                           // line numbers to highlight
          },
          concepts: [                           // 1–3: [name, plain explanation, optional analogy]
            ["Event handler", "A function that runs when something happens.", "Like a doorbell: press it and something rings."],
          ],
        },
        {
          title: "Send the order",
          hops: [["checkout", "client", "placeOrder()"],          // [from, to, label, tone]
                 ["client", "route", "POST /orders", "data"]],    // played in order as a moving dot
          at: "route",
          text: "...", code: { /* ... */ }, concepts: [ /* ... */ ],
        },
        {
          recap: true, title: "Recap: a successful order",
          takeaways: ["...", "..."],
          quiz: { q: "Why ...?", options: ["...", "...", "..."], answer: 1, why: "Because ..." },
        },
      ],
    },
  ],
};
```

## Step fields

| Field | Meaning |
|---|---|
| `title` | Short, plain: "Charge the card", "Server replies 401" |
| `text` | What happens and why, for a beginner. `<code>`, `<b>`, `<i>` allowed |
| `at` | Box highlighted when the step ends |
| `hops` | Moving dot(s): `[from, to, label?, tone?]`. Tone: `"data"` (purple), `"ok"` (green), `"err"` (red) |
| `tone` | `"ok"` or `"err"` colours the step and its final box |
| `tag` | Optional label instead of "Step", e.g. `"Server"`, `"Done"` |
| `code` | `{ file, lines: [[n, text] or [null]], hl: [n] }`. Lines copied exactly |
| `concepts` | `[[name, explanation, analogy?]]` |
| `recap` | `true` for the last step: `takeaways` + `quiz` (`answer` is the 0-based index) |

## Map mode (`mode: "map"`)

Boxes start hidden and appear as the steps go. Use:
- `reveal: ["pages", "cart"]`: boxes that appear in this step
- `links: [["pages", "cart", "reads"]]`: permanent lines that draw in, with an optional label

A good map has 5–7 steps (one layer each, from what the user sees down to the data), one final step whose `hops` send a request through every layer, then a recap.

## Tips
- Reuse a step in several scenarios by putting it in a `const` first: `const tap = {...};` then `steps: [tap, ...]`.
- Lines curve automatically. To override one: `curves: { "route>db": [cx, cy] }` (in a 1000-wide space).
- Keep labels on hops short (≤ 14 chars) so they fit on the moving dot.
- Every concept you use is collected in the page's 🧠 Concepts panel, so give a concept the same name each time it appears.
