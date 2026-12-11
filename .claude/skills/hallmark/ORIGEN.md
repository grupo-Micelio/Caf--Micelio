# Origen de esta copia

Skill de diseño Hallmark v2.0.0 (licencia MIT), copiada desde
https://github.com/Nutlope/hallmark, commit 04977e15f3dfd6ee4b74c887dac3eb52665d6c92 (2026-11-11).

Está en `.claude/skills/` para que cualquier sesión de Claude Code que abra este
repositorio la tenga disponible como `/hallmark`.

Uso en Micelio (la tienda ya existe en Jumpseller, así que no se usa para crear desde cero):
- `/hallmark audit <archivo.html>`: solo reporta, no cambia nada.
- `node .claude/skills/hallmark/scripts/sloplint.mjs <archivo.html>`: linter estático.
- La generación de imágenes (`imagegen.mjs`) es opcional y necesita `TOGETHER_API_KEY`; no está configurada.

Actualizar: volver a copiar `skills/hallmark/` desde el repositorio original.
