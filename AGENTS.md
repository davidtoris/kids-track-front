<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Preferencias y Restricciones del Usuario

- **NUNCA abrir navegadores (`browser_subagent`)**:
  - Queda estrictamente prohibido usar la herramienta de navegador automático (`browser_subagent`) o abrir navegadores.
  - El usuario revisa y prueba la aplicación directamente en su navegador local (`http://localhost:3005`).
  - Todas las validaciones de código deben hacerse mediante `npx tsc --noEmit` o comandos en terminal.

