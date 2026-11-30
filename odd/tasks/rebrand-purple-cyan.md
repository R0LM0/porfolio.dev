# Rebrand púrpura→cian + SEO (about.r0lm0.dev)

Portfolio about.r0lm0.dev (Astro 4.4.5 + Tailwind 3.4.1). Dark-only, tokens centralizados. Sin push hasta confirmación del usuario.

## Specs

- S1: "Tokens en un solo lugar (variables CSS): fondo #070B14, primario #8B5CF6, acento #22F5E1, texto casi blanco."
- S2: "Elimina TODO el amarillo: títulos destacados y puntos de la línea de tiempo en púrpura; enlaces, hover y focus en cian."
- S3: "Gradiente púrpura→cian solo en logo y glow del hero."
- S4: "Inter (cuerpo), JetBrains Mono (etiquetas). Contraste AA verificado."
- S5: "Logo <R0> en header y favicon: .ico + PNG 48px y 192px + apple-touch-icon (copiá los de r0lm0-dev/public)." — Ajuste: "/favicon.ico (48+32), PNG 48 y 192, apple-touch-icon 180, <link rel=\"icon\"> en el head, canonical https://about.r0lm0.dev/, og:image, robots.txt con Sitemap https://about.r0lm0.dev/sitemap-index.xml. Verificar con el build que los archivos salen en dist/."
- S6: "Enlaces cruzados por variables de entorno (STUDIO_URL, LAVKA_URL, nada hardcodeado): 'Estudio' en el header; botón secundario 'Ver mi estudio' en el hero; badge 'Disponible · Estudio r0lm0.dev' enlazado a ${STUDIO_URL}#contacto."
- S7: "Lavka como proyecto destacado ('sistema para pulperías y distribuidoras, app de escritorio') enlazado a ${LAVKA_URL}. Sin métricas ni clientes inventados."
- S8: "Footer: enlace al estudio. report.r0lm0.dev solo si es público; si dudás, omitilo."
- S9: "SEO: canonical https://about.r0lm0.dev, og:url, og:image con el logo, sitemap y robots, title 'Lenin Osorio · Full-Stack Engineer · about.r0lm0.dev'." — Ajuste: "astro.config: site: 'https://about.r0lm0.dev'. Elegí una versión de @astrojs/sitemap compatible con Astro 4.4.5, no la última."
- S10: "Sin TODO ni placeholders visibles."
- S11 (ajuste 1): "incluí también el canvas de red (NetworkCanvas, RGB en JS): ámbar → púrpura/cian."
- S12 (ajuste 1): "El CV tiene que seguir legible al imprimir o exportar a PDF: no pongas fondo oscuro en @media print; en pantalla sí usa los tokens."
- S13 (ajuste 4): "Los r0lm0.dev hardcodeados en profile-source.json: listame cada uno antes de tocarlo. Si apunta a 'mi portfolio' debe ser about.r0lm0.dev; si apunta al estudio, déjalo."
- S14 (decisión): Tema solo oscuro: aplicar #070B14 como único tema y quitar ThemeToggle.
- S15: Entorno: ".env local gitignored para verificar el build" con STUDIO_URL=https://r0lm0.dev, LAVKA_URL=https://lavka.r0lm0.dev; no versionar valores; build falla rápido si falta una variable.
- S16: "No cambies user.name ni user.email (el autor correcto es rolmo92@gmail.com). Sin Co-Authored-By." — "NO hagas push hasta que yo confirme: el push a main despliega a producción." (el usuario cargará STUDIO_URL/LAVKA_URL en Vercel y esperará lavka.r0lm0.dev en vivo).

## Tasks

- T1 (S1,S2,S3,S4,S11,S12,S14) tokens+dark-only+fuentes — commit "tokens"
- T2 (S5) logo/favicon — commit "logo/favicon"
- T3 (S6,S15) enlaces por env — commit "enlaces"
- T4 (S7) Lavka — commit "lavka"
- T5 (S8,S9,S13) SEO+footer+listado URLs — commit "seo"
- T6 (S2,S5,S9,S10,S16) verificación final: build, grep sin amarillo/amber, AA, dist/, reporte (sin push)

## Log

- L1 (pedido original): "FASE 0, solo lectura: detecta framework, dónde están los amarillos y cómo se define el CSS. Dame un plan corto y espera mi OK." + brief de 7 puntos con cuentas (repo R0LM0, Vercel team r0lm0s-projects, sin CLI de Vercel, sin identidades de r0lm0-dev, sin Upgrade to Pro).
- L2 (OK con ajustes): "OK al plan de 5 commits" + 6 ajustes: (1) canvas ámbar→púrpura/cian y CV print sin fondo oscuro; (2) site y sitemap compatible con Astro 4.4.5; (3) favicon regla Google (ico 48+32, PNG 48/192, apple 180, link rel icon, verificar dist/); (4) listar r0lm0.dev hardcodeados antes de tocar; (5) autor intacto, sin Co-Authored-By; (6) sin push: primero env en Vercel y lavka.r0lm0.dev en vivo.
- L3 (decisión): tema solo oscuro (quitar ThemeToggle).
- L4: Valores de entorno provistos por el usuario: STUDIO_URL=https://r0lm0.dev, LAVKA_URL=https://lavka.r0lm0.dev (solo .env local).
