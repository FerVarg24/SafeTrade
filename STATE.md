# STATE

Phase: execution
Updated: 1796356703
AVAILABLE: ST-006 ST-007 ST-008 ST-009 ST-010 ST-011 ST-012 ST-013 ST-014 ST-015 ST-016 ST-017 
CLAIMED: ST-004 ST-005 
BLOCKED: -
REVIEW: -
INTEGRATED: ST-001 ST-002 ST-003 
CANCELLED: -

Claims (first 24; status --task ID shows detail):
ST-004 | CLAIMED | fer-2 | until 1796359403
ST-005 | CLAIMED | fer-1 | until 1796359305

Blockers: BLOCKED tasks; use status --task ID --summary.
Current decisions (last 5):
- 1796356550 | ST-015 | follow-up of ST-001 by fer-2: e2e no hidrata: Next 16 bloquea /_next dev desde 127.0.0.1; añadir allowedDevOrigins ['127.0.0.1'] en next.config.ts (o baseU
- 1796356564 | ST-016 | follow-up of ST-001 by fer-1: next.config.ts allowedDevOrigins ['127.0.0.1']: Next 16 blocks /_next dev resources from 127.0.0.1, so pages never hydrate und
- 1796356605 | ST-005 | spec entra por localhost; followup ST-016 para allowedDevOrigins | Why: Next 16 dev bloquea /_next desde 127.0.0.1 y no hidrata
- 1796356643 | ST-017 | follow-up of ST-002 by fer-2: lint rojo: store.ts useActor hace setState en useEffect (react-hooks/set-state-in-effect); reescribir con useSyncExternalStore
- 1796356703 | ST-004 | /t/[id] aplica verificar() cuando ambos verificados (contrato msg #18 a ST-005) | Why: una sola entrada decide el paso del trato

Global next step: available P0; else review PRs, tests, demo, rehearsal.
Why: bounded snapshot to resume without rereading history.
