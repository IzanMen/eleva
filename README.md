# ELEVA · Web (v1)

Web estática con Astro 7: **cero JavaScript de framework**, CSS crítico inline, imágenes AVIF/WebP responsive y SEO técnico completo.
v1 = escala de grises, fotos de banco (Unsplash) y textos Lorem Ipsum, salvo títulos y elementos clave.

```bash
npm run dev       # desarrollo
npm run build     # astro check (tipos) + build → dist/
npm run preview   # sirve dist/
npm run images    # (re)descarga las fotos de banco en gris → src/assets/images
npm run icons     # regenera favicon, apple-touch y PWA desde el símbolo
```

## Mapa del proyecto

| Ruta | Qué es |
| --- | --- |
| `src/config/site.ts` | **Fuente única de los datos del negocio (NAP, horario, redes, formularios).** Todos los `TODO` son datos provisionales. |
| `src/config/nav.ts` | Arquitectura de navegación (cabecera, tab bar móvil, pie). |
| `src/content/` | Servicios (`.md`), guías (`.md`), equipo y FAQ (`.json`). Esquemas validados en `src/content.config.ts`: si falta un campo SEO, el build falla. |
| `src/data/performance.ts` | Datos del atleta de ejemplo. Las métricas derivadas (1RM, altura de salto, RSI, asimetría…) **se calculan** con las fórmulas reales: todo el sitio es coherente hasta el último decimal. |
| `src/components/widgets/` | Elementos de marca: perfil de elevación, cuenta atrás de competición, CMJ, fuerza–velocidad, anillos de recuperación, progreso, asimetría, retorno al deporte. SVG generado en build. |
| `src/components/blocks/` | Secciones reutilizables de las páginas. |
| `src/lib/schema.ts` | Grafo JSON-LD enlazado por `@id`. |
| `src/styles/global.css` | Sistema de diseño. **Todo color pasa por tokens semánticos**: para aplicar la marca basta con tocar `--accent` y `--data-*`. |

## Estrategia SEO implementada

**Base técnica**
- Una URL por contenido (`trailingSlash: 'always'`), canonical absoluto y sitemap con prioridades. Las páginas `noindex` quedan fuera del sitemap.
- `<title>` y descripción por página con límites validados en build (título ≤ 55 + marca, descripción 110–165).
- Un único H1 por página y jerarquía de encabezados correcta (los bloques reciben el nivel por prop).
- Imágenes con `width`/`height`, `srcset` y `sizes` reales. El LCP lleva `fetchpriority=high` y el resto, lazy.
- Fuente Inter autoalojada, precargada, con fallback métrico calculado (CLS ≈ 0). Una sola petición de fuente.
- 0 KB de JS: menú móvil con `popover`, FAQ con `<details name>`, animaciones con scroll-driven CSS y transiciones nativas entre páginas (`@view-transition`). Navegación instantánea mediante Speculation Rules.
- Mapa de Google Maps insertado con `loading="lazy"` (no penaliza la carga inicial). **Ojo:** el iframe de Google puede instalar cookies de terceros; revisar con el asesor legal si hace falta banner de consentimiento o cargar el mapa tras un clic.

**Datos estructurados (un `@graph` por página)**
`SportsActivityLocation + Physiotherapy` (negocio local con NAP, geo, horario, zona de servicio y catálogo) · `WebSite` · `WebPage/CollectionPage/AboutPage/ContactPage` · `BreadcrumbList` · `Service` · `FAQPage` · `Person` (equipo, con credenciales) · `Article` (autor = `Person` enlazado: E-E-A-T) · `ItemList`.

**Contenido y autoridad**
- Cluster de servicios: índice pilar `/serveis/` ↔ 5 páginas de servicio, cada una con una intención de búsqueda propia (`keywords.primary` en el frontmatter).
- Hub de guías `/guies/` para búsquedas informativas (CMJ, VBT, periodización…), firmadas por profesionales del equipo y enlazadas a los servicios.
- Metodología con contenido experto real (tabla de reglas de decisión basadas en datos).
- `llms.txt` y `robots.txt` abiertos a los crawlers de IA (visibilidad en ChatGPT, Claude, Perplexity y Gemini).

## Antes de publicar (pendiente)

1. Dominio real en `astro.config.mjs` (`SITE_URL`) y todos los `TODO` de `src/config/site.ts`.
2. Endpoint de formularios (`SITE.forms`). Sin él, los formularios abren el correo del usuario.
3. Sustituir el Lorem Ipsum, las fotos y el equipo por contenido real (mismos nombres de archivo = ningún componente que tocar).
4. **Testimonios:** son marcadores de posición. No se pueden publicar como reales ni marcar con schema `Review`.
5. Textos legales revisados por un profesional.
6. Google Business Profile con el NAP idéntico a `site.ts`, y Search Console con el sitemap.
7. Si se añade castellano: `i18n.locales` en `astro.config.mjs` + rutas `/es/`. El hreflang ya está preparado en `Seo.astro`.
