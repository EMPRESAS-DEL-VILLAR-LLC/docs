# Kit de presentación — Demo Fast Tax (Full Service Package)

Material interno de DVAS. No se deploya con el sitio.

## Guion de 2 minutos

**0:00 — Portada (hero).**
Abre en `/`. Deja que se vea el banner de demo interna y dilo de frente:
> "Esto es una demo interna que preparamos para usted — nada está publicado, y donde vea [DEFINIR] es un espacio que llenamos juntos."
Luego la frase del hero: *"Su firma en regla, su temporada intacta."* Esa es la promesa completa en una línea.

**0:20 — Diagnóstico.**
Scroll a las tres tarjetas:
> "Tres realidades que ya aplican a su firma hoy: el WISP es obligación legal de la FTC, cada herramienta suya es una puerta, y el intake manual le come horas de temporada."
No te detengas más de 20 segundos aquí; el diagnóstico justifica, no vende.

**0:40 — Full Service Package (el corazón).**
Scroll lento al ledger — las filas se asientan una a una frente a ella:
> "Esta es la oferta completa, asentada como un libro contable: siete entregables, cada uno con evidencia verificable. Y aquí abajo, igual de importante: lo que NO incluye, dicho de frente."
Señala la comparativa piloto vs. full service:
> "Se puede empezar por la prueba piloto de dos semanas — si no ve valor, se queda con el diagnóstico y no pasa nada más."

**1:20 — Proceso.**
> "Todo el trabajo pesado ocurre fuera de temporada. De enero a abril, congelamiento total: no tocamos nada. Eso queda por escrito."

**1:35 — El cierre: panel adversarial.**
Click en el botón flotante ⚖:
> "Y esto es lo que ninguna agencia le va a enseñar: antes de traerle esta propuesta, nosotros mismos intentamos tumbarla. Aquí está usted haciendo las preguntas difíciles, aquí está nuestro competidor atacándonos, y aquí está lo que miraría un revisor de la FTC. Y donde no tenemos respuesta sólida — lo decimos."
Deja que lea una objeción del Escéptico (la del template gratis del IRS es la mejor). Cierra:
> "Así trabajamos: estresamos lo nuestro antes de presentárselo. Eso mismo haríamos con la seguridad de su firma."

## Checklist pre-demo

- [ ] Abrir la URL de producción 5 minutos antes y navegar las 3 rutas (`/`, `/adversarial`, `/supuestos`).
- [ ] Probarla en el teléfono real que se va a usar si la demo es en móvil.
- [ ] Zoom del navegador al 100% (Cmd/Ctrl+0). Ventana limpia: cerrar tabs, silenciar notificaciones.
- [ ] Tener este guion impreso o en el teléfono, no en la misma pantalla de la demo.
- [ ] Verificar que el botón ⚖ abre el drawer al primer click.

## Plan B sin internet

El sitio es 100% estático con fuentes self-hosted: funciona completo desde un servidor local.

```bash
cd fasttax-demo
python3 -m http.server 8080
# abrir http://localhost:8080
```

(o `npx serve .` si hay Node). Las rutas locales son `http://localhost:8080/`, `/adversarial/` y `/supuestos/`.
Qué cambia en el guion: nada, salvo la frase de apertura — di "la versión en vivo está desplegada; por la conexión de aquí la muestro local, es idéntica".

## Placeholders por llenar antes de compartir con la cliente

- `[EMAIL-DVAS]` y `[TEL-DVAS]` en el footer de las 3 páginas.
- `[DEFINIR]`: inversión del paquete, inversión y duración del piloto, alcance del simulacro de incidentes.
- Quitar el banner "Demo interna" SOLO cuando la propuesta se convierta en sitio real aprobado.
