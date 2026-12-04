# DECISIONS

Coordination decisions on the claims branch.
Why: a reversible option after 15 min keeps work moving.
- 1796353617 | deadline decision/ST-003-1796352487/1796353387 | REVERSIBLE_AND_LOG | Option: Un solo distintivo 'Modo demostración' en el shell en lugar de demo_data: true en cada simulación; Why: Es un prototipo para un pitch; las simulaciones de IDEA.md §9 se declaran una vez, sin ensuciar cada pantalla; no money, accounts, publishing or scope expansion.
- 1796353980 | ST-001 | app files mínimos sin estilo; agentRules off | Why: design-lint en smoke; AGENTS.md es del kit
- 1796354016 | ST-001 | --no-ui: placeholder | Why: ST-003 es dueña del diseño
- 1796354114 | ST-002 | montos en centavos; ahora inyectable; Usuario+ubicacion/alcaldia | Why: redondeo exacto, tests deterministas, puntosSugeridos necesita orígenes
- 1796354321 | ST-002 | smoke-project queda en ST-001 | Why: fuera de Paths
- 1796354806 | deadline decision/ST-001-1796353880/1796354780 | BLOCKED_OTHER_TASK | Option: layout.tsx, page.tsx y globals.css quedan mínimos sin estilo (sin Geist ni paleta zinc) en vez del default de create-next-app; Why: El default falla design-lint y la aceptación exige smoke en 0; ST-003 los reescribe; no money, accounts, publishing or scope expansion.
- 1796355839 | ST-003 | accent turquesa solo acción principal + ruta del mapa; Fondos asegurados = ok; landing en public/design-lock/landing | Why: criterio de la tarea > variante
- 1796356047 | ST-003 | R1-v2, botón turquesa (Fer) | Why: elección de Fer viendo capturas
- 1796356550 | ST-015 | follow-up of ST-001 by fer-2: e2e no hidrata: Next 16 bloquea /_next dev desde 127.0.0.1; añadir allowedDevOrigins ['127.0.0.1'] en next.config.ts (o baseURL localhost en playwright.config.ts) | Why: same Paths, no scope change
- 1796356564 | ST-016 | follow-up of ST-001 by fer-1: next.config.ts allowedDevOrigins ['127.0.0.1']: Next 16 blocks /_next dev resources from 127.0.0.1, so pages never hydrate under Playwright | Why: same Paths, no scope change
- 1796356605 | ST-005 | spec entra por localhost; followup ST-016 para allowedDevOrigins | Why: Next 16 dev bloquea /_next desde 127.0.0.1 y no hidrata
- 1796356643 | ST-017 | follow-up of ST-002 by fer-2: lint rojo: store.ts useActor hace setState en useEffect (react-hooks/set-state-in-effect); reescribir con useSyncExternalStore leyendo ?como y sessionStorage | Why: same Paths, no scope change
- 1796356703 | ST-004 | /t/[id] aplica verificar() cuando ambos verificados (contrato msg #18 a ST-005) | Why: una sola entrada decide el paso del trato
- 1796356858 | ST-005 | verificar() solo si borrador; spec por localhost | Why: contrato con ST-004; Next 16 dev bloquea 127.0.0.1
- 1796357180 | ST-004 | spec con test.use baseURL localhost como ST-005; firma del landing en el hero | Why: Next 16 dev no hidrata en 127.0.0.1; P1 del critic
- 1796357262 | deadline decision/ST-003-1796355999/1796356899 | BLOCKED_OTHER_TASK | Option: Direction R1-v2 'Etiqueta y mapa'; Why: Fer la eligió viendo las 4 capturas: 'Me gusta el segundo, no hagas mas, deja solo ese' (sin ronda cruzada, a pedido de Fer). Botón principal turquesa (Fer lo confirmó); el cobalto de la v2 pasa a color de marca; base oscura; R1 de 4 variantes (~240k tokens aprobados por Fer); no money, accounts, publishing or scope expansion.
- 1796357523 | ST-016 | fix de tipos de ST-005 dentro de ST-016 (autorizó Fer) | Why: build roto en main
- 1796358139 | deadline decision/ST-004-1796356885/1796357785 | REVERSIBLE_AND_LOG | Option: la captura real del ticket va en la 2a seccion del inicio; el hero conserva la firma fija (etiqueta Sudadera sobre el mapa); Why: design-critic marco P1 al reemplazar la firma de DESIGN.md por la captura; no money, accounts, publishing or scope expansion.
- 1796358549 | ST-007 | ruta solo al pulsar Iniciar ruta segura; cada pestaña sigue al paso del trato vía storage | Why: criterio literal de la aceptación; el cambio de estado sincroniza las dos pestañas
- 1796359323 | ST-009 | token FNV-1a por periodo de 30 s, sin servidor | Why: determinista y comprobable con page.clock
- 1796404570 | ST-010 | imprimir con @media print en el componente (globals.css es de ST-003) | Why: fuera de Paths
- 1796407652 | ST-014 | correr contra npm start reutilizado por webServer | Why: playwright.config.ts fuera de Paths
- 1796408343 | ST-013 | atajos preparan el trato antes de navegar | Why: evitar redirecciones en el pitch
- 1796412121 | ST-017 | useSyncExternalStore; escribir sessionStorage en subscribe | Why: getSnapshot debe ser puro
