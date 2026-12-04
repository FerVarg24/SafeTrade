# DESIGN · SafeTrade CDMX

> Written by `/uak-design-lock` (ST-003) from the direction Fer picked by looking: round R1, variant v2, with no bred
> round at Fer's request. Every field is required. Global changes after the lock (theme, palette, type, shell) need a
> human `uak decision`.

## Direction
- Name: `Etiqueta y mapa` (R1 · v2) · Intent: a calm, dark street-map product where the price tag and the safe point are the only things that shout.
- The one memorable element: the safe point on the real map, with the route and the chosen point in turquoise as the only colour on the map. On the landing it is the price tag "Sudadera $1,200" hanging over the map. Everything else is calm.
- References: `public/design-lock/refs/uber-1280.png` (map + decision panel), `public/design-lock/refs/mercadopago-1280.png` (payment state and receipt), `public/design-lock/refs/linear-1280.png` (calm density, type hierarchy). Nubank (`nubank-1280.png`) for the sober finance tone.
- Winning landing variant: `public/design-lock/landing/index.html` (captures `1920.png`, `1280.png`, `390.png` beside it). ST-004 rebuilds it as the app's home in `src/app/page.tsx` with the kit, not as static HTML and not as a marketing page.

## Type
- Families: display `DM Mono 500` (headings, amounts, IDs, labels on the map) · body `Commissioner 400/600`. Loaded with `next/font/google` in `src/app/layout.tsx` as `--font-dm-mono` and `--font-commissioner`; Tailwind classes `font-mono` and `font-sans`.
- Scale (px, ratio ≥ 1.25, 6 steps at most): `12 / 14 / 16 / 20 / 28 / 44` → `text-xs / text-sm / text-base / text-lead / text-title / text-display`
- Body: `16` px · line height `1.55` · hero display `44` px (landing up to 46 px) · tabular figures for numbers: yes (`.tabular`, and `MoneyAmount` always)

## Space and shape
- Spacing scale (px): `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64` (use 3-4 steps per screen: usually 8, 16, 24, 32)
- Radius family: `4 / 8 / 12` (`rounded-sm` buttons, chips and inputs · `rounded-md` surfaces · `rounded-lg` reserved) · elevation: none; one level is drawn with a hairline, never a shadow. Hairlines `1px var(--line)`, stronger `1px var(--line-strong)` on inputs.
- Content width `1200` px (`max-w-content`) · form column `512` px (`max-w-form`) · side panel `360` px (`max-w-panel`) · map list `336` px (`max-w-list`)

## Color (tokens in `src/app/globals.css`, mapped to Tailwind in `@theme`)
| Token | Value | Job |
|---|---|---|
| `--bg` | `#0a111f` | page (dark base for reading in the street sun) |
| `--surface` | `#121c2e` | the one container level (`Surface`); `--surface-2` `#1a2639` only for the selected row or the current step |
| `--text` / `--text-2` | `#eef2f7` / `#b4bfcd` | body / secondary |
| `--accent` | `#46cfc4` | the primary action of each screen (one per screen) and the brand moment: the route and chosen safe point on the map, the lock in the logo. Nothing else. |
| `--accent-ink` | `#062a27` | text on the accent (contrast ≥ 4.5:1, `design-lint` checks it) |
| `--ok` / `--warn` / `--bad` | `#7ad9a6` / `#f2c063` / `#f2877b` | data states only: "Fondos asegurados", "Identidad Verificada", a done step · waiting · rejected or returned. One filled state color per screen (the trade status chip); the rest are text or outline in the state color, never a filled banner inside a Surface |
| `--ok-ink` / `--warn-ink` / `--bad-ink` | `#0a111f` / `#0a111f` / `#0a111f` | text on each state color (≥ 4.5:1) |
Brand and secondary: `--brand` `#0d4a92` (cobalt: the logo pin, people on the map, secondary buttons, the "Match" chips) with `--brand-ink` `#ffffff` and `--brand-line` `#8db6ea`. Paper: `--paper` `#f2ede2` with `--paper-ink` `#0d4a92`, only for objects the user hands over (the QR ticket, the receipt, the price tag on the landing).
Disabled: a muted fill `--disabled` `#2e3a4d` with `--disabled-ink` `#aeb8c6`, never the accent at low opacity.

