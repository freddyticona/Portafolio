# GUIA_CONTENIDO.md — Proceso editorial de freddydev.net

> Guía para crear y publicar artículos en el blog y las guías de trámites.
> Lee también `CLAUDE.md` (arquitectura) y `AGENTS.md` (reglas de trabajo).

## 0. Regla de oro

**freddydev.net NO es un noticiero.** La sección de noticias fue retirada y
sus rutas redirigen a `/blog`. Solo se publica:

- **Portafolio y detrás de cámaras** (trabajo propio real).
- **Guías de trámites en Bolivia** (categoría `Guías y Trámites`).
- **Tutoriales técnicos** de video, edición, color, audio y IA aplicada.

**Nada se publica sin la aprobación de Freddy.** Commit y push a una rama
nueva; el merge a `main` (y con ello la publicación) lo aprueba él.

## 1. Dónde vive el contenido

| Pieza | Archivo | Notas |
|---|---|---|
| Metadatos (listas, SEO, RSS) | `src/data/blogPosts.ts` | Array `blogPosts: BlogPost[]` |
| Cuerpo ES/EN | `src/data/blogContent/group-XX.ts` | `XX = id % 39`, **dos dígitos** (`00`–`38`) |
| Carga en runtime | `src/data/loader.ts` | El grupo se descarga solo al abrir el artículo |

El grupo se calcula con el id numérico: **id 1533 → 1533 % 39 = 12 → `group-12.ts`**.
Los cuerpos se guardan como una sola línea por idioma con escapes (`\n`,
`\"`) — **nunca saltos de línea reales dentro del string**.

## 2. Paso a paso para publicar un artículo

1. **Elige el tema y verifica que no exista.** Busca el tema en
   `src/data/blogPosts.ts` (títulos y slugs) y en la lista de `/guias`.
   Si existe un artículo sobre el mismo tema: amplíalo o fusiónalo con un 301.
   No crees duplicados.
2. **Asigna `id` y `slug` únicos.** Comprueba que no estén repetidos:
   ```bash
   Select-String -Path "src\data\blogPosts.ts" -Pattern "id: \"1522\"|slug: \"mi-slug\""
   ```
   El `id` nuevo es el mayor existente + 1. El `slug` va en kebab-case; para
   guías incluye el año (`guia-inspeccion-tecnica-vehicular-itv-bolivia`).
3. **Agrega los metadatos** en `src/data/blogPosts.ts`:
   ```ts
   {
     id: "1535",
     contentType: "analysis",              // "analysis" para guías y tutoriales
     slug: "guia-mi-tramite-bolivia-2026",
     titleEs: "…", titleEn: "…",           // ≤ 60 caracteres útiles
     excerptEs: "…", excerptEn: "…",       // 140–160 caracteres
     date: "2026-12-05",
     readTimeEs: "10 min de lectura", readTimeEn: "10 min read",
     imageUrl: "/images/portadas/GUIA_MI_TRAMITE_2026.WEBP",
     imageCaption: "Portada original de la guía: freddydev.net",
     categoryEs: "Guías y Trámites", categoryEn: "Guides & Procedures",
     enableComments: true,
     featured: false,
     views: 1,
   },
   ```
   El parser de los scripts (`scripts/extract-articles.js`) lee línea a
   línea: cada campo de metadato en una sola línea.
4. **Agrega el cuerpo ES y EN** en `src/data/blogContent/group-XX.ts`:
   ```ts
   "1535": {
     "es": "<h1>Título igual al titleEs</h1>\n<p class=\"lead\"><em>Respuesta rápida…</em></p>\n<h2 class=\"report-chapter\">Requisitos</h2>\n…",
     "en": "<h1>…</h1>\n…"
   },
   ```
   Reglas técnicas del cuerpo:
   - El contenido se procesa con `marked` (`breaks: true`) tanto en React
     como en el HTML estático. **Usa HTML para todo lo estructurado**
     (secciones, tablas, listas): el Markdown suelto dentro de bloques HTML
     (`**`, `###`) **no** se procesa y se verá tal cual.
   - **Un solo H1 por página**: el cuerpo empieza con `<h1>` igual al
     `titleEs`; el pipeline lo elimina y usa el título de los metadatos.
     Las demás secciones van con `<h2 class="report-chapter">`.
   - Tablas: `<table class="spec-table">…` — el pipeline las envuelve en
     `div.table-wrap` (overflow horizontal controlado en celular).
   - Fuentes: bloque `Fuentes oficiales y última verificación` con
     `doc-cards` hacia sitios oficiales (`.gob.bo` cuando exista) y la fecha
     de verificación. Marca lo no confirmado con `⚠️ PENDIENTE`.
5. **El build falla si falta el cuerpo.** `generate-pages.js` valida que
   cada artículo tenga cuerpo (grupo o inline) con texto real; si falta,
   corrige antes de continuar.

## 3. Plantilla de artículo

Estructura obligatoria (ES y EN espejo):

