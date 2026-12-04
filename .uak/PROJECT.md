# PROJECT · SafeTrade CDMX, pitch FEPI (sprint mode)

> Filled in at setup with the human. uak reads the flat fields of the last block from the remote `main`, so a stale
> worktree can never change permissions. Product context: `IDEA.md`; what the project document promises:
> `fuente/requerimientos.md`. The app's UI is in Spanish (Mexico); these kit files stay in the kit's language.

## Event
| Field | Value |
|---|---|
| Event / challenge | FEPI (Formulación y Evaluación de Proyectos Informáticos), ESCOM-IPN: business pitch of the SafeTrade CDMX project. No official URL. |
| Start | `2026-12-03 21:00 America/Mexico_City` |
| Official deadline | `2026-12-14 09:00 America/Mexico_City` · platforms: none from the kit; the team presents the running app live |
| Freeze | `2026-12-14 03:00` (`Freeze-Epoch: 1797238800`, from `uak clock`) |
| Design lock | `2026-12-03 22:00` · first claim by `2026-12-03 23:00` |
| Clean rehearsal / plan B | `2026-12-14 07:00` |
| Internal submission | `2026-12-14 08:00`: the deployed app and a clean clone both run the whole demo |
| Humans | Fer (Luis Fernando Vargas Maldonado): product owner, design pick, only human on the repo · submission owner: Fer |
| Agents | `fer-1, fer-2` (Claude Code) |
| Machines | Fer's Mac (macOS, Node 24, Python 3.9) · ports already taken: none known |

## Official rubric (weights sum to 100)
The course grades the pitch, not the code. This internal rubric gives every P0 a reason to exist.

| ID | Criterion | Weight | Evidence in the demo |
|---|---|---:|---|
| C1 | The whole flow works live: link → identity → Match → safe point → funds in custody → QR → receipt | 40 | steps 1-6 of `IDEA.md` §4 in two browser tabs; e2e test ST-014 |
| C2 | It looks like a real, finished product at 1280×720 (projector) and 390×844 (phone) | 35 | design lock, locked screens and the `design-critic` verdict of every screen |
| C3 | Every screen the project document promises exists (RF1-RF10) with its exact on-screen texts | 25 | one screen per requirement, texts from `fuente/requerimientos.md` |

## Event rules
| Topic | Confirmed rule | Source |
|---|---|---|
| AI use / prior code | Allowed. The code is not graded. | the course instructors, told to the team |
| Data and licenses | Only hand-written sample data (Gael, Daniela, ~12 real public places in CDMX). Map tiles: OpenStreetMap (ODbL, attribution visible on the map). No real personal data, CURP or ID photos. | `IDEA.md` §6-7 |
| Pitch and video limits | The team makes the pitch deck, the video and the presentation itself. Agents never build a deck, a video, a marketing page or the kit's submission checklist. | the human, at setup |
| Repository requirements and disqualification rules | No backend: no server, API routes with logic, database, auth or encryption. Hard features are visual or simulated as listed in `IDEA.md` §9. UI copy in Spanish (Mexico). README short and in Spanish. | the human, at setup |
| Sponsor requirements, if required by the official rules | none | - |

### Project rules every agent follows
- **Simulations are labeled once.** Sprint mode asks every mock to show `demo_data: true` in the UI. Here a single, discreet "Modo demostración" badge in the shell covers every simulation (identity checks, payment gateway, custody, C5). Never print `demo_data`, `undefined` or raw IDs on screen. Recorded as a reversible `uak decision`.
- **Order of the flow is fixed** by the document: the safe point is confirmed before the payment (step 4 before step 5).
- **The money never touches SafeTrade.** Copy always says the regulated gateway holds the funds; SafeTrade only coordinates and gives the release order.
- **No gradients, anywhere.** `IDEA.md` §0 lists the visual tells we refuse; they override any genome the design round draws (a `glass` gene is built as hairline surfaces, a `light paper` gene keeps the dark base the document requires).
- **The camera is never required.** "Escanear / Confirmar Entrega" works as a button for the other party; the liveness check is an animation.

## Plan B
- No plan-B video (the team does not want one). The plan B is the deployed URL plus a local `npm run build && npm start` on Fer's Mac, with the sample trade preloaded and the presenter reset button (ST-013). If map tiles fail, the safe-point list still shows names and addresses.

## Executable config
A human sets `yes`. A missing field means `no`.

```text
Mode: sprint
Backlog-Proposed-Epoch: 0
Backlog-Approved: yes
Autonomy: yes
Auto-Merge: yes
Review-Mode: claims
Plan-Channel: claims
Freeze-Epoch: 1797238800
Lease-Seconds: 2700
Review-Lease-Seconds: 14400
Events-Per-Session: 100
Checkpoint-Percent: 60
Merge-Lease-Seconds: 1800
Merge-Wait-Seconds: 180
Merge-Adopt-Seconds: 300
Max-Parallel-Subagents: 4
Opus-Subagents-Per-Session: 2
Pace: auto
Subagent-Hard-Cap: 6
Strong-Hard-Cap: 3
Subagents-Per-Session: 40
Subagents-Per-Machine: 8
Subagent-Burst-Per-Minute: 6
Max-Worktree-Agents: 6
Blackbox: on
Live-URL: -
Additive-Paths: -
UI-Paths: app/, components/, src/app/, src/components/
Test-First: yes
Design-Max-WebGL: 0
```
Start-Epoch: 1796353200
Deadline-Epoch: 1797260400
