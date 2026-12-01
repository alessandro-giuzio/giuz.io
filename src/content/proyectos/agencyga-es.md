---
title: agencyga.es, la web de mi estudio local
description: De HTML estático a Astro, y mantenida desde entonces. Grafo SEO validado en cada build, analítica solo con consentimiento y 100 en accesibilidad.
client: Agency-GA · Mi estudio
cover: ./images/agencyga-portada.png
coverAlt: La portada de agencyga.es, con el titular «Diseño Web y SEO simplificado para tu negocio».
year: 2026
stack: [Astro, Tailwind CSS v4, DaisyUI, Alpine.js, Netlify]
url: https://agencyga.es/
results:
  - label: Rendimiento (Lighthouse, móvil)
    value: '84 → 98'
  - label: Accesibilidad (Lighthouse, móvil)
    value: '97 → 100'
  - label: Carga en móvil con red lenta (LCP)
    value: '2,4 s'
order: 2
draft: false
---

## El punto de partida

Agency-GA es mi estudio para pequeños negocios de Gipuzkoa, y agencyga.es es su web. La primera versión, de enero de 2022, eran páginas HTML estáticas, en español y en inglés.

En 2023 la pasé a Astro porque genera páginas que no cargan JavaScript si no hace falta, y así la web carga rápido. Desde entonces la he ido manteniendo al día: hoy usa Astro 7 y Tailwind CSS v4, y tiene 29 artículos en el blog y seis páginas de servicios.

## Qué construí

- **Contenido en Markdown.** Blog, servicios y trabajos son colecciones de contenido con su esquema. Escribir un artículo es crear un archivo; las categorías, la paginación y el feed salen solos.
- **Un grafo SEO que se comprueba en cada build.** Los datos estructurados (LocalBusiness, WebSite, WebPage, Article) se generan desde el mismo contenido de la página. El build avisa si una página no tiene un solo `h1`, si repite título o descripción, si una imagen no tiene texto alternativo o si un enlace interno está roto. La organización enlaza con mi perfil de giuz.io como fundador.
- **Indexación sin esperar.** Cada despliegue a producción avisa a los buscadores por IndexNow; las versiones de prueba, nunca. El sitemap lleva la fecha de cada artículo y deja fuera las páginas de utilidad.
- **Preparada para agentes de IA.** Un `llms.txt` generado en el build, una copia en Markdown de cada artículo y una página con la política de uso de los contenidos.
- **Imágenes para redes generadas en el build.** Cada página de servicio tiene su propia imagen de Open Graph, creada a partir de su icono.
- **Analítica solo con permiso.** Google Analytics no se carga hasta que la persona acepta en el aviso de cookies, como pide la AEPD, y sin señales publicitarias.

## Rendimiento y accesibilidad

Quité la librería de animaciones por una transición pequeña en CSS. Alpine.js, para la poca interactividad que hay, se sirve desde la propia web con caché de un año, en lugar de desde un CDN. Revisé el contraste de los cuatro temas de color, los textos de los enlaces y el menú en móvil.

## Resultados

Puntuaciones de Lighthouse en móvil, sobre la página de inicio. «Antes» es la versión en HTML de 2022; «ahora», el 1 de diciembre de 2026 (el rendimiento, mediana de tres pasadas).

| Puntuación | Antes | Ahora |
| --- | --- | --- |
| Rendimiento | 84 | 98 |
| Accesibilidad | 97 | 100 |
| Buenas prácticas | 100 | 100 |
| SEO | 95 | 100 |

El contenido principal aparece en 2,4 s con una red 4G lenta y el procesador ralentizado cuatro veces, y nada se mueve mientras carga (CLS 0).