```html
<h1>Título igual al titleEs</h1>
<p class="lead"><em>Respuesta rápida: resuelve la consulta en 2–3 líneas
(costo, plazo y requisito clave).</em></p>
<div class="stat-grid">
  <div class="stat-card"><div class="stat-value">Dato</div><div class="stat-label">etiqueta</div></div>
  …3–4 tarjetas…
</div>

<h2>Desarrollo</h2>
<p>…</p>
<table class="spec-table">…requisitos, costos o paso a paso…</table>
<ol><li>Paso 1…</li><li>Paso 2…</li></ol>

<h2>Experiencia propia</h2>
<p>Qué aprendiste aplicándolo en rodajes o trámites reales. Si no tienes
experiencia directa con el tema, esta sección se omite — nunca se inventa.</p>

<h2>Errores comunes y cómo solucionarlos</h2>
<table class="spec-table">
  <thead><tr><th>Error frecuente</th><th>Consecuencia</th><th>Solución</th></tr></thead>
  <tbody><tr><td>…</td><td>…</td><td>…</td></tr></tbody>
</table>

<h2>Preguntas frecuentes (FAQ)</h2>
<h3>¿…?</h3><p>…</p>
…4–6 preguntas…

<h2 class="report-chapter">Guías relacionadas</h2>
<p>Complementa con: <a href="/guias/…">…</a> · <a href="/guias/…">…</a>.</p>

<h2 class="report-chapter">Fuentes oficiales y última verificación</h2>
<p><strong>Última verificación:</strong> 5 de diciembre de 2026.</p>
<a class="doc-card" href="https://…gob.bo…" target="_blank" rel="noopener noreferrer">
  <div class="doc-card-icon blue">ENTIDAD</div>
  <div><div class="doc-card-title">…</div><div class="doc-card-desc">…</div></div>
</a>
```

## 4. Lista de control antes de publicar

- [ ] **Datos verificados**: cada cifra, precio, requisito y URL contrastado
      con una fuente oficial, citada con fecha (`✅ VERIFICADO (HTTP 200, fecha)`).
      Lo no confirmado va marcado como `⚠️ PENDIENTE` o se omite.
- [ ] **Sin experiencias ni cifras inventadas**: si no hay fuente o
      experiencia propia, no se afirma.
- [ ] **Imágenes propias o con licencia verificada** (Wikimedia Commons con
      atribución, o portada de diseño propio en `/images/portadas/`).
- [ ] **Un solo H1** por página (el del título; el resto `<h2>`/`<h3>`).
- [ ] **No duplica un tema existente** (busca en `blogPosts.ts`; si existe,
      amplía o fusiona con 301 en `vercel.json`).
- [ ] **Enlaces internos** a 3–4 guías relacionadas y **ningún enlace
      muerto** (revisa los href contra los slugs reales).
- [ ] **Vista en celular**: a 390 px sin scroll horizontal (las tablas ya
      van envueltas; revisa el artículo en `dist` tras compilar).
- [ ] **ES y EN completos** (mismo contenido, no traducción automática a
      medias).

## 5. Compilar y publicar

```bash
npx tsc --noEmit          # tipos
$env:CI="true"; npm run build   # compila TODO sin Puppeteer
```

El build con `CI=true` hace, en orden: iconos → **RSS** → **sitemap.xml** →
dimensiones de imágenes → bundle → **HTML estático completo** (páginas con el
cuerpo visible dentro de `#root`, privacidad y términos renderizados con
`react-dom/server`) → prerender de las 19 rutas base. RSS y sitemap se
regeneran **automáticamente** en cada build; no los edites a mano.

Verifica en `dist/` antes de proponer publicar:

- El artículo aparece en `dist/<ruta>/<slug>/index.html` con el cuerpo
  completo visible (sin `###`, sin `**`, sin `display:none`).
- `public/sitemap.xml` y `public/rss.xml` incluyen el artículo y **no**
  apuntan a URLs retiradas.
- A 390 px sin desborde horizontal (tablas y URLs largas ya van envueltas).

## 6. Reglas de publicación

1. **Rama nueva** para cada lote de contenido (`docs/…`, `feat/…` o `content/…`).
2. **Commit y push de la rama**; el merge a `main` lo aprueba Freddy.
3. **Nada sale a producción sin su aprobación explícita.**
4. Si se retira o mueve un artículo: 301 en `vercel.json` hacia la guía
   maestra o `/blog`, y regenerar sitemap/RSS.

## 7. Errores técnicos que rompen el flujo

| Error | Síntoma | Prevención |
|---|---|---|
| Cuerpo faltante | `npm run build` falla: "Artículos sin cuerpo" | Crea la entrada en `group-XX.ts` antes de compilar |
| Saltos reales en el string del grupo | `TS1002: Unterminated string literal` | Escapa `\n` y `\"`; una línea física por idioma |
| Dos H1 | El título sale duplicado | El cuerpo lleva UN `<h1>`; el resto `<h2>` |
| `**` o `###` visibles | Markdown sin procesar en el HTML | Usa HTML estructurado; `marked` no procesa Markdown dentro de bloques HTML |
| Contenido de portada en todas las páginas | `generate-pages` no es idempotente si `dist/index.html` está corrupto | Ejecuta el build completo (Vite limpia `dist/`); no ediciones `dist/` a mano |
| Id/slug duplicados | Artículos pisados en listas y RSS | Grep antes de asignar |
