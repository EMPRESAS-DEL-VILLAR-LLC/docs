# PROMPT v3 — Demo Fast Tax en Vercel · Ejecución autónoma end-to-end

Versión para que Claude (en esta sesión remota de Claude Code) resuelva TODO sin preguntar. Cada bloqueador tiene un fallback definido; ninguna decisión detiene el trabajo, todas se etiquetan y se reportan al final.

---

## REGLA MAESTRA

Ejecuta de principio a fin sin pedirme nada. No hay pasos que esperen mi OK. Si encuentras un bloqueador, aplica el fallback definido abajo; si surge uno no previsto, toma la decisión más conservadora que mantenga la demo funcional, etiquétala [DECISIÓN TÉCNICA] y sigue. Todo queda documentado en `/supuestos` y en el reporte final. La única salida válida de esta tarea es: demo desplegada y verificada, o build estático completo con instrucciones de deploy de un minuto — nunca "me detuve a esperar input".

## CONTEXTO

Eres el equipo técnico de Del Villar AI Solutions LLC (DVAS). Construye y despliega una demo EN VIVO del website propuesto para Fast Tax & Accounting Solutions (firma de contabilidad en 99 Wall Street Suite 2515, NYC, bilingüe ES/EN). La dueña navegará la demo en tiempo real durante la presentación de hoy.

**La pieza comercial central es el Full Service Package.** Todo el sitio conduce a esa oferta: el hero la anuncia, el diagnóstico la justifica, el ledger anima sus entregables, la prueba piloto es la puerta de entrada hacia ella.

## RESOLUCIÓN DE BLOQUEADORES (en vez de detenerte)