## Shell (owned by the design lock task)
- `AppShell` (`src/components/ui/AppShell.tsx`, rendered by `src/app/layout.tsx` around every route) · `NavBar` (the logo anchored at the top of every view, segmented control for views: Inicio, Vender, Historial, Perfil) · `PageHeader` · `PageLayout` (`flow`, `detail`, `list`, `map`) · `TradeLayout` (trade side panel with the steps Identidad, Match, Punto seguro, Custodia, Entrega; `src/app/t/[id]/layout.tsx` wires it to the store through `TradeFrame`).
- The single "Modo demostración" badge (`DemoBadge`) sits next to the logo; no other screen labels simulations.
- At 390 wide: the views become a "Menú" dropdown in the header; inside a trade the steps become a fixed bottom bar and the trade name and amount sit in a strip under the header.
- Kit (`src/components/ui/`, each with `sm`/`md`): `Button`/`ButtonLink` (primary, secondary, ghost), `Surface` (surface or paper), `Chip`, `Stat`, `VerifiedBadge` ("Identidad Verificada"), `TradeStatusChip`, `Stepper`, `MoneyAmount` (sm, md, lg), `Field`, `Logo`/`LogoMark`, `DemoBadge`. Import from `@/components/ui`; a view never builds its own header, nav or button.
- Map: Leaflet + OpenStreetMap tiles darkened with the `.st-tiles` class (CSS filter on the tiles only), attribution always visible, markers as `divIcon` with kit tokens. Example: `src/app/design-lock/mapa/MapaSeguro.tsx`.

## Screens: one recipe and one hero each
| Screen | Recipe (skill `product-ui` §2) | Hero |
|---|---|---|
| `/t/[id]/punto` · punto seguro (RF4, wow) · locked: `/design-lock/mapa` | `map + panel` | the real map with the turquoise route and chosen point |
| `/verificar` and `/t/[id]` · identidad (RF2) · locked: `/design-lock/identidad` | `flow` | the form, then the "Identidad Verificada" badge |
| `/t/[id]/custodia` · pago en custodia y ticket (RF5) · locked: `/design-lock/ticket` | `detail` | the amount in custody with "Fondos asegurados" and the QR on paper |
| `/` · inicio (RF1 entry) | `landing-story` built with the kit, from `public/design-lock/landing/` | the tag "Sudadera $1,200" over the map, then "Crear trato seguro" |
| `/vender` · crear trato y enlace (RF1) | `flow` | the safe-trade link ready to copy |
| `/t/[id]/match` · sala de Match (RF3) | `detail` | both verified people side by side with their confirmation |
| `/t/[id]/entrega` · QR y rechazo en sitio (RF6, RF8) | `detail` | the 30 s QR on paper and "Escanear / Confirmar Entrega" |
| `/t/[id]/comprobante` · comprobante (RF7) | `detail` | the breakdown $1,200.00 − $88.80 = $1,111.20 on paper |
| `/historial` · bitácora (RF9) | `list` | the list of trades with their status chips |
| `/perfil` · perfil y SafeTrade Plus (RF10) | `detail` | the plan choice: 7.4% per sale or Plus at $95.00 MXN |
| `/presentador` · presentador | `list` | the reset button and the shortcuts to each step |
| Landing | `landing-story` | the wow as a real screenshot of `/t/[id]/punto` once it exists |

## AI tells we refuse
- A colored side stripe on rows or cards · a card inside a card · a grid of equal boxes
- Purple-blue gradients, glass on every surface, emoji as icons, tracked-out uppercase eyebrows over every heading
- Three equal pricing or feature cards · every label in the same weight · `demo:`, `undefined` or raw IDs on screen
- No gradient anywhere: backgrounds, buttons, text, borders or the logo (IDEA.md §0). A "glass" gene is built as hairline surfaces.
- No glow, neon, blur, frosted glass or colored shadows; no world-map-with-dots background; no 3D stock illustrations or stock photos; no shields or padlocks repeated on cards as "security".
- No invented numbers, testimonials, client logos or counters: every number comes from the trade or IDEA.md §10. No filler copy; Spanish (Mexico), direct like a WhatsApp chat.
- More than one turquoise element per screen besides the map's route and chosen point. A "light paper" ground: the base stays dark; paper is only for handed-over objects.
