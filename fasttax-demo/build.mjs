// Build de la demo Fast Tax: ensambla las páginas en public/ y resuelve fuentes.
// Local (git): las .woff2 ya existen y solo se copian. En Vercel (payload sin
// binarios): se descargan de gstatic en build-time — el runtime queda self-hosted.
import { cp, mkdir, readFile, writeFile, access } from 'node:fs/promises';

const OUT = 'public';

const FONTS = {
  'IBMPlexMono-400.woff2': 'https://fonts.gstatic.com/s/ibmplexmono/v20/-F63fjptAgt5VM-kVkqdyU8n1i8q1w.woff2',
  'IBMPlexMono-500.woff2': 'https://fonts.gstatic.com/s/ibmplexmono/v20/-F6qfjptAgt5VM-kVkqdyU8n3twJwlBFgg.woff2',
  'InstrumentSerif-400.woff2': 'https://fonts.gstatic.com/s/instrumentserif/v5/jizBRFtNs2ka5fXjeivQ4LroWlx-6zUTjg.woff2',
  'InstrumentSerif-400i.woff2': 'https://fonts.gstatic.com/s/instrumentserif/v5/jizHRFtNs2ka5fXjeivQ4LroWlx-6zAjjH7M.woff2',
  'PublicSans-400.woff2': 'https://fonts.gstatic.com/s/publicsans/v21/ijwRs572Xtc6ZYQws9YVwnNGfJ4.woff2',
  'PublicSans-600.woff2': 'https://fonts.gstatic.com/s/publicsans/v21/ijwRs572Xtc6ZYQws9YVwnNGfJ4.woff2',
  'PublicSans-700.woff2': 'https://fonts.gstatic.com/s/publicsans/v21/ijwRs572Xtc6ZYQws9YVwnNGfJ4.woff2',
};

await mkdir(`${OUT}/assets/fonts`, { recursive: true });
await mkdir(`${OUT}/adversarial`, { recursive: true });
await mkdir(`${OUT}/supuestos`, { recursive: true });

// estáticos
await cp('assets/styles.css', `${OUT}/assets/styles.css`);
await cp('assets/app.js', `${OUT}/assets/app.js`);
await cp('assets/fonts/fonts.css', `${OUT}/assets/fonts/fonts.css`);
await cp('supuestos/index.html', `${OUT}/supuestos/index.html`);

// inyección del contenido adversarial en ambas plantillas
const frag = await readFile('assets/adversarial-content.html', 'utf8');
for (const [tpl, dest] of [
  ['index.template.html', `${OUT}/index.html`],
  ['adversarial/index.template.html', `${OUT}/adversarial/index.html`],
]) {
  const html = await readFile(tpl, 'utf8');
  if (!html.includes('<!--ADVERSARIAL-->')) throw new Error(`marcador ausente en ${tpl}`);
  await writeFile(dest, html.replace('<!--ADVERSARIAL-->', frag));
}

// fuentes: copia local si existe; si no, descarga (fallo de red no rompe el build:
// los font stacks de styles.css cubren la degradación)
for (const [name, url] of Object.entries(FONTS)) {
  const dest = `${OUT}/assets/fonts/${name}`;
  const local = `assets/fonts/${name}`;
  try { await access(local); await cp(local, dest); continue; } catch {}
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
    console.log('descargada', name);
  } catch (err) {
    console.warn(`AVISO: fuente ${name} no disponible (${err.message}); se usará el fallback del sistema`);
  }
}

console.log('build listo en', OUT);
