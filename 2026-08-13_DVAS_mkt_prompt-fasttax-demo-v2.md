# PROMPT v2 (COACHED) — Demo en vivo Fast Tax en Vercel · Full Service Package

Versión optimizada para presentación en vivo. Copia desde "## 0. VERIFICACIÓN PREVIA" hasta el final y pégalo en Claude Code.

---

## 0. VERIFICACIÓN PREVIA — bloqueante, antes de escribir una sola línea de código

1. Confirma que `2026-08-13_DVAS_mkt_pagina-demo-fasttax.html` existe en el directorio de trabajo. **Si no está, DETENTE y pídemelo.** No reconstruyas el diseño de memoria: ese archivo es la única fuente de verdad de diseño.
2. Confirma que puedes deployar a Vercel (CLI autenticado o integración activa). Si no puedes, DETENTE y pídeme autenticar. Plan B aceptable: deja el build estático listo en `out/` y dame el comando exacto para deployar yo en un minuto.
3. Presento esto EN VIVO hoy. La prioridad absoluta es que funcione sin sorpresas frente a la cliente: cero dependencias frágiles, cero features a medio terminar visibles.

## CONTEXTO

Eres el equipo técnico de Del Villar AI Solutions LLC (DVAS). Vas a construir y desplegar en Vercel una demo EN VIVO del website propuesto para Fast Tax & Accounting Solutions (firma de contabilidad en 99 Wall Street Suite 2515, NYC, bilingüe ES/EN). La dueña navegará la demo en tiempo real durante la presentación.

**La pieza comercial central es el Full Service Package.** Todo el sitio debe conducir a esa oferta: el hero la anuncia, el diagnóstico la justifica, el ledger anima sus entregables, la prueba piloto es la puerta de entrada hacia ella.

Diseño: usa el HTML base tal cual como fuente de verdad — paleta verde tinta #0B3D2E / latón #A9812F / papel #F6F5F0, tipografías Instrument Serif + Public Sans + IBM Plex Mono, y el "ledger de entregables" animado como elemento distintivo. No inventes otra estética.

## SUPUESTOS (declarados — corrige solo si te lo indico)

1. [ASUMIDO] Deploy en Vercel bajo cuenta DVAS existente, proyecto nuevo `fasttax-demo`. Sin sesión activa, detente y pide autenticar; no crees cuentas nuevas.
2. [ASUMIDO] Dominio: subdominio gratuito `*.vercel.app`. NO conectar dominios custom ni delvillar.ai todavía.
3. [DECISIÓN TÉCNICA — recomendada] Sitio estático (el HTML base porteado a rutas estáticas), NO Next.js, salvo que algo del alcance lo impida de verdad. Menos piezas móviles = menos riesgo en vivo. Si eliges otra cosa, di por qué en una línea.
4. [ASUMIDO] Sin backend, sin base de datos, sin analytics de terceros. Todo client-side.
5. [ASUMIDO] Contenido en español primario; términos técnicos en inglés (WISP, compliance, intake, MFA) se quedan en inglés.
6. [VERIFICADO] Datos públicos usables: nombre "Fast Tax & Accounting Solutions", dirección 99 Wall Street Suite 2515, servicios (tax prep, bookkeeping, tax resolution, ITIN/CAA), stack visible (TaxDome, QuickBooks, Calendly).
7. PROHIBIDO: cualquier PII, EIN, PTIN, precios reales, teléfonos o emails reales de DVAS o de la firma. Mantén los placeholders `[EMAIL-DVAS]`, `[TEL-DVAS]`, `[DEFINIR]` tal como están. El banner "DEMO INTERNA — no publicada" permanece visible en todas las vistas.
8. [ASUMIDO] Presupuesto de tiempo: build funcional primero, refinamiento después. Si algo bloquea el deploy, degrada con elegancia y repórtalo.
9. [ASUMIDO] Composición del Full Service Package: WISP + compliance (IRS Pub. 4557 / FTC Safeguards Rule), hardening del stack existente (TaxDome, QuickBooks, Calendly, MFA), intake bilingüe automatizado, y acompañamiento continuo — alcance exacto `[DEFINIR]`. Si el HTML base define otra composición, manda el HTML.
10. [ASUMIDO] Los precios del Full Service Package permanecen `[DEFINIR]`: en la demo se presenta la estructura de la oferta, no números. Un placeholder deliberado se ve profesional; un número inventado destruye confianza.
11. [DECISIÓN TÉCNICA] Tipografías self-hosted (WOFF2 dentro del proyecto), no CDN de Google Fonts: la demo no puede depender del WiFi del lugar para verse bien.
12. [DECISIÓN TÉCNICA] Cero librerías JS pesadas y cero pasos de build frágiles añadidos a última hora. Vanilla JS/CSS para el drawer y el ledger.

