// Uso: node scripts/importar-fotos.mjs <carpetaOrigen> <slug> [--max N] [--recorte 0.06]
// Copia hasta N jpg (orden por nombre) a src/assets/proyectos/<slug>/, lado mayor 2000 px, calidad 82.
// --recorte quita ese porcentaje inferior (sello de fecha del celular). No toca los originales.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [src, slug, ...rest] = process.argv.slice(2);
if (!src || !slug) { console.error('Uso: importar-fotos.mjs <carpetaOrigen> <slug> [--max N] [--recorte F]'); process.exit(1); }
const opt = (k, d) => { const i = rest.indexOf(k); return i >= 0 ? Number(rest[i + 1]) : d; };
const max = opt('--max', Infinity);
const recorte = opt('--recorte', 0);

const out = path.join('src/assets/proyectos', slug);
fs.mkdirSync(out, { recursive: true });
const files = fs.readdirSync(src).filter((f) => /\.jpe?g$/i.test(f)).sort().slice(0, max);

let n = 0;
for (const f of files) {
  n += 1;
  const img = sharp(path.join(src, f)).rotate();
  const { data, info } = await img.toBuffer({ resolveWithObject: true });
  const cut = Math.round(info.height * recorte);
  await sharp(data)
    .extract({ left: 0, top: 0, width: info.width, height: info.height - cut })
    .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(out, `${String(n).padStart(2, '0')}.jpg`));
}
console.log(`${n} fotos → ${out}`);
