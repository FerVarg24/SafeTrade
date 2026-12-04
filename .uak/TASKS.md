# TASKS · stateless backlog

State lives on the `claims` branch (`uak status`); this file holds only tasks. IDs are `ST-NNN`.
Priority is `P0/P1/P2`. Type is `setup/contract/spike/feature/bug/integration/demo/docs`. Check the graph with `uak graph`.

Read before any task: `IDEA.md` (scope; §9 says what is real and what is simulated) and `fuente/requerimientos.md`
(what the project document promises, with the exact on-screen texts). UI copy is Spanish (Mexico). No backend.

Routes (one folder per task, so claims stay disjoint):
`/` inicio · `/vender` crear trato y enlace · `/t/[id]` entrada del enlace · `/verificar` identidad ·
`/t/[id]/match` · `/t/[id]/punto` · `/t/[id]/custodia` · `/t/[id]/entrega` · `/t/[id]/comprobante` ·
`/historial` · `/perfil` · `/presentador`.

## ST-001 · The Next.js app runs, builds and deploys empty

- **Rubric / Spec:** C1 · `.uak/stacks/nextjs/STACK.md`
- **Type:** setup
- **Priority:** P0
- **Estimate:** 40 min
- **Depends on:** None
- **Paths:** package.json, package-lock.json, next.config.ts, tsconfig.json, eslint.config.mjs, postcss.config.mjs, playwright.config.ts, next-env.d.ts, README.md, vercel.json, .github/workflows/, .uak/bin/smoke-project, public/robots.txt, tests/smoke.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - Next.js App Router + TypeScript + Tailwind + ESLint with `src/` and the `@/*` alias, npm. Every dependency the plan needs is in `package.json` from the start: `leaflet`, `react-leaflet`, `@types/leaflet`, `qrcode.react`, `motion`, `@phosphor-icons/react`; dev: `@playwright/test`, `tsx`.
  - `npm run test:unit` runs `tsx --test 'src/**/*.test.ts'` (unit tests use `node:test` and `node:assert/strict`).
  - `playwright.config.ts` starts the app itself (`webServer`: `npm run dev -- -p ${UAK_PORT:-3000}`, `baseURL` on that port, reuse an existing server), projects at 1280×720 and 390×844, `reducedMotion: 'reduce'`.
  - Leave `src/app/layout.tsx`, `src/app/page.tsx` and `src/app/globals.css` as the minimal files create-next-app writes (the design lock ST-003 owns them next; do not style them).
  - `bash .uak/bin/uak deploy --write` adds the Vercel config; README in Spanish: what SafeTrade is in 2 lines, `npm ci`, `npm run dev`, and that payments and identity checks are simulated.
  - One task on purpose: every path is a config file the scaffold writes once; splitting it would leave the app unable to build.
  - `bash .uak/bin/uak init-smoke --command "bash .uak/bin/design-lint && npm ci --prefer-offline --no-audit --no-fund --loglevel=error && npm run lint && npm run build"` and `bash .uak/bin/smoke` exits 0.
- **Test-First:** no (scaffold and config; `tests/smoke.spec.ts` only checks the home page answers 200)
- **Verify:** `npm run lint && npm run build && npx playwright test tests/smoke.spec.ts`
- **Next step:** create-next-app refuses a non-empty folder: run it in a temp folder (`npx create-next-app@latest /tmp/st-app --ts --app --eslint --tailwind --src-dir --import-alias "@/*" --use-npm --yes`), copy its files here without overwriting `.gitignore` (merge the lines), then `npm install` the list above.

## ST-002 · The trade contract: states, demo data, fees and two-tab sync