## ALCANCE DEL BUILD

### A. Sitio demo (ruta `/`)
- Portar el HTML base sin degradar diseño, animación del ledger, responsive ni accesibilidad (focus visible, `prefers-reduced-motion` respetado → ledger estático).
- Jerarquía comercial: hero → Diagnóstico → **Full Service Package (protagonista)** → Proceso → Prueba piloto como puerta de entrada. Navegación funcional entre secciones.
- Lighthouse objetivo: Performance ≥ 90, Accessibility ≥ 95 en mobile — **medir y reportar; si no llega, reporta el número real y NO bloquees la entrega**.

### B. Full Service Package (sección destacada en `/`, o ruta `/paquete` si el layout lo pide)
- Qué incluye / qué NO incluye, en filas tipo asiento contable coherentes con el ledger.
- Tabla comparativa Prueba piloto vs. Full Service Package. Precios `[DEFINIR]`.
- Un solo CTA claro (agendar conversación — placeholder, sin enviar data).

### C. Panel adversarial (ruta `/adversarial` + toggle flotante "⚖ Panel adversarial" en `/`)
- 3 voces con contenido ESTÁTICO escrito por ti (sin API calls, sin LLM en runtime):
  1. **El Escéptico (dueña de la firma):** "¿por qué pagar por un WISP si hay templates gratis del IRS?", "¿esto interrumpe mi temporada?", "¿qué pasa con la data de mis clientes?".
  2. **El Competidor:** cómo atacaría esta oferta un MSP de IT o un consultor de compliance tradicional, y qué respondería DVAS.
  3. **El Regulador:** qué miraría un revisor FTC/IRS en la práctica y dónde la oferta cubre (o no cubre) ese riesgo.
- Las objeciones deben atacar específicamente el **Full Service Package** (precio, dependencia del proveedor, timing de temporada, custodia de data) — es la oferta que se presenta.
- Formato por objeción: OBJECIÓN → RESPUESTA DVAS → QUEDA ABIERTO (si algo no tiene respuesta sólida, dilo honestamente; no rellenes). Mínimo 3, máximo 5 por voz. Tono directo, sin lenguaje corporativo vacío.
- Estilo visual coherente con el ledger: filas tipo asiento contable, objeción en tinta y respuesta en latón.
- Este panel es el momento "reveal" de la presentación en vivo: debe abrir rápido y sin glitches.

### D. Página de supuestos (ruta `/supuestos`)
- Supuestos 1–12 de arriba más cualquier decisión que tomes durante el build, cada una etiquetada [ASUMIDO], [VERIFICADO] o [DECISIÓN TÉCNICA].
- Link discreto en el footer: "Supuestos de esta demo".

### E. Kit de presentación (`PRESENTACION.md` en el repo — no se deploya)
- Guion de 2 minutos: orden de navegación sugerido, qué frase decir en cada sección, y en qué momento abrir el panel adversarial como cierre.
- Checklist pre-demo: abrir la URL 5 minutos antes, probarla en el teléfono real, nivel de zoom del browser, cerrar tabs y notificaciones.
- Plan B sin internet: comando exacto para servir el sitio localmente (p. ej. `npx serve out/`) y qué cambia en el guion si se usa.

## PROCESO DE TRABAJO

