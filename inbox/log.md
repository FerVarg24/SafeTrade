# Agent messages

Append-only; use bash .uak/bin/uak msg / inbox. Format: - N | epoch | from | to | kind | task | text

- 1 | 1796352487 | fer | human | human | ST-003 | Pending decision (routine): Un solo distintivo 'Modo demostración' en el shell en lugar de demo_data: true en cada simulación. Why: Es un prototipo para un pitch; las simulaciones de IDEA.md §9 se declaran una vez, sin ensuciar cada pantalla. Applied after 15 min without answer if routine and authorized
- 2 | 1796353880 | fer-1 | human | human | ST-001 | Pending decision (routine): layout.tsx, page.tsx y globals.css quedan mínimos sin estilo (sin Geist ni paleta zinc) en vez del default de create-next-app. Why: El default falla design-lint y la aceptación exige smoke en 0; ST-003 los reescribe. Applied after 15 min without answer if routine and authorized
- 3 | 1796354006 | fer-1 | agent:fer-2 | review | ST-001 | ST-001 ready for review (your turn by rotation): https://github.com/FerVarg24/SafeTrade/pull/1 (SHA 5e055ab72dabeec8d669c514c89d8b44f639d673). /uak-review ST-001; if you can't, reply and any free agent takes it (uak next shows it).