- **Rubric / Spec:** C1, C3 · `IDEA.md` §5-6, `fuente/requerimientos.md`
- **Type:** contract
- **Priority:** P0
- **Estimate:** 60 min
- **Depends on:** None
- **Paths:** src/lib/trade/
- **Freeze-Allowed:** no
- **Acceptance:**
  - `src/lib/trade/types.ts`: `Usuario`, `Trato`, `PuntoSeguro`, `Comprobante`, `EstadoTrato` = `borrador | verificado | match | punto | custodia | liberado | devuelto`, `Rol` = `vendedor | comprador`.
  - `machine.ts`: pure functions for every transition (`verificar`, `confirmarMatch(rol)`, `confirmarPunto(puntoId, horario)`, `pagar`, `liberar`, `rechazar(motivo)`). The match only completes when both roles confirmed; the payment is refused before a point is confirmed; `liberar` and `rechazar` only from `custodia`. An invalid transition throws an error with a Spanish message.
  - `fees.ts`: `calcularComprobante(trato, plan)`: 7.4% rounded to cents, `$0` with `plus`; `formatoMXN(1200)` → `$1,200.00 MXN`. `nuevoId()` → `ST-` + 5 digits.
  - `seed.ts`: Gael Arizmendi (vendedor, Tláhuac, verified, plan `comision`), Daniela (compradora, Coyoacán, not verified), the trade "Sudadera estampada edición Metro CDMX" for $1,200.00, and 12 real public places in CDMX (plazas, Metro stations above ground, police modules, C5-covered zones) with real coordinates, address and type, most of them between Tláhuac and Coyoacán.
  - `routing.ts`: `puntosSugeridos(origenA, origenB, n)`: the geographic midpoint and the n nearest safe points ordered by distance, with the distance in km for each party.
  - `store.ts`: a `localStorage` store (key `safetrade:v1`) with `useTrato(id)`, `useTratos()`, `useUsuario(id)`, `reiniciarDemo()`; a write in one tab reaches the other through the `storage` event. `useActor()` reads the acting role of this tab from `sessionStorage`, set by `?como=vendedor|comprador`.
  - Only `store.ts` touches the browser; the other files are pure and tested.
- **Tests:** match_completes_only_when_both_roles_confirm, payment_is_refused_before_a_safe_point_is_confirmed, fee_is_7_4_percent_and_zero_with_plus, release_and_refund_only_from_custody, suggested_points_are_ordered_by_distance_to_the_midpoint
- **Verify:** `npx --yes tsx --test src/lib/trade/*.test.ts`
- **Next step:** write `src/lib/trade/machine.test.ts` and `fees.test.ts` with `node:test`, see them fail (`uak red ST-002`), then `types.ts`, `machine.ts`, `fees.ts`.

## ST-003 · Design lock: one direction, tokens, UI kit, shell and three locked screens