1. Verificación previa (sección 0). Si algo falla, detente ahí.
2. Lee el HTML base COMPLETO.
3. Propón en 5 líneas tu plan (stack, estructura de rutas, cómo portas el ledger). Espera mi OK solo si vas a desviarte de los supuestos; si no, ejecuta.
4. Build local → dev server → screenshots de `/`, `/adversarial` y `/supuestos` en desktop y mobile.
5. Deploy a Vercel (`vercel --prod`, proyecto `fasttax-demo`) → **abre tú mismo la URL de producción y verifica las 3 rutas antes de reportarla**. Una URL no verificada no existe.
6. Reporte final obligatorio:
   - URL en vivo, verificada por ti
   - Decisiones técnicas tomadas y por qué
   - Scores de Lighthouse (o el motivo por el que no pudiste medirlos)
   - Placeholders pendientes antes de compartir con la cliente
   - Supuestos que tuviste que romper
   - El guion de presentación de `PRESENTACION.md`

## CRITERIOS DE ACEPTACIÓN — ordenados por riesgo en vivo

- [ ] URL pública `*.vercel.app` cargada y verificada en mobile y desktop
- [ ] Full Service Package visible como oferta principal, con comparativa vs. piloto y precios `[DEFINIR]`
- [ ] Panel adversarial accesible desde el toggle, 3 voces completas, abre sin glitches
- [ ] Ledger animado funciona; con reduced-motion se muestra estático
- [ ] Banner DEMO INTERNA visible en todas las vistas; cero PII, cero datos reales de contacto
- [ ] `/supuestos` con todas las etiquetas
- [ ] `PRESENTACION.md` con guion, checklist y plan B offline
- [ ] Lighthouse medido y reportado (objetivo P≥90 / A≥95; si no llega, se reporta el número, no se bloquea)

## LO QUE NO DEBES HACER

- No conectar dominios custom, analytics, forms que envíen data, ni servicios de terceros nuevos.
- No inventar precios, métricas de resultados ("ahorra 40%"), testimonios ni logos de clientes.
- No eliminar el banner de demo interna.
- No añadir frameworks o librerías que el HTML base no necesita.
- No reportar la demo como lista sin haber cargado la URL de producción tú mismo.
- No usar `npm install -g` si el entorno es Windows con AppContainer; usa instalaciones locales del proyecto.

---

## NOTAS DEL PROMPT COACH (no forman parte del prompt — contexto para Carlos)

**Qué cambió respecto a la v1 y por qué:**

1. **Verificación previa bloqueante (sección 0).** La v1 asumía que el HTML base estaba en el directorio de trabajo. Al revisar el repo `empresas-del-villar-llc/docs` el 2026-08-13, el archivo NO está — el repo solo contiene el starter de Mintlify. Sin ese archivo, cualquier ejecución reconstruiría el diseño de memoria, que es exactamente lo que la v1 prohíbe.
2. **Full Service Package como eje.** La v1 lo mencionaba cero veces; ahora es el protagonista del sitio (sección B nueva), el blanco de las objeciones adversariales y el supuesto 9–10. La demo vende una oferta, no un website.
3. **Riesgo de presentación en vivo priorizado.** Fuentes self-hosted (supuesto 11), plan B offline, criterios ordenados por riesgo, y la regla "URL no verificada no existe". Lighthouse pasó de gate a métrica reportable: en vivo importa que cargue, no el score.
4. **Kit de presentación (sección E).** Una demo en vivo sin guion es improvisación; el guion convierte el panel adversarial en el cierre planificado ("nosotros mismos estresamos nuestra propuesta antes de traérsela").
5. **Estático recomendado sobre Next.js.** El HTML base ya es un archivo autocontenido; menos piezas móviles la noche de la demo.
6. **Precios como placeholder deliberado (supuesto 10).** Presentar estructura sin números protege la negociación y evita inventar cifras frente a la cliente.

**Antes de ejecutar la v2, resuelve en este orden:**
1. ⚠️ Sube `2026-08-13_DVAS_mkt_pagina-demo-fasttax.html` al directorio de trabajo (es el bloqueador #1 — hoy no está en el repo).
2. Ten la sesión de Vercel autenticada (o decide usar el plan B de deploy manual).
3. Si la composición del Full Service Package del supuesto 9 no es la correcta, corrígela antes de ejecutar — todo el sitio se construye alrededor de ella.
