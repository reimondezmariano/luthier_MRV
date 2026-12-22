import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';

const imgs = (dir) => fs.readdirSync(dir, { recursive: true })
  .filter((f) => /\.(jpe?g|png|webp|avif|gif|tiff?)$/i.test(f)).map((f) => path.join(dir, f));

test('una foto con GPS subida desde el editor se publica sin metadatos', async () => {
  const p = 'src/assets/proyectos/violin-julio-2026/01.jpg';
  const original = fs.readFileSync(p);
  const out = '/tmp/dist-gps';
  fs.rmSync(out, { recursive: true, force: true });
  try {
    fs.writeFileSync(p, await sharp(original).withExif({
      IFD0: { Make: 'PRUEBA' }, IFD3: { GPSLatitudeRef: 'S', GPSLatitude: '34/1 36/1 0/1' },
    }).toBuffer());
    assert.ok((await sharp(p).metadata()).exif, 'la foto de prueba debe tener EXIF');
    const r = spawnSync('npx', ['astro', 'build', '--outDir', out], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stdout + r.stderr);
    const files = imgs(out);
    assert.ok(files.length > 0);
    for (const f of files) {
      const m = await sharp(f).metadata();
      assert.ok(!m.exif && !m.xmp && !m.iptc, `${f} publica metadatos`);
    }
  } finally {
    fs.writeFileSync(p, original);
  }
});

test('la web no carga recursos de terceros', () => {
  for (const f of fs.readdirSync('dist', { recursive: true }).filter((x) => /\.(html|css)$/.test(x))) {
    const s = fs.readFileSync(path.join('dist', f), 'utf8');
    assert.doesNotMatch(s, /fonts\.(googleapis|gstatic)\.com/, f);
    assert.doesNotMatch(s, /<(script|img|iframe)[^>]+src="https?:/, f);
  }
});