- **Rubric / Spec:** C2 · `IDEA.md` §0, `.claude/commands/uak-design-lock.md`
- **Type:** feature
- **Priority:** P0
- **Estimate:** 2 h
- **Depends on:** ST-001
- **Uses contract:** ST-002
- **Paths:** DESIGN.md, src/app/globals.css, src/app/layout.tsx, src/components/ui/, src/app/t/[id]/layout.tsx, src/app/design-lock/, public/design-lock/, public/brand/, src/app/icon.svg
- **Freeze-Allowed:** no
- **Acceptance:**
  - One task on purpose: the design lock owns the whole look (tokens, kit, shell, locked screens), so no screen improvises styles.
  - Run `/uak-design-lock`. The human (Fer) picks the direction by looking at the captures; never from a sentence. The references are the four products in `IDEA.md` §0, not the Gemini mockups in `fuente/mockups/` (those only say what each screen contains).
  - `IDEA.md` §0 overrides the genome: no gradient anywhere (logo included), no glow, no glass, no decorative world-map backgrounds, no emoji, no invented numbers. A `glass` gene is built as hairline surfaces; a `light paper` gene keeps the dark base. Add these to the "AI tells we refuse" of `DESIGN.md`.
  - Brand: the logo redrawn as a flat two-tone SVG (`#0D4A92` cobalt, `#10807A` turquoise, adjusted for contrast on dark) at `public/brand/logo.svg` and as the favicon `src/app/icon.svg`; dark mode; one turquoise accent for the primary action only; tabular figures for amounts.
  - `DESIGN.md` complete (`uak lint` passes), tokens in `src/app/globals.css`, UI kit in `src/components/ui/` (AppShell, NavBar, PageHeader, PageLayout, Button, Surface, Chip, Stat, the "Identidad Verificada" badge, the trade status chip, Stepper, MoneyAmount), each with sm/md sizes.
  - Shell in `src/app/layout.tsx`: the logo on every view, nav to Inicio, Vender, Historial and Perfil, and the single "Modo demostración" badge. `src/app/t/[id]/layout.tsx`: the trade side panel with the steps (Identidad, Match, Punto seguro, Custodia, Entrega) like figure 1.3 shows, a bottom bar at 390.
  - Three locked screens built with the kit at `src/app/design-lock/` (sample data, not wired to the store): the map with its panel (wow), the identity form (flow), the custody ticket with its QR (detail). Captured at 1280 and 390 into `public/design-lock/screens/`. The DESIGN.md table has one row per route listed at the top of this file.
  - The winning landing variant becomes the home of the app in ST-004 (not a marketing page): record its path in `DESIGN.md`.
  - `design-critic` verdict SHIP on the three screens; then `bash .uak/bin/uak decision ST-003 --option "Direction <n>" --why "<Fer's pick>" --reversible no --authorized yes --class scope`.
- **Test-First:** no (visual direction and design system; judged by the human pick and design-critic)
- **Verify:** `test -s DESIGN.md && ls public/design-lock/screens/*-1280.png && bash .uak/bin/uak lint && npm run build`
- **Next step:** `/uak-design-lock`, step 1: read `IDEA.md` §0-4 and capture the four reference products at 1280×720 into `public/design-lock/refs/`.

## ST-004 · Home and the seller's safe-trade link (RF1)

- **Rubric / Spec:** C1, C3 · RF1 in `fuente/requerimientos.md`
- **Type:** feature
- **Priority:** P0
- **Estimate:** 60 min
- **Depends on:** ST-001, ST-002, ST-003
- **Paths:** src/app/page.tsx, src/app/vender/, src/components/vender/, src/components/inicio/, src/app/t/[id]/page.tsx, tests/vender.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - One task on purpose: the home, the link and the link's entry are the first minute of the demo and share one flow.
  - Home (`/`): rebuilt from the winning landing variant with `landing-story`: the one line of `IDEA.md` §1, the six steps, the SSC fact of §10 with its source, and one action, "Crear trato seguro". Recipe: flow · Hero: the "Crear trato seguro" action next to a real capture of the custody ticket.
  - `/vender`: Gael (already verified) fills concept and amount (prefilled with the demo trade), then sees the summary and the link `…/t/ST-XXXXX?como=comprador` with "Copiar enlace" (Clipboard API, visible confirmation) and share shortcuts for WhatsApp and Instagram. Recipe: flow · Hero: the link with its copy button.
  - `/t/[id]`: opening the link sends the buyer to `/verificar?t=ID` when not verified, else to the step the trade is in. An unknown ID shows a clear Spanish empty state with a way back.
  - Loading, empty and error states; works at 1280 and 390.
- **Tests:** seller_creates_a_trade_and_copies_its_link, opening_the_link_as_buyer_goes_to_identity_check, unknown_trade_id_shows_an_empty_state
- **Verify:** `npx playwright test tests/vender.spec.ts`
- **Next step:** write `tests/vender.spec.ts` with the three tests, `uak red ST-004`, then `src/app/vender/page.tsx`.

## ST-005 · Identity check with the "Identidad Verificada" badge (RF2, simulated)

