# Lessons (uak learn)

Append-only. Format: - N | epoch | agent | task | paths | text. `uak recall` and `uak next` show the ones for your paths.

- 1 | 1796353927 | fer-1 | ST-001 | package.json,package-lock.json,next.config.ts,tsconfig.json,eslint.config.mjs,postcss.config.mjs,playwright.config.ts,next-env.d.ts,README.md,vercel.json,.github/workflows/,.uak/bin/smoke-project,public/robots.txt,tests/smoke.spec.ts | Next.js is 16.5 (Tailwind v4 via @tailwindcss/turbopack, no postcss config; LayoutProps<'/'> global type) · src/app, next.config.ts · read node_modules/next/dist/docs/ before using an API from memory
- 2 | 1796356555 | fer-2 | ST-004 | src/app/page.tsx,src/app/vender/,src/components/vender/,src/components/inicio/,src/app/t/[id]/page.tsx,tests/vender.spec.ts | e2e: clics sin efecto / form hace GET nativo · Next 16 dev bloquea /_next desde 127.0.0.1 (log: Blocked cross-origin request) · hasta el followup de ST-001, probar con baseURL localhost
- 3 | 1796356567 | fer-1 | ST-005 | src/app/verificar/,src/components/verificar/,tests/verificar.spec.ts | Next 16 dev blocks /_next resources requested from 127.0.0.1 (Playwright baseURL): the page renders but never hydrates, forms submit as plain GET · next.config.ts / playwright.config.ts · until the ST-001 followup lands, test.use({ baseURL: localhost }) in your spec
