# Regla: Prohibición Estricta de Abrir Navegadores

- **NUNCA usar `browser_subagent`** ni abrir navegadores web automatizados bajo ninguna circunstancia.
- El usuario prefiere probar y ver la aplicación directamente en su propio navegador local (ej. `http://localhost:3005`).
- Para validar el código y los componentes, utiliza únicamente:
  - Verificación de tipos con `npx tsc --noEmit`.
  - Pruebas o comandos de terminal locales.
  - Inspección manual del código y lógica de componentes.