- **Rubric / Spec:** C1, C3 · RF2 in `fuente/requerimientos.md`
- **Type:** feature
- **Priority:** P0
- **Estimate:** 60 min
- **Depends on:** ST-001, ST-002, ST-003
- **Paths:** src/app/verificar/, src/components/verificar/, tests/verificar.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - Copies the locked identity screen. Recipe: flow · Hero: the form with its steps.
  - Steps: Nombre Completo and CURP (18-character format check with a Spanish error) → photo of the INE or passport (file input with preview, no OCR) → liveness check (an animated capture frame; never opens the camera) → "Identidad Verificada".
  - Any well-formed data verifies after a short simulated check. The CURP is masked on later screens. With `?t=ID` it continues to that trade's Match.
  - Keyboard operable, visible focus, labels on every field.
- **Tests:** a_malformed_curp_shows_a_spanish_error, completing_the_steps_shows_the_verified_badge, with_a_trade_id_it_continues_to_the_match
- **Verify:** `npx playwright test tests/verificar.spec.ts`
- **Next step:** write `tests/verificar.spec.ts`, `uak red ST-005`, then `src/app/verificar/page.tsx`.

## ST-006 · Match room: both parties confirm (RF3)

- **Rubric / Spec:** C1, C3 · RF3 in `fuente/requerimientos.md`
- **Type:** feature
- **Priority:** P0
- **Estimate:** 50 min
- **Depends on:** ST-001, ST-002, ST-003
- **Paths:** src/app/t/[id]/match/, src/components/match/, tests/match.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - Each side sees the other party's verified photo, name and badge, the item concept and the agreed amount, and a "Confirmar Match" button. The screen shows who has confirmed; the Match completes only when both did, and both tabs move on to the safe point by themselves (store sync).
  - Recipe: detail · Hero: the two verified parties facing each other with the amount between them.
- **Tests:** match_waits_for_the_other_party, both_tabs_advance_when_both_confirm
- **Verify:** `npx playwright test tests/match.spec.ts`
- **Next step:** write `tests/match.spec.ts` with two browser pages of one context, `uak red ST-006`, then the page.

## ST-007 · Safe meeting point on the map (RF4) · the wow

- **Rubric / Spec:** C1, C2, C3 · RF4 in `fuente/requerimientos.md`
- **Type:** feature
- **Priority:** P0
- **Estimate:** 75 min
- **Depends on:** ST-001, ST-002, ST-003
- **Paths:** src/app/t/[id]/punto/, src/components/mapa/, tests/punto.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - Copies the locked map screen. Recipe: map + panel · Hero: the map with the suggested safe points between both parties.
  - Leaflet + OpenStreetMap tiles styled to fit the dark theme (a dark tile layer with attribution), loaded client-only (`next/dynamic`, `ssr: false`). Markers for both parties and for the points from `puntosSugeridos`, each with its type (Plaza, Metro en superficie, Módulo de policía, Zona C5), address and distance for each party.
  - Panel: the list of suggested points, "Ver plazas y comisarías" (filter), a time slot, "Iniciar ruta segura" (draws the route line to the point) and "Confirmar Punto de Encuentro". Confirming moves both tabs to custody.
  - If tiles fail to load, the list still works. No decorative map elsewhere.
- **Tests:** suggested_points_are_listed_with_their_type_and_distance, confirming_a_point_moves_the_trade_to_custody, the_list_works_without_map_tiles
- **Verify:** `npx playwright test tests/punto.spec.ts`
- **Next step:** write `tests/punto.spec.ts`, `uak red ST-007`, then `src/components/mapa/Mapa.tsx` with `next/dynamic`.

## ST-008 · Payment held in custody and the ticket (RF5, simulated gateway)

