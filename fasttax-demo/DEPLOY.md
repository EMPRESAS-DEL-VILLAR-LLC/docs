# Deploy de la demo Fast Tax a Vercel — 1 minuto

El sitio está completo y verificado. La integración de Vercel conectada a Claude no tiene
permiso para **crear** proyectos (error 403 `forbidden: create project` en el team
EMPRESAS DEL VILLAR y en scope personal), así que el último paso se hace con tu sesión.

## Opción A — CLI (recomendada, ~1 minuto)

Desde una máquina con este repo clonado en el branch `claude/fasttax-demo-vercel-voe05q`:

```bash
cd fasttax-demo
npx vercel --prod
# login si lo pide → scope: EMPRESAS DEL VILLAR → project name: fasttax-demo
# Build Command: node build.mjs   ·   Output Directory: public
```

La URL queda en `https://fasttax-demo.vercel.app` (o la variante que asigne Vercel).

## Opción B — Dashboard (import desde GitHub)

1. Merge el PR #1 a `main` (el import del dashboard construye desde el branch default).
2. vercel.com → Add New… → Project → Import `EMPRESAS-DEL-VILLAR-LLC/docs`.
3. Root Directory: `fasttax-demo` · Build Command: `node build.mjs` · Output Directory: `public`.
4. Deploy.

## Opción C — habilitar la integración para la próxima vez

El 403 es de rol/permiso del token de la integración Vercel↔Claude. Un owner del team
puede subir el permiso de la integración (o el rol del miembro) en
vercel.com → Team Settings → Members / Integrations, y entonces Claude podrá crear
proyectos y deployar directo.

## Verificación post-deploy (30 segundos)

Abrir y confirmar las 3 rutas: `/`, `/adversarial`, `/supuestos`.
El botón "⚖ Panel adversarial" debe abrir el drawer al primer click.

## Plan B sin Vercel (demo local)

```bash
cd fasttax-demo && node build.mjs && python3 -m http.server 8080 --directory public
# http://localhost:8080
```
