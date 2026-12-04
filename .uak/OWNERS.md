# Shared-file owners

One writer per shared file. Others ask the owner with `uak msg ID --kind request`. Patterns are relative, with no spaces; directories end in `/`.
An owner is not a prerequisite for everyone: consumers work on published contracts and mocks. To transfer ownership, open a PR to main.

| Pattern | Owner task |
|---|---|
| package.json | ST-001 |
| package-lock.json | ST-001 |
| next.config.ts | ST-001 |
| tsconfig.json | ST-001 |
| playwright.config.ts | ST-001 |
| .github/workflows/ | ST-001 |
| .uak/PROJECT.md | ST-001 |
| src/lib/trade/ | ST-002 |
| DESIGN.md | ST-003 |
| src/app/globals.css | ST-003 |
| src/app/layout.tsx | ST-003 |
| src/components/ui/ | ST-003 |
| src/app/t/[id]/layout.tsx | ST-003 |