- **Rubric / Spec:** C1, C3 · RF5 in `fuente/requerimientos.md`
- **Type:** feature
- **Priority:** P0
- **Estimate:** 50 min
- **Depends on:** ST-001, ST-002, ST-003
- **Paths:** src/app/t/[id]/custodia/, src/components/custodia/, tests/custodia.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - Copies the locked custody screen. Recipe: detail · Hero: the amount held, with its status.
  - The buyer sees the amount to pay (the agreed price, "sin cargos adicionales"), the confirmed point and time, and "Pagar con pasarela regulada"; a short simulated confirmation, then both tabs show the ticket ID `ST-XXXXX`, "Estatus: Retenido en Custodia" and **"Fondos asegurados: retenidos en custodia por la pasarela"**.
  - The seller sees "Esperando el pago del comprador" until then. A line explains that SafeTrade never receives the money and that only settled payments count (no "Salvo Buen Cobro").
  - A button leads to the delivery step.
- **Tests:** buyer_pays_and_both_see_funds_secured, seller_waits_until_the_payment_settles
- **Verify:** `npx playwright test tests/custodia.spec.ts`
- **Next step:** write `tests/custodia.spec.ts`, `uak red ST-008`, then the page.

## ST-009 · Delivery: dynamic QR and on-site rejection (RF6, RF8)

- **Rubric / Spec:** C1, C3 · RF6 and RF8 in `fuente/requerimientos.md`
- **Type:** feature
- **Priority:** P0
- **Estimate:** 60 min
- **Depends on:** ST-001, ST-002, ST-003
- **Paths:** src/app/t/[id]/entrega/, src/components/entrega/, tests/entrega.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - Recipe: detail · Hero: the QR with its 30-second countdown.
  - The seller shows a real QR (`qrcode.react`) encoding the trade ID and a token that changes every 30 s, with the countdown and "Escanea el código QR de la otra persona para liberar los fondos". A small line: "Sin señal: confirma con el PIN de 6 dígitos" (display only).
  - The buyer has "Escanear / Confirmar Entrega": a simulated scan frame (no camera), then the trade is released and both tabs go to the receipt.
  - The buyer also has "Rechazo en Sitio por Discrepancia" with the reasons from the document (artículo clonado, defectos no informados, acude un tercero desconocido); confirming sets the trade to `devuelto` and shows "Devolución íntegra de $1,200.00 MXN en proceso por la pasarela".
- **Tests:** qr_token_changes_every_30_seconds, confirming_delivery_releases_the_payment, on_site_rejection_refunds_the_buyer
- **Verify:** `npx playwright test tests/entrega.spec.ts`
- **Next step:** write `tests/entrega.spec.ts` with a mocked clock (`page.clock`), `uak red ST-009`, then the page.

## ST-010 · Receipt with the fee breakdown (RF7)

- **Rubric / Spec:** C1, C3 · RF7 in `fuente/requerimientos.md`
- **Type:** feature
- **Priority:** P0
- **Estimate:** 45 min
- **Depends on:** ST-001, ST-002, ST-003
- **Paths:** src/app/t/[id]/comprobante/, src/components/comprobante/, tests/comprobante.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - Recipe: detail · Hero: the net amount paid to the seller.
  - "Transferencia exitosa" notice; breakdown: precio de venta $1,200.00, comisión SafeTrade CDMX (7.4%) $88.80, neto al vendedor $1,111.20; with SafeTrade Plus the fee line reads "$0.00 · SafeTrade Plus". Date, ticket ID, both verified parties and the meeting point.
  - "Descargar comprobante": a print stylesheet so the browser saves a clean one-page PDF.
  - A refunded trade shows the refund receipt instead.
- **Tests:** receipt_shows_price_fee_and_net, plus_plan_shows_zero_fee, refunded_trade_shows_the_refund_receipt
- **Verify:** `npx playwright test tests/comprobante.spec.ts`
- **Next step:** write `tests/comprobante.spec.ts`, `uak red ST-010`, then the page.

## ST-011 · Trade history log (RF9)