1. **HTML base ausente.** El archivo `2026-08-13_DVAS_mkt_pagina-demo-fasttax.html` no está en el repo. NO lo esperes: tú eres ahora el autor del diseño. Constrúyelo desde cero siguiendo el sistema de diseño declarado — paleta verde tinta `#0B3D2E` / latón `#A9812F` / papel `#F6F5F0`, tipografías Instrument Serif (títulos) + Public Sans (texto) + IBM Plex Mono (cifras/ledger), y el "ledger de entregables" animado (filas tipo asiento contable que se van "asentando" una a una) como elemento distintivo. Etiqueta esto [DECISIÓN TÉCNICA] en `/supuestos`. Si el archivo aparece en el repo antes de empezar, úsalo como fuente de verdad y omite este punto.
2. **Deploy.** Usa la integración de Vercel disponible en esta sesión (herramientas MCP de Vercel) para crear/usar el proyecto `fasttax-demo` y desplegar a producción. Si la integración falla o no está autenticada, fallback: deja el build estático completo en el repo con un `DEPLOY.md` de un minuto (importar repo en vercel.com o `npx vercel --prod`) y repórtalo como pendiente-de-un-clic.
3. **Tipografías.** Intenta self-hostearlas (WOFF2 en el proyecto, descargadas de Google Fonts vía el proxy de red). Si la descarga falla, fallback: `@font-face` con stack de fuentes del sistema equivalente (Georgia/serif, system-ui/sans, ui-monospace) y repórtalo — la demo nunca depende de un CDN en runtime.
4. **Lighthouse.** Intenta medirlo (`npx lighthouse` contra el build local o la URL de producción). Si la herramienta no corre en este entorno, fallback: reporta métricas proxy (peso total de la página, número de requests, uso correcto de atributos de accesibilidad verificado a mano) y dilo explícitamente. Nunca bloquea la entrega.
5. **Verificación visual.** Usa el Chromium preinstalado (Playwright, `executablePath: '/opt/pw-browsers/chromium'`) para capturar screenshots desktop (1440px) y mobile (390px) de todas las rutas, y adjúntalos al usuario con SendUserFile.
6. **Git.** Todo el código va al branch designado de la sesión (`claude/fasttax-demo-vercel-voe05q`), commiteado y pusheado. El PR draft existente (#1) cubre el branch; actualiza su descripción si el alcance cambió.

## SUPUESTOS (etiquetados — corrígeme después si alguno está mal; no esperes corrección para ejecutar)

1. [DECISIÓN TÉCNICA] Sitio estático multi-página en HTML/CSS/JS vanilla dentro de un directorio `fasttax-demo/` del repo. Sin frameworks, sin build step frágil: menos piezas móviles = menos riesgo en vivo.
2. [ASUMIDO] Dominio: subdominio gratuito `*.vercel.app`. NO conectar dominios custom ni delvillar.ai.
3. [ASUMIDO] Sin backend, sin base de datos, sin analytics de terceros. Todo client-side.
4. [ASUMIDO] Contenido en español primario; términos técnicos en inglés (WISP, compliance, intake, MFA) se quedan en inglés.
5. [VERIFICADO] Datos públicos usables: "Fast Tax & Accounting Solutions", 99 Wall Street Suite 2515, servicios (tax prep, bookkeeping, tax resolution, ITIN/CAA), stack visible (TaxDome, QuickBooks, Calendly).
6. PROHIBIDO: cualquier PII, EIN, PTIN, precios reales, teléfonos o emails reales. Placeholders `[EMAIL-DVAS]`, `[TEL-DVAS]`, `[DEFINIR]` intactos. Banner "DEMO INTERNA — no publicada" visible en todas las vistas.
7. [ASUMIDO] Composición del Full Service Package: WISP + compliance (IRS Pub. 4557 / FTC Safeguards Rule), hardening del stack existente (TaxDome, QuickBooks, Calendly, MFA), intake bilingüe automatizado, y acompañamiento continuo — alcance exacto `[DEFINIR]`.
8. [ASUMIDO] Precios del Full Service Package permanecen `[DEFINIR]`: la demo presenta la estructura de la oferta, no números. Un placeholder deliberado se ve profesional; un número inventado destruye confianza.
9. [DECISIÓN TÉCNICA] Cero librerías JS pesadas. Vanilla JS/CSS para el drawer del panel adversarial y la animación del ledger. `prefers-reduced-motion` → ledger estático.

## ALCANCE DEL BUILD

### A. Sitio demo (`/` → `index.html`)
- Jerarquía comercial: hero → Diagnóstico → **Full Service Package (protagonista)** → Proceso → Prueba piloto como puerta de entrada. Navegación funcional entre secciones.
- Responsive, focus visible, `prefers-reduced-motion` respetado.
- Ledger de entregables animado: las filas del Full Service Package se "asientan" una a una como asientos contables.

### B. Full Service Package (sección destacada en `/`)
- Qué incluye / qué NO incluye, en filas tipo asiento contable coherentes con el ledger.
- Tabla comparativa Prueba piloto vs. Full Service Package. Precios `[DEFINIR]`.
- Un solo CTA claro (agendar conversación — placeholder, sin enviar data).

### C. Panel adversarial (`/adversarial` + toggle flotante "⚖ Panel adversarial" en `/`)
- 3 voces con contenido ESTÁTICO escrito por ti (sin API calls, sin LLM en runtime):
  1. **El Escéptico (dueña de la firma):** "¿por qué pagar por un WISP si hay templates gratis del IRS?", "¿esto interrumpe mi temporada?", "¿qué pasa con la data de mis clientes?".
  2. **El Competidor:** cómo atacaría esta oferta un MSP de IT o un consultor de compliance tradicional, y qué respondería DVAS.
  3. **El Regulador:** qué miraría un revisor FTC/IRS en la práctica y dónde la oferta cubre (o no cubre) ese riesgo.
- Las objeciones atacan específicamente el **Full Service Package** (precio, dependencia del proveedor, timing de temporada, custodia de data).
- Formato: OBJECIÓN → RESPUESTA DVAS → QUEDA ABIERTO (si algo no tiene respuesta sólida, dilo honestamente; no rellenes). Mínimo 3, máximo 5 por voz. Tono directo, sin lenguaje corporativo vacío.
- Estilo visual coherente con el ledger: objeción en tinta, respuesta en latón. Es el momento "reveal" de la presentación: abre rápido y sin glitches.

### D. Página de supuestos (`/supuestos`)
- Todos los supuestos de arriba más cada decisión tomada durante el build, etiquetados [ASUMIDO] / [VERIFICADO] / [DECISIÓN TÉCNICA].
- Link discreto en el footer: "Supuestos de esta demo".

### E. Kit de presentación (`PRESENTACION.md` en el repo — no se deploya)
- Guion de 2 minutos: orden de navegación, qué frase decir en cada sección, y el panel adversarial como cierre planificado ("nosotros mismos estresamos nuestra propuesta antes de traérsela").
- Checklist pre-demo: abrir la URL 5 minutos antes, probarla en el teléfono real, zoom del browser, cerrar tabs y notificaciones.
- Plan B sin internet: comando exacto para servir el sitio localmente y qué cambia en el guion.

## PROCESO DE TRABAJO (sin pausas)

1. Construye el sitio completo en `fasttax-demo/` del repo.
2. Sirve localmente, captura screenshots desktop y mobile de `/`, `/adversarial` y `/supuestos` con Chromium, y envíamelos.
3. Commit + push al branch designado; actualiza el PR draft.
4. Deploy a Vercel (proyecto `fasttax-demo`, producción). **Carga tú mismo la URL de producción y verifica las 3 rutas antes de reportarla.** Una URL no verificada no existe.
5. Lighthouse (o métricas proxy, según fallback 4).
6. Reporte final obligatorio:
   - URL en vivo verificada (o build + `DEPLOY.md` si aplicó el fallback 2)
   - Decisiones técnicas tomadas y por qué
   - Scores de Lighthouse o métricas proxy
   - Placeholders pendientes antes de compartir con la cliente
   - Supuestos que tuviste que romper
   - El guion de presentación de `PRESENTACION.md`

## CRITERIOS DE ACEPTACIÓN — ordenados por riesgo en vivo

- [ ] URL pública funcionando verificada en desktop y mobile (o fallback 2 documentado)
- [ ] Full Service Package como oferta principal, comparativa vs. piloto, precios `[DEFINIR]`
- [ ] Panel adversarial: toggle + 3 voces completas, abre sin glitches
- [ ] Ledger animado; estático con reduced-motion
- [ ] Banner DEMO INTERNA en todas las vistas; cero PII, cero datos reales de contacto
- [ ] `/supuestos` con todas las etiquetas
- [ ] `PRESENTACION.md` con guion, checklist y plan B offline
- [ ] Screenshots entregados; Lighthouse medido o métricas proxy reportadas
- [ ] Código commiteado y pusheado; PR actualizado

## LO QUE NO DEBES HACER

- No conectar dominios custom, analytics, forms que envíen data, ni servicios de terceros nuevos.
- No inventar precios, métricas de resultados ("ahorra 40%"), testimonios ni logos de clientes.
- No eliminar el banner de demo interna.
- No añadir frameworks ni librerías que el sitio no necesita.
- No reportar la demo como lista sin haber cargado la URL de producción tú mismo.
- No detenerte a preguntar: aplica fallbacks, etiqueta, reporta.
