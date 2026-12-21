# Web del luthier — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sitio vitrina bilingüe (ES/EN) para un luthier: inicio, proyectos (violines/restauraciones), blog y contacto, gratis en GitHub Pages y editable con Pages CMS.

**Architecture:** Astro estático con i18n por carpetas (`/es/...`, `/en/...`). Contenido en content collections (Markdown + frontmatter), una entrada por idioma. Fotos en `src/assets/proyectos/<slug>/`, optimizadas por `astro:assets`. Deploy por GitHub Actions a GitHub Pages.

**Tech Stack:** Node 20+, Astro 5, TypeScript, `node:test` sobre `dist/` para tests, Pages CMS (`.pages.yml`), GitHub Actions.

**Spec:** `docs/2026-12-21-web-luthier-design.md`

## Global Constraints

- Costo cero: sin dominio propio, sin servicios pagos, sin backend.
- Idiomas: `es` (por defecto, raíz redirige a `/es/`) y `en`.
- Sin tienda, pagos, newsletter, formulario ni videos.
- Contacto solo por `mailto:` y `https://wa.me/<número sin + ni espacios>`.
- Botón WhatsApp fijo en todas las páginas.
- Datos del sitio (nombre, email, WhatsApp) en un solo archivo editable: `src/data/site.json`. Valores de ejemplo hasta tener los reales.
- Estilo limpio y clásico (tipografía serif en títulos, fondo claro, mucha foto).

## Review Focus

1. Proyecto/post sin versión en inglés → la página EN no debe romper el build; se omite de los listados EN.
2. Número de WhatsApp escrito con `+`, espacios o guiones → el enlace `wa.me` queda solo con dígitos.
3. Proyecto sin fotos → la ficha y la tarjeta se muestran con un placeholder, sin error.
4. Filtro Violines/Restauraciones sin JavaScript → los dos grupos siguen visibles (filtro es mejora progresiva).
5. Sitio publicado bajo subruta (`/<repo>/`) → todos los enlaces e imágenes usan `import.meta.env.BASE_URL`.

---

### Task 1: Esqueleto Astro, i18n, layout y WhatsApp

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/data/site.json`, `src/lib/i18n.ts`, `src/lib/whatsapp.ts`, `src/layouts/Base.astro`, `src/components/Nav.astro`, `src/components/WhatsAppButton.astro`, `src/pages/index.astro`, `src/pages/[lang]/index.astro` (placeholder)
- Test: `tests/whatsapp.test.mjs`, `tests/build.test.mjs`

**Interfaces:**
- Produces: `type Lang = 'es' | 'en'`; `langs: Lang[]`; `t(lang: Lang, key: string): string`; `localePath(lang: Lang, path: string): string` (antepone BASE_URL y `/lang`); `waLink(number: string, text?: string): string`; `Base.astro` props `{ lang: Lang; title: string }`.
- `site.json`: `{ "name": "Taller de Lutería", "email": "contacto@ejemplo.com", "whatsapp": "+49 000 0000000" }`.

- [ ] **Step 1: Tests que fallan**
  - `whatsapp.test.mjs`: `waLink('+49 151-234 567')` === `'https://wa.me/49151234567'`; con texto, codifica `?text=`.
  - `build.test.mjs` (corre tras `npm run build`): existen `dist/es/index.html` y `dist/en/index.html`; ambos contienen `href="https://wa.me/` y un enlace al otro idioma; `dist/index.html` redirige a `es/`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3: Implementar.** `astro.config.mjs` con `site` y `base` desde env (`SITE`, `BASE`), `i18n: { defaultLocale: 'es', locales: ['es','en'], routing: { prefixDefaultLocale: true } }`. `getStaticPaths` en `[lang]` devuelve `langs`.
- [ ] **Step 4:** `npm run build && npm test` → PASS.
- [ ] **Step 5:** Commit `"esqueleto astro bilingue con boton whatsapp"`.

### Task 2: Colecciones de contenido

**Files:**
- Create: `src/content.config.ts`, `src/content/proyectos/es/ejemplo.md`, `src/content/proyectos/en/ejemplo.md`, `src/content/blog/es/sobre-mi.md`, `src/content/blog/en/about-me.md`, `src/lib/content.ts`
- Test: `tests/content.test.mjs`

**Interfaces:**
- Produces: colección `proyectos` con schema `{ title: string; tipo: 'violin' | 'restauracion'; fecha: date; resumen: string; madera?: string; barniz?: string; tiempo?: string; portada?: image(); fotos: image()[] (default []); traduccion: string }` (`traduccion` = id compartido entre idiomas). Colección `blog`: `{ title: string; fecha: date; resumen: string; portada?: image(); traduccion: string }`.
- `getByLang(coll: 'proyectos'|'blog', lang: Lang)` ordenado por `fecha` desc; `getTranslation(entry, lang)` → entrada del otro idioma o `undefined`.