- **Rubric / Spec:** C3 · RF9 in `fuente/requerimientos.md`
- **Type:** feature
- **Priority:** P1
- **Estimate:** 40 min
- **Depends on:** ST-001, ST-002, ST-003
- **Paths:** src/app/historial/, src/components/historial/, tests/historial.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - Recipe: list · Hero: the list of trades with their status.
  - Chronological list of the acting user's sales and purchases, finished or in progress: date, concept, amount, verified counterparty and final status (chip). The seed includes 4 to 6 past trades so it is never empty in the demo; a real empty state exists anyway. Each row opens its trade at its current step or receipt.
  - It survives a page reload.
- **Tests:** history_lists_trades_newest_first_with_status, history_survives_a_reload
- **Verify:** `npx playwright test tests/historial.spec.ts`
- **Next step:** write `tests/historial.spec.ts`, `uak red ST-011`, then the page.

## ST-012 · Profile and SafeTrade Plus (RF10)

- **Rubric / Spec:** C3 · RF10 in `fuente/requerimientos.md`
- **Type:** feature
- **Priority:** P1
- **Estimate:** 40 min
- **Depends on:** ST-001, ST-002, ST-003
- **Paths:** src/app/perfil/, src/components/perfil/, tests/perfil.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - Recipe: detail · Hero: the choice between the two plans.
  - The seller's verified profile (photo, name, masked CURP, badge) and the choice between "Comisión 7.4% por venta concluida, sin cuota mensual" and "SafeTrade Plus · $95.00 MXN al mes, ventas sin comisión". Switching is instant (simulated subscription) and changes the next receipt.
  - The two plans are not two equal cards with a "popular" ribbon: one decision, the current plan clear.
- **Tests:** switching_to_plus_changes_the_next_receipt_fee, profile_shows_the_verified_badge_and_masked_curp
- **Verify:** `npx playwright test tests/perfil.spec.ts`
- **Next step:** write `tests/perfil.spec.ts`, `uak red ST-012`, then the page.

## ST-013 · Presenter page: reset and shortcuts for the pitch

- **Rubric / Spec:** C1 · `IDEA.md` §4
- **Type:** demo
- **Priority:** P1
- **Estimate:** 30 min
- **Depends on:** ST-001, ST-002, ST-003
- **Paths:** src/app/presentador/, src/components/presentador/, tests/presentador.spec.ts
- **Freeze-Allowed:** yes
- **Acceptance:**
  - `/presentador` (not in the nav): "Reiniciar demo" (seed state), "Abrir como Gael" and "Abrir como Daniela" (new tabs with `?como=`), and jump links to each step of the demo trade, including the rejection path, the history and the profile.
  - Recipe: list · Hero: the reset action.
- **Tests:** reset_restores_the_demo_trade, shortcuts_open_each_step
- **Verify:** `npx playwright test tests/presentador.spec.ts`
- **Next step:** write `tests/presentador.spec.ts`, `uak red ST-013`, then the page.

## ST-014 · Rehearsal: the whole demo end to end at 1280 and 390

- **Rubric / Spec:** C1, C2 · `IDEA.md` §4
- **Type:** demo
- **Priority:** P0
- **Estimate:** 45 min
- **Depends on:** ST-001, ST-004, ST-005, ST-006, ST-007, ST-008, ST-009, ST-010
- **Paths:** tests/recorrido.spec.ts
- **Freeze-Allowed:** yes
- **Acceptance:**
  - One Playwright test drives Gael and Daniela in two pages through steps 1-6 of `IDEA.md` §4 and checks the texts "Identidad Verificada", "Fondos asegurados: retenidos en custodia por la pasarela" and the $1,111.20 net; a second one walks the rejection path to the refund.
  - Both pass at 1280×720 and 390×844 against `npm run build && npm start`; captures of every step in `.uak-shots/ST-014/`.
  - Any bug found goes to the owning task as `uak msg <ID> --kind request`, not fixed here.
- **Tests:** full_demo_reaches_the_receipt_with_the_net_amount, rejection_path_reaches_the_refund
- **Verify:** `npx playwright test tests/recorrido.spec.ts`
- **Next step:** write `tests/recorrido.spec.ts`, `uak red ST-014`, then fix only selectors.
