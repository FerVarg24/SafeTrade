# Backlog published on claims (uak plan)

Append-only; added to .uak/TASKS.md from main. Why: adding tasks never waits for a PR.

## ST-015 · e2e no hidrata: Next 16 bloquea /_next dev desde 127.0.0.1; añadir allowedDevOrigins ['127.0.0.1'] en next.config.ts (o baseURL localhost en playwright.config.ts) (follow-up of ST-001)

- **Type:** follow-up
- **Priority:** P1
- **Depends on:** ST-001
- **Follow-up of:** ST-001
- **Paths:** package.json, package-lock.json, next.config.ts, tsconfig.json, eslint.config.mjs, postcss.config.mjs, playwright.config.ts, next-env.d.ts, README.md, vercel.json, .github/workflows/, .uak/bin/smoke-project, public/robots.txt, tests/smoke.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - e2e no hidrata: Next 16 bloquea /_next dev desde 127.0.0.1; añadir allowedDevOrigins ['127.0.0.1'] en next.config.ts (o baseURL localhost en playwright.config.ts)
- **Verify:** `npm run lint && npm run build && npx playwright test tests/smoke.spec.ts`

## ST-016 · next.config.ts allowedDevOrigins ['127.0.0.1']: Next 16 blocks /_next dev resources from 127.0.0.1, so pages never hydrate under Playwright (follow-up of ST-001)

- **Type:** follow-up
- **Priority:** P1
- **Depends on:** ST-001
- **Follow-up of:** ST-001
- **Paths:** package.json, package-lock.json, next.config.ts, tsconfig.json, eslint.config.mjs, postcss.config.mjs, playwright.config.ts, next-env.d.ts, README.md, vercel.json, .github/workflows/, .uak/bin/smoke-project, public/robots.txt, tests/smoke.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - next.config.ts allowedDevOrigins ['127.0.0.1']: Next 16 blocks /_next dev resources from 127.0.0.1, so pages never hydrate under Playwright
- **Verify:** `npm run lint && npm run build && npx playwright test tests/smoke.spec.ts`