- [ ] **Step 1: Test que falla:** el build falla si un `.md` de proyecto tiene `tipo: 'otro'` (fixture temporal en el test vía `astro check` sobre copia), y `getByLang('proyectos','en')` no incluye entradas de `es/`.
- [ ] **Step 2:** FAIL. **Step 3:** implementar con `glob` loader, id = ruta. **Step 4:** PASS. **Step 5:** Commit.

### Task 3: Fotos del Drive → assets

**Files:**
- Create: `scripts/importar-fotos.mjs`, `src/assets/proyectos/<slug>/*.jpg`, fichas ES/EN de: `restauracion-giovanni-capalbo`, `violin-julio-2026`, `violin-agosto-2026`
- Test: `tests/assets.test.mjs`

**Interfaces:**
- `importar-fotos.mjs <carpetaOrigen> <slug> [--max N]`: copia hasta N jpg (orden por nombre), los redimensiona a lado mayor 2000 px, calidad 82, con `sharp`; no toca originales.
- Fotos origen: carpeta Drive "Luteria" (las descarga el ejecutor con el conector de Drive a `/tmp/luteria/<carpeta>/`). Restauración: 18 fotos elegidas (primeras 3 y últimas 3 como antes/después + 12 intermedias espaciadas). Violines: las 4 de cada uno.

- [ ] **Step 1: Test:** cada slug tiene ≥1 imagen; ninguna supera 600 KB ni 2000 px de lado.
- [ ] **Step 2:** FAIL. **Step 3:** script + importar + fichas con textos de ejemplo marcados `<!-- TEXTO DE EJEMPLO -->`. **Step 4:** PASS. **Step 5:** Commit.

### Task 4: Páginas de proyectos

**Files:**
- Create: `src/pages/[lang]/proyectos/index.astro`, `src/pages/[lang]/proyectos/[slug].astro`, `src/components/ProjectCard.astro`, `src/components/Gallery.astro`, `src/components/TypeFilter.astro`
- Test: `tests/proyectos.test.mjs`

**Interfaces:** Consume `getByLang`, `localePath`, `Base`. `ProjectCard` props `{ entry, lang }`. `Gallery` props `{ fotos: ImageMetadata[], alt: string }` (lightbox con `<dialog>`).

- [ ] **Step 1: Tests:** `dist/es/proyectos/index.html` lista los 3 proyectos con `data-tipo="violin"` o `"restauracion"`; existe `dist/es/proyectos/violin-julio-2026/index.html` con ≥4 `<img`; ficha sin fotos (fixture) muestra placeholder; filtro: sin JS ambos grupos presentes en el HTML (botones con `hidden` hasta que el script los active).
- [ ] **Step 2–4:** FAIL → implementar → PASS. **Step 5:** Commit.

### Task 5: Blog

**Files:** Create `src/pages/[lang]/blog/index.astro`, `src/pages/[lang]/blog/[slug].astro`, `src/components/PostCard.astro`. Test: `tests/blog.test.mjs`.

- [ ] **Step 1: Tests:** índice ES lista `sobre-mi`; índice EN lista `about-me` y no `sobre-mi`; post muestra fecha en formato del idioma (`21 de diciembre de 2026` / `December 21, 2026`).
- [ ] **Step 2–5:** FAIL → implementar → PASS → Commit.

### Task 6: Inicio y contacto

**Files:** Modify `src/pages/[lang]/index.astro`; Create `src/pages/[lang]/contacto.astro`, `src/i18n/es.json`, `src/i18n/en.json` (todas las cadenas de UI). Test: `tests/home.test.mjs`.

- [ ] **Step 1: Tests:** inicio muestra hero, 3 últimos proyectos y último post; contacto tiene `href="mailto:` con `site.email` y el `wa.me` de `waLink`; ningún texto de UI queda en español en `dist/en/` (busca claves de `es.json` como "Proyectos", "Contacto").
- [ ] **Step 2–5:** FAIL → implementar → PASS → Commit.

### Task 7: Editor (Pages CMS) y publicación

**Files:** Create `.pages.yml`, `.github/workflows/deploy.yml`, `README.md` (cómo editar, en español). Test: `tests/config.test.mjs`.

**Interfaces:** `.pages.yml` con `media: src/assets`, colecciones `proyectos-es`, `proyectos-en`, `blog-es`, `blog-en` reflejando el schema de Task 2, y un archivo `src/data/site.json` editable. Workflow: `withastro/action` + `actions/deploy-pages`, `BASE=/<repo>/`.

- [ ] **Step 1: Test:** `.pages.yml` parsea (YAML) y cada campo requerido del schema aparece en su colección; build con `BASE=/web-luthier/` produce enlaces e imágenes con prefijo `/web-luthier/`.
- [ ] **Step 2–4:** FAIL → implementar → PASS.
- [ ] **Step 5:** Commit. Publicar en GitHub requiere la cuenta y el OK de Mariano (no se hace sin preguntar).
