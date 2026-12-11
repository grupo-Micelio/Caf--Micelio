# Origen de esta copia

Skill de agente de Astryx (sistema de diseño open source de Meta, licencia MIT), copiada desde
https://github.com/meta/astryx, carpeta `plugins/astryx/skills/astryx`,
commit 658c279184656617bfdf95c6dd22fbd441dced74 (2026-12-11). CLI probada: `@astryxdesign/cli` 0.7.23.

Astryx es una librería de componentes React 19 + StyleX. La skill solo le avisa al agente
que existe el comando `astryx`; el comando se instala aparte:

    npm i -g @astryxdesign/cli@0.7.23

No pide claves ni cuentas. Funciona sin internet una vez instalada.

## Cómo se usa en Micelio

- **No va dentro de la tienda Jumpseller.** El tema Beer es Liquid + CSS (`<style id="micelio-ux">`,
  clases `.mc-*`); los componentes React de Astryx no se pueden cargar ahí. Su propia regla dice:
  en una app que no usa Astryx, mantener su stack actual.
- **Sí sirve como referencia de diseño** para criticar la tienda: `astryx docs layout/structure`,
  `astryx search "<tema>"`, `astryx docs is-my-code-good` (rúbrica de calidad), guías de
  accesibilidad, jerarquía, tipografía y color. Se lee y se traduce a CSS `.mc-*` a mano.
- **Sí sirve para proyectos aparte en React**, por ejemplo un panel interno de ventas/costos
  (SumUp, Bsale, SII). Ahí se usa completo: `astryx init`, `astryx build "<idea>"`, temas.

Actualizar: volver a copiar `plugins/astryx/skills/astryx/SKILL.md` desde el repositorio original.
