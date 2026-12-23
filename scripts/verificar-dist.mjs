// Control previo a publicar. No depende del contenido: los textos, proyectos y fotos
// cambian desde Pages CMS y eso nunca debe frenar la publicación.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const dist = process.argv[2] ?? 'dist';
const errores = [];
for (const p of ['index.html', 'es/index.html', 'en/index.html', 'es/contacto/index.html', 'en/contacto/index.html']) {
  if (!fs.existsSync(path.join(dist, p))) errores.push(`falta la página ${p}`);
}
const fotos = fs.readdirSync(dist, { recursive: true }).filter((f) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(f));
for (const f of fotos) {
  const m = await sharp(path.join(dist, f)).metadata();
  if (m.exif || m.xmp || m.iptc) errores.push(`${f} lleva datos ocultos (puede incluir ubicación)`);
}
if (errores.length) { console.error(errores.join('\n')); process.exit(1); }
console.log(`OK: páginas principales y ${fotos.length} fotos sin datos ocultos`);
