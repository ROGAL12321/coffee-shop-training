# Cloud Agent Starter Skill: Demo Coffee Shop

Use this as a fast runbook when a Cloud agent lands in this repository.

## 1) First 2 minutes: setup and access

1. Confirm you are in repo root:
   - `pwd` should end with `/workspace`
   - `git status` should show a valid branch
2. Install dependencies (if needed):
   - `npm install`
3. Check tool access:
   - App login: **not required** (no user auth flow in this app)
   - GitHub CLI (optional for PR/CI read-only checks): `gh auth status`
4. Environment file:
   - `.env` is optional for baseline local run.
   - If needed, start from `.env.example` and keep secrets out of git.

## 2) Runtime and state model (important)

- Router is legacy Next.js Pages Router: `pages/` + `pages/api/`.
- Data is local SQLite in `data/shop.db`, auto-created + seeded on first DB access.
- No production-style feature flag system is wired yet.
  - `.env.example` includes `DEMO_FEATURE_FLAGS`, but current app code does not read it.
  - If a task asks for "feature flag on/off", either:
    - implement a small flag reader in code, or
    - mock the branch in tests directly.

## 3) Start the app (Cloud-friendly)

Recommended:
1. Start dev server: `npm run dev`
2. Open `http://localhost:3000`

If port is busy:
- `npx next dev -p 3001`

Useful reset commands:
- Fresh DB state: `rm -f data/shop.db`
- Fresh cart state (browser): clear `localStorage` key `cursor_demo_cart_id_v1`

## 4) Testing workflows by codebase area

### A. Domain + persistence (`lib/`)

When to use:
- Changes in `lib/products.ts`, `lib/helpers.ts`, sorting logic, DB helper code.

Minimum workflow:
1. Run focused tests first:
   - `npm test -- lib/products.test.ts lib/helpers.test.ts`
2. If DB/query behavior changed, run a manual API smoke:
   - `curl -sS http://localhost:3000/api/products | jq '.products | length'`
3. Run quality gate before handoff:
   - `npm run lint`
   - `npm test`

### B. HTTP API (`pages/api/`)

When to use:
- Changes in `pages/api/products.ts`, `pages/api/products/[id].ts`, `pages/api/cart.ts`, `pages/api/checkout.ts`.

Minimum workflow (dev server running):
1. Products list:
   - `curl -i http://localhost:3000/api/products`
   - Expect `200` and JSON with `products`.
2. Product details:
   - `curl -i http://localhost:3000/api/products/1`
   - Expect `200` for valid id, `400` for invalid id.
3. Cart flow:
   - `curl -i "http://localhost:3000/api/cart?cartId=smoke"`
   - `curl -i -X PUT "http://localhost:3000/api/cart?cartId=smoke" -H "Content-Type: application/json" -d '{"productId":1,"qty":2}'`
   - Expect item list with qty update.
4. Checkout validation:
   - `curl -i -X POST http://localhost:3000/api/checkout -H "Content-Type: application/json" -d '{"email":"bad","cartId":"smoke"}'`
   - Expect `400` for invalid email.

Then run:
- `npm run lint`
- `npm test`

### C. UI pages and components (`pages/*.tsx`, `components/`)

When to use:
- Any user-visible UI change, especially product list/cart/checkout flows.

Manual smoke workflow:
1. Open `/` and verify products render.
2. Add an item to cart and verify cart count in top nav changes.
3. Open `/cart`, edit quantity, verify total updates.
4. Go to `/checkout`, submit valid email, confirm success state with order id.
5. If touching product details view (`/[id]`), verify description HTML still renders as expected.

Automation follow-up:
- `npm run lint`
- `npm test`

### D. Training-only security surfaces (`TRAINING:` markers)

Files:
- `pages/api/training-search.ts` (intentional SQLi demo)
- `components/TaskDescriptionHtml.tsx` (intentional unsafe HTML rendering demo)

Workflow rules:
1. Treat as local/training-only behavior.
2. Do not deploy or extend unsafe behavior.
3. If editing these, run targeted manual verification only in local dev, then run:
   - `npm run lint`
   - `npm test`

## 5) Common Cloud-agent execution pattern

Use this default sequence for most tasks:
1. `git checkout -b cursor/<short-task-name>`
2. Implement smallest safe change.
3. Run targeted tests for touched area.
4. Run `npm run lint` + `npm test` before final handoff.
5. Include exact commands + outputs in your summary.

## 6) Keep this skill current (lightweight process)

Whenever a new "testing trick" or runbook fix is discovered:
1. Add a short bullet under the relevant area above (A/B/C/D).
2. Keep it concrete: command, expected result, and when to use it.
3. If it is cross-cutting (affects all tasks), add it to sections 1-3.
4. In the PR description, include a `Skill update:` note with:
   - what changed,
   - why it was needed,
   - where it was added in this file.

Target style: short, executable, no theory-heavy text.
